
import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./MockInterviewSession.css";

const TOTAL_QUESTIONS = 10;

// Correct only common, context-specific speech recognition errors.
const correctSpeechTranscript = (text) => {
    if (!text) return "";

    let corrected = text;

    // Correct grammar errors commonly produced by speech recognition.
    corrected = corrected.replace(
        /\b(can|cannot|can't|could|should|would|will)\s+modified\b/gi,
        (match, modal) => `${modal} modify`
    );

    corrected = corrected.replace(
        /\b(can|cannot|can't|could|should|would|will)\s+modifying\b/gi,
        (match, modal) => `${modal} modify`
    );

    // Correct "topology" to "tuple" only in a list/tuple comparison.
    if (
        /\blist\b/i.test(corrected) &&
        /\b(immutable|mutable)\b/i.test(corrected)
    ) {
        corrected = corrected.replace(/\btopology\b/gi, "tuple");
        corrected = corrected.replace(/\batul\b/gi, "tuple");
        corrected = corrected.replace(/\ba tuple immutable\b/gi, "a tuple is immutable");
        corrected = corrected.replace(/\btuple immutable\b/gi, "tuple is immutable");
    }

    // Correct "beautiful" to "mutable" only in a Python list context.
    if (
        /\blist\b/i.test(corrected) &&
        /\b(elements?|items?)\b/i.test(corrected)
    ) {
        corrected = corrected.replace(/\bbeautiful\b/gi, "mutable");
    }

    // Correct common grammar patterns.
    corrected = corrected.replace(
        /\bwe can modify elements\b/gi,
        "we can modify its elements"
    );

    corrected = corrected.replace(
        /\bwe cannot modify elements\b/gi,
        "we cannot modify its elements"
    );

    return corrected;
};

// Select the alternative with the highest available confidence.
const getBestTranscript = (result) => {
    if (!result || result.length === 0) return "";

    let bestAlternative = result[0];

    for (let i = 1; i < result.length; i++) {
        const alternative = result[i];

        if (
            typeof alternative.confidence === "number" &&
            (
                typeof bestAlternative.confidence !== "number" ||
                alternative.confidence > bestAlternative.confidence
            )
        ) {
            bestAlternative = alternative;
        }
    }

    return bestAlternative?.transcript?.trim() || "";
};

function MockInterviewSession() {
    const location = useLocation();
    const navigate = useNavigate();

    const { subject = "Python", mode = "text" } = location.state || {};

    const [sessionId, setSessionId] = useState(null);
    const [question, setQuestion] = useState(null);
    const [answer, setAnswer] = useState("");
    const [evaluation, setEvaluation] = useState(null);
    const [result, setResult] = useState(null);

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    const [isListening, setIsListening] = useState(false);
    const [speechSupported, setSpeechSupported] = useState(true);
    const [speechMessage, setSpeechMessage] = useState("");

    const startedRef = useRef(false);
    const recognitionRef = useRef(null);
    const finalTranscriptRef = useRef("");
    const answerRef = useRef("");

    const getQuestion = (data) => {
        const q = data?.question || data?.current_question || data;

        if (!q) return null;

        return {
            question_id: q.question_id || q.id,
            question_number:
                q.question_number || q.number || data.question_number || 1,
            question_text:
                q.question_text || q.question || q.text || "",
            difficulty: q.difficulty || "Beginner",
            topic: q.topic || "General",
        };
    };

    const updateAnswer = (value) => {
        answerRef.current = value;
        setAnswer(value);
    };

    // Stop speech recognition safely.
    const stopListening = () => {
        const recognition = recognitionRef.current;

        if (recognition) {
            try {
                recognition.stop();
            } catch (err) {
                console.warn("Recognition already stopped:", err);
            }
        }

        setIsListening(false);
    };

    // Check browser speech recognition support and cleanup.
    useEffect(() => {
        const SpeechRecognition =
            window.SpeechRecognition ||
            window.webkitSpeechRecognition;

        setSpeechSupported(Boolean(SpeechRecognition));

        return () => {
            if (recognitionRef.current) {
                try {
                    recognitionRef.current.abort();
                } catch (err) {
                    console.warn("Speech cleanup:", err);
                }

                recognitionRef.current = null;
            }
        };
    }, []);

    // Start speech recognition.
    const startListening = () => {
        const SpeechRecognition =
            window.SpeechRecognition ||
            window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            setSpeechSupported(false);
            setSpeechMessage(
                "Speech recognition is not supported in this browser. Please type your answer."
            );
            return;
        }

        if (isListening || submitting || evaluation) return;

        try {
            const recognition = new SpeechRecognition();

            recognition.lang = "en-IN";
            recognition.continuous = true;
            recognition.interimResults = true;
            recognition.maxAlternatives = 5;

            recognitionRef.current = recognition;

            // Preserve previously entered text.
            finalTranscriptRef.current = answerRef.current.trim();

            recognition.onstart = () => {
                setIsListening(true);
                setSpeechMessage(
                    "Listening... Speak clearly into your microphone."
                );
                setError("");
            };

            recognition.onresult = (event) => {
                let interimTranscript = "";

                for (
                    let i = event.resultIndex;
                    i < event.results.length;
                    i++
                ) {
                    const result = event.results[i];

                    // Check the available recognition alternatives.
                    const recognizedText = getBestTranscript(result);

                    if (result.isFinal && recognizedText) {
                        finalTranscriptRef.current +=
                            (finalTranscriptRef.current ? " " : "") +
                            recognizedText;
                    } else if (recognizedText) {
                        interimTranscript +=
                            (interimTranscript ? " " : "") +
                            recognizedText;
                    }
                }

                const combinedTranscript = [
                    finalTranscriptRef.current,
                    interimTranscript,
                ]
                    .filter(Boolean)
                    .join(" ")
                    .trim();

                // Apply limited corrections to the displayed transcript.
                updateAnswer(
                    correctSpeechTranscript(combinedTranscript)
                );
            };

            recognition.onerror = (event) => {
                setIsListening(false);

                const messages = {
                    "not-allowed":
                        "Microphone permission denied. Allow microphone access in Chrome settings.",
                    "service-not-allowed":
                        "Speech recognition service is unavailable.",
                    "no-speech":
                        "No speech detected. Click Start Speaking and try again.",
                    "audio-capture":
                        "No microphone detected. Connect a microphone or type your answer.",
                    "network":
                        "Speech recognition network error. Check your internet connection.",
                    "aborted":
                        "Speech recognition was stopped.",
                };

                setSpeechMessage(
                    messages[event.error] ||
                    `Speech recognition error: ${event.error}. You can type your answer.`
                );
            };

            recognition.onend = () => {
                setIsListening(false);

                if (recognitionRef.current === recognition) {
                    recognitionRef.current = null;
                }

                setSpeechMessage(
                    "Speech stopped. Review and correct your answer before submitting."
                );
            };

            recognition.start();

        } catch (err) {
            console.error("Speech recognition start error:", err);

            setIsListening(false);
            recognitionRef.current = null;

            setSpeechMessage(
                "Unable to start speech recognition. Check microphone permission or type your answer."
            );
        }
    };

    // Start the interview when the page opens.
    useEffect(() => {
        if (startedRef.current) return;

        startedRef.current = true;

        const startInterview = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await API.post(
                    "mock-interview/start/",
                    {
                        subject,
                        mode,
                    }
                );

                const data = response.data;
                const firstQuestion = getQuestion(data);

                if (!firstQuestion || !firstQuestion.question_id) {
                    throw new Error(
                        "The server did not return a valid interview question."
                    );
                }

                setSessionId(data.session_id || data.id);
                setQuestion(firstQuestion);

            } catch (err) {
                console.error("Start interview error:", err);

                setError(
                    err.response?.data?.error ||
                    err.response?.data?.message ||
                    err.message ||
                    "Unable to start the interview. Please try again."
                );

                startedRef.current = false;

            } finally {
                setLoading(false);
            }
        };

        startInterview();
    }, [subject, mode]);

    // Submit answer for existing rule-based evaluation.
    const handleSubmitAnswer = async () => {
        const submittedAnswer = answerRef.current.trim();

        if (!submittedAnswer) {
            setError(
                "Please enter or speak your answer before submitting."
            );
            return;
        }

        if (!sessionId || !question?.question_id) {
            setError(
                "Interview session details are missing. Please restart."
            );
            return;
        }

        stopListening();

        try {
            setSubmitting(true);
            setError("");

            const response = await API.post(
                "mock-interview/answer/",
                {
                    session_id: sessionId,
                    question_id: question.question_id,
                    answer: submittedAnswer,
                }
            );

            const data = response.data;

            setEvaluation({
                score: Number(
                    data.score ?? data.evaluation?.score ?? 0
                ),

                ideal_answer:
                    data.ideal_answer ??
                    data.evaluation?.ideal_answer ??
                    "",

                mistakes:
                    data.mistakes ??
                    data.evaluation?.mistakes ??
                    "No mistakes provided.",

                improvement_suggestions:
                    data.improvement_suggestions ??
                    data.evaluation?.improvement_suggestions ??
                    "Keep practicing to improve your answers.",
            });

        } catch (err) {
            console.error("Submit answer error:", err);

            setError(
                err.response?.data?.error ||
                err.response?.data?.message ||
                "Unable to evaluate your answer. Please try again."
            );

        } finally {
            setSubmitting(false);
        }
    };

    // Finish interview and generate final report.
    const finishInterview = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await API.post(
                "mock-interview/finish/",
                {
                    session_id: sessionId,
                }
            );

            setResult(response.data.result || response.data);

        } catch (err) {
            console.error("Finish interview error:", err);

            setError(
                err.response?.data?.error ||
                err.response?.data?.message ||
                "Unable to generate your interview report."
            );

        } finally {
            setLoading(false);
        }
    };

    // Load the next question.
    const handleNextQuestion = async () => {
        stopListening();

        try {
            setLoading(true);
            setError("");

            const response = await API.post(
                "mock-interview/next/",
                {
                    session_id: sessionId,
                }
            );

            const data = response.data;

            if (
                data.completed ||
                data.is_completed ||
                data.status === "completed"
            ) {
                await finishInterview();
                return;
            }

            const nextQuestion = getQuestion(data);

            if (!nextQuestion || !nextQuestion.question_id) {
                throw new Error(
                    "The next question was not returned correctly."
                );
            }

            setQuestion(nextQuestion);

            finalTranscriptRef.current = "";
            updateAnswer("");

            setEvaluation(null);
            setSpeechMessage("");

        } catch (err) {
            console.error("Next question error:", err);

            setError(
                err.response?.data?.error ||
                err.response?.data?.message ||
                err.message ||
                "Unable to load the next question."
            );

        } finally {
            setLoading(false);
        }
    };

    const handleExit = () => {
        stopListening();
        navigate("/dashboard");
    };

    const questionNumber = Number(
        question?.question_number || 1
    );

    const progress = Math.min(
        (questionNumber / TOTAL_QUESTIONS) * 100,
        100
    );

    const score = Math.max(
        0,
        Math.min(10, Number(evaluation?.score || 0))
    );

    const difficultyClass = String(
        question?.difficulty || "Beginner"
    ).toLowerCase();

    // Loading screen.
    if (loading) {
        return (
            <div className="interview-page loading-page">
                <div className="loading-card">
                    <div className="loading-spinner"></div>
                    <h2>Preparing Your Interview</h2>
                    <p>
                        Loading your next question from the question bank...
                    </p>
                    <span>Please wait a moment.</span>
                </div>
            </div>
        );
    }

    // Final interview report.
    if (result) {
        const totalScore = Number(result.total_score || 0);

        const maximumScore = Number(
            result.maximum_score || TOTAL_QUESTIONS * 10
        );

        const percentage = Number(
            result.percentage ??
            (maximumScore
                ? (totalScore / maximumScore) * 100
                : 0)
        );

        return (
            <div className="interview-page">
                <div className="interview-container report-container">
                    <header className="interview-header">
                        <div className="brand">
                            <div className="brand-icon">IM</div>
                            <div>
                                <h2>InterviewMate</h2>
                                <span>Interview Performance</span>
                            </div>
                        </div>

                        <button
                            className="exit-btn"
                            onClick={handleExit}
                        >
                            Back to Dashboard
                        </button>
                    </header>

                    <section className="report-card">
                        <div className="report-success-icon">✓</div>

                        <span className="section-label">
                            INTERVIEW COMPLETED
                        </span>

                        <h1>Congratulations!</h1>

                        <p className="report-subtitle">
                            You have successfully completed your {subject} interview.
                        </p>

                        <div className="final-score">
                            <div className="final-score-circle">
                                <strong>
                                    {Math.round(percentage)}%
                                </strong>
                            </div>

                            <h2>
                                {totalScore} / {maximumScore}
                            </h2>

                            <span>Overall Score</span>
                        </div>

                        <div className="report-details">
                            <div>
                                <span>Subject</span>
                                <strong>{subject}</strong>
                            </div>

                            <div>
                                <span>Interview Mode</span>
                                <strong>
                                    {mode === "text"
                                        ? "Text Interview"
                                        : "Voice Interview"}
                                </strong>
                            </div>

                            <div>
                                <span>Questions</span>
                                <strong>{TOTAL_QUESTIONS}</strong>
                            </div>
                        </div>

                        <div className="report-feedback">
                            <h3>Performance Analysis</h3>

                            <p>
                                {result.feedback ||
                                    result.performance_analysis ||
                                    "Your interview has been completed. Review your strengths and areas for improvement below."}
                            </p>
                        </div>

                        <div className="report-columns">
                            <div className="report-list strengths-list">
                                <h3>Strengths</h3>

                                {Array.isArray(result.strengths) ? (
                                    <ul>
                                        {result.strengths.map(
                                            (item, index) => (
                                                <li key={index}>
                                                    {item}
                                                </li>
                                            )
                                        )}
                                    </ul>
                                ) : (
                                    <p>
                                        {result.strengths ||
                                            "Keep practicing to identify your strengths."}
                                    </p>
                                )}
                            </div>

                            <div className="report-list improvements-list">
                                <h3>Areas to Improve</h3>

                                {Array.isArray(result.areas_to_improve) ? (
                                    <ul>
                                        {result.areas_to_improve.map(
                                            (item, index) => (
                                                <li key={index}>
                                                    {item}
                                                </li>
                                            )
                                        )}
                                    </ul>
                                ) : (
                                    <p>
                                        {result.areas_to_improve ||
                                            "Continue practicing to improve your skills."}
                                    </p>
                                )}
                            </div>
                        </div>

                        {result.recommendations && (
                            <div className="report-feedback">
                                <h3>Recommendations</h3>

                                <p>
                                    {Array.isArray(result.recommendations)
                                        ? result.recommendations.join(" ")
                                        : result.recommendations}
                                </p>
                            </div>
                        )}

                        <button
                            className="primary-btn report-home-btn"
                            onClick={handleExit}
                        >
                            Back to Dashboard →
                        </button>
                    </section>
                </div>
            </div>
        );
    }

    // Missing question.
    if (!question) {
        return (
            <div className="interview-page loading-page">
                <div className="loading-card">
                    <h2>Interview Question Not Available</h2>

                    <p>
                        {error ||
                            "Please try starting the interview again."}
                    </p>

                    <button
                        className="primary-btn"
                        onClick={handleExit}
                    >
                        Back to Dashboard
                    </button>
                </div>
            </div>
        );
    }

    // Interview workspace.
    return (
        <div className="interview-page">
            <div className="interview-container">
                <header className="interview-header">
                    <div className="brand">
                        <div className="brand-icon">IM</div>
                        <div>
                            <h2>InterviewMate</h2>
                            <span>Mock Interview</span>
                        </div>
                    </div>

                    <button
                        className="exit-btn"
                        onClick={handleExit}
                    >
                        Exit Interview <span>×</span>
                    </button>
                </header>

                {mode === "voice" && (
                    <div className="voice-notice">
                        <span>🎙️</span>
                        Voice mode converts your speech into text.
                        Review and correct your answer before submitting it
                        for evaluation.
                    </div>
                )}

                <div className="interview-workspace-grid">
                    <section className="question-column">
                        <div className="question-main-card">
                            <div className="workspace-card-header">
                                <div>
                                    <span className="section-label">
                                        INTERVIEW DETAILS
                                    </span>

                                    <h2>Your Interview</h2>
                                </div>

                                <div className="interview-logo">IM</div>
                            </div>

                            <div className="subject-mode-details">
                                <div className="subject-detail">
                                    <span>📚</span>

                                    <div>
                                        <small>SUBJECT</small>
                                        <strong>{subject}</strong>
                                    </div>
                                </div>

                                <div className="subject-detail">
                                    <span>💻</span>

                                    <div>
                                        <small>INTERVIEW MODE</small>

                                        <strong>
                                            {mode === "text"
                                                ? "Text Interview"
                                                : "Voice Interview"}
                                        </strong>
                                    </div>
                                </div>

                                <div className="subject-detail">
                                    <span>❓</span>

                                    <div>
                                        <small>TOTAL QUESTIONS</small>
                                        <strong>
                                            {TOTAL_QUESTIONS} Questions
                                        </strong>
                                    </div>
                                </div>
                            </div>

                            <div className="question-divider"></div>

                            <div className="question-card-content">
                                <div className="question-card-top">
                                    <span className="question-number-badge">
                                        QUESTION {questionNumber}
                                    </span>

                                    <span
                                        className={`difficulty-badge ${difficultyClass}`}
                                    >
                                        {question.difficulty}
                                    </span>
                                </div>

                                {question.topic && (
                                    <div className="topic-label">
                                        <span>TOPIC</span>
                                        <strong>{question.topic}</strong>
                                    </div>
                                )}

                                <h2 className="question-text">
                                    {question.question_text}
                                </h2>

                                <p className="question-hint">
                                    Read the question carefully and provide
                                    your best answer.
                                </p>
                            </div>
                        </div>
                    </section>

                    <section className="answer-column">
                        <div className="compact-progress-card">
                            <div className="compact-progress-heading">
                                <div>
                                    <span className="section-label">
                                        YOUR PROGRESS
                                    </span>

                                    <h3>
                                        {questionNumber}
                                        <span>
                                            {" "}/ {TOTAL_QUESTIONS} Questions
                                        </span>
                                    </h3>
                                </div>

                                <div className="progress-percentage">
                                    {Math.round(progress)}%
                                </div>
                            </div>

                            <div className="progress-track">
                                <div
                                    className="progress-fill"
                                    style={{
                                        width: `${progress}%`,
                                    }}
                                ></div>
                            </div>

                            <p className="progress-caption">
                                Keep going! You're doing great.
                            </p>
                        </div>

                        {!evaluation ? (
                            <div className="answer-card">
                                <div className="answer-heading">
                                    <div>
                                        <span className="section-label">
                                            YOUR RESPONSE
                                        </span>

                                        <h2>
                                            {mode === "voice"
                                                ? "Speak Your Answer"
                                                : "Write Your Answer"}
                                        </h2>
                                    </div>

                                    <span className="answer-type-badge">
                                        {subject}
                                    </span>
                                </div>

                                {mode === "voice" && (
                                    <div className="speech-controls">
                                        {speechSupported ? (
                                            <>
                                                <div className="speech-button-row">
                                                    {!isListening ? (
                                                        <button
                                                            type="button"
                                                            className="speech-start-btn"
                                                            onClick={startListening}
                                                            disabled={submitting}
                                                        >
                                                            🎙️ Start Speaking
                                                        </button>
                                                    ) : (
                                                        <button
                                                            type="button"
                                                            className="speech-stop-btn"
                                                            onClick={stopListening}
                                                        >
                                                            ■ Stop Speaking
                                                        </button>
                                                    )}

                                                    <span
                                                        className={`listening-indicator ${
                                                            isListening
                                                                ? "active"
                                                                : ""
                                                        }`}
                                                    >
                                                        {isListening
                                                            ? "Listening..."
                                                            : "Microphone ready"}
                                                    </span>
                                                </div>

                                                <p className="speech-help">
                                                    Click Start Speaking, allow
                                                    microphone access, and speak
                                                    clearly. Your recognized
                                                    words will appear below.
                                                    You can correct them before
                                                    submitting.
                                                </p>
                                            </>
                                        ) : (
                                            <p className="speech-fallback">
                                                Speech recognition is not
                                                supported in this browser.
                                                You can type your answer below.
                                            </p>
                                        )}

                                        {speechMessage && (
                                            <p className="speech-message">
                                                {speechMessage}
                                            </p>
                                        )}
                                    </div>
                                )}

                                <textarea
                                    className="answer-textarea"
                                    value={answer}
                                    onChange={(e) => {
                                        updateAnswer(e.target.value);

                                        if (error) {
                                            setError("");
                                        }
                                    }}
                                    placeholder={
                                        mode === "voice"
                                            ? "Your spoken answer will appear here. You can also type or edit your answer..."
                                            : "Type your answer here...\n\nFor coding questions, write your complete code.\nFor theory questions, explain your answer clearly."
                                    }
                                    rows={10}
                                    disabled={submitting}
                                />

                                <div className="answer-footer">
                                    <span>
                                        {answer.length} characters
                                    </span>

                                    <span>
                                        Review before submitting.
                                    </span>
                                </div>

                                {error && (
                                    <div className="error-message">
                                        <span>⚠</span>
                                        {error}
                                    </div>
                                )}

                                <button
                                    className="primary-btn submit-btn"
                                    onClick={handleSubmitAnswer}
                                    disabled={
                                        submitting || !answer.trim()
                                    }
                                >
                                    {submitting ? (
                                        <>
                                            <span className="button-spinner"></span>
                                            Evaluating Your Answer...
                                        </>
                                    ) : (
                                        <>
                                            Submit Answer <span>→</span>
                                        </>
                                    )}
                                </button>

                                <p className="evaluation-note">
                                    Your answer will be automatically
                                    evaluated using predefined keywords
                                    and criteria.
                                </p>
                            </div>
                        ) : (
                            <div className="evaluation-card">
                                <div className="evaluation-header">
                                    <div>
                                        <span className="section-label">
                                            ANSWER FEEDBACK
                                        </span>

                                        <h2>Answer Evaluation</h2>
                                    </div>

                                    <div className="ai-icon">✓</div>
                                </div>

                                <div className="score-card">
                                    <div className="score-info">
                                        <span>YOUR SCORE</span>

                                        <h3>
                                            {score}<span>/10</span>
                                        </h3>

                                        <p>
                                            {score >= 8
                                                ? "Excellent work! Keep it up."
                                                : score >= 5
                                                    ? "Good effort! Keep improving."
                                                    : "Keep practicing. You can improve!"}
                                        </p>
                                    </div>

                                    <div className="score-circle">
                                        <strong>
                                            {score * 10}%
                                        </strong>
                                    </div>
                                </div>

                                <div className="evaluation-section ideal-answer-section">
                                    <div className="evaluation-title">
                                        <span className="evaluation-icon">
                                            💡
                                        </span>

                                        <h3>Ideal Answer</h3>
                                    </div>

                                    <pre className="ideal-answer-code">
                                        <code>
                                            {evaluation.ideal_answer}
                                        </code>
                                    </pre>
                                </div>

                                <div className="evaluation-section mistakes-section">
                                    <div className="evaluation-title">
                                        <span className="evaluation-icon">
                                            🔍
                                        </span>

                                        <h3>Mistakes</h3>
                                    </div>

                                    <p>{evaluation.mistakes}</p>
                                </div>

                                <div className="evaluation-section suggestions-section">
                                    <div className="evaluation-title">
                                        <span className="evaluation-icon">
                                            🚀
                                        </span>

                                        <h3>Improvement Suggestions</h3>
                                    </div>

                                    <p>
                                        {evaluation.improvement_suggestions}
                                    </p>
                                </div>

                                {error && (
                                    <div className="error-message">
                                        <span>⚠</span>
                                        {error}
                                    </div>
                                )}

                                <button
                                    className="primary-btn next-question-btn"
                                    onClick={handleNextQuestion}
                                >
                                    Next Question <span>→</span>
                                </button>
                            </div>
                        )}
                    </section>
                </div>

                <footer className="interview-footer">
                    <span>InterviewMate</span>
                    <span>Practice • Improve • Succeed</span>
                </footer>
            </div>
        </div>
    );
}

export default MockInterviewSession;
