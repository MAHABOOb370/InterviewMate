
import React, { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./PracticeTest.css";

const optionLetters = ["A", "B", "C", "D"];

function cleanOption(option) {
    return String(option).replace(/^[A-D]\.\s*/, "");
}

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
        remainingSeconds
    ).padStart(2, "0")}`;
}

function PracticeTest() {
    const location = useLocation();
    const navigate = useNavigate();

    const {
        subject,
        level,
        questionCount,
        duration
    } = location.state || {};

    const [attempt, setAttempt] = useState(null);
    const [questions, setQuestions] = useState([]);
    const [answers, setAnswers] = useState({});
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [timeLeft, setTimeLeft] = useState(0);

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [result, setResult] = useState(null);

    const startedRef = useRef(false);
    const submittingRef = useRef(false);
    const submitRef = useRef(null);

    // Start the practice test
    useEffect(() => {
        if (!subject || !level || !questionCount || !duration) {
            navigate("/practice-tests", { replace: true });
            return;
        }

        if (startedRef.current) return;

        startedRef.current = true;

        const startTest = async () => {
            try {
                setLoading(true);

                const response = await API.post(
                    "practice-tests/start/",
                    {
                        subject,
                        level,
                        questionCount,
                        duration
                    }
                );

                setAttempt(response.data.attempt);
                setQuestions(response.data.questions || []);
                setTimeLeft(duration * 60);
            } catch (err) {
                console.error("Start test error:", err);

                setError(
                    err.response?.data?.message ||
                    "Unable to start the practice test. Please try again."
                );
            } finally {
                setLoading(false);
            }
        };

        startTest();
    }, [subject, level, questionCount, duration, navigate]);

    // Automatically submit when the timer reaches zero
    useEffect(() => {
        if (!attempt || result || loading || submitting) return;

        const timer = setInterval(() => {
            setTimeLeft((previousTime) => {
                if (previousTime <= 1) {
                    clearInterval(timer);

                    if (submitRef.current) {
                        submitRef.current(true);
                    }

                    return 0;
                }

                return previousTime - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [attempt, result, loading, submitting]);

    // Select an answer
    const handleOptionSelect = (questionId, optionLetter) => {
        setAnswers((previousAnswers) => ({
            ...previousAnswers,
            [questionId]: optionLetter
        }));
    };

    // Submit the test
    const handleSubmit = async (automatic = false) => {
        if (!attempt || submittingRef.current || result) return;

        if (!automatic) {
            const confirmed = window.confirm(
                "Are you sure you want to submit your practice test?"
            );

            if (!confirmed) return;
        }

        submittingRef.current = true;
        setSubmitting(true);
        setError("");

        try {
            const submittedAnswers = questions.map((question) => ({
                question_id: question.id,
                selected_option: answers[question.id] || ""
            }));

            const response = await API.post(
                "practice-tests/submit/",
                {
                    attempt_id: attempt.id,
                    answers: submittedAnswers
                }
            );

            setResult(response.data.result);
        } catch (err) {
            console.error("Submit test error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to submit your test. Please try again."
            );

            submittingRef.current = false;
        } finally {
            setSubmitting(false);
        }
    };

    // Keep the latest submit function available to the timer
    submitRef.current = handleSubmit;

    // Loading screen
    if (loading) {
        return (
            <div className="practice-test-loading">
                <div className="practice-test-spinner"></div>
                <h2>Preparing Your Practice Test</h2>
                <p>Please wait while we load your questions...</p>
            </div>
        );
    }

    // Start test error
    if (error && questions.length === 0) {
        return (
            <div className="practice-test-error">
                <h2>Unable to Start Test</h2>
                <p>{error}</p>
                <button onClick={() => navigate("/practice-tests")}>
                    Back to Practice Tests
                </button>
            </div>
        );
    }

    // Test result screen
    if (result) {
        return (
            <div className="practice-test-page">
                <div className="practice-result-container">

                    <div className="practice-result-header">
                        <div className="practice-result-icon">🏆</div>
                        <h1>Practice Test Completed!</h1>
                        <p>
                            You have successfully completed your {result.subject} test.
                        </p>
                    </div>

                    <div className="practice-score-card">
                        <span>Your Score</span>
                        <h2>{result.score}/{result.total_questions}</h2>
                        <h3>{Number(result.percentage).toFixed(1)}%</h3>
                    </div>

                    <div className="practice-result-stats">
                        <div className="result-stat">
                            <h3>{result.total_questions}</h3>
                            <p>Total Questions</p>
                        </div>

                        <div className="result-stat correct-stat">
                            <h3>{result.correct_answers}</h3>
                            <p>Correct Answers</p>
                        </div>

                        <div className="result-stat wrong-stat">
                            <h3>{result.wrong_answers}</h3>
                            <p>Wrong / Unanswered</p>
                        </div>
                    </div>

                    <div className="practice-review-section">
                        <h2>Answer Review</h2>

                        {result.answers?.map((answer, index) => (
                            <div
                                className="practice-review-card"
                                key={answer.question_id}
                            >
                                <h3>
                                    Question {index + 1}

                                    <span
                                        className={
                                            answer.is_correct
                                                ? "review-correct"
                                                : "review-wrong"
                                        }
                                    >
                                        {answer.is_correct
                                            ? "Correct"
                                            : "Incorrect"}
                                    </span>
                                </h3>

                                <p className="review-question">
                                    {answer.question_text}
                                </p>

                                <p>
                                    Your answer:{" "}
                                    <strong>
                                        {answer.selected_option || "Not answered"}
                                    </strong>
                                </p>

                                <p>
                                    Correct answer:{" "}
                                    <strong>{answer.correct_option}</strong>
                                </p>

                                {answer.explanation && (
                                    <div className="review-explanation">
                                        <strong>Explanation</strong>
                                        <p>{answer.explanation}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    <button
                        className="practice-home-button"
                        onClick={() => navigate("/practice-tests")}
                    >
                        Back to Practice Tests
                    </button>

                </div>
            </div>
        );
    }

    // No questions available
    if (!questions.length) {
        return (
            <div className="practice-test-error">
                <h2>No Questions Available</h2>
                <p>No questions were returned for this test.</p>
                <button onClick={() => navigate("/practice-tests")}>
                    Back to Practice Tests
                </button>
            </div>
        );
    }

    const question = questions[currentQuestion];

    const answeredCount = Object.keys(answers).length;

    const unansweredCount = questions.length - answeredCount;

    const progress = (answeredCount / questions.length) * 100;

    return (
        <div className="practice-test-page">
            <div className="practice-test-container">

                {/* HEADER */}
                <div className="practice-test-header">
                    <div>
                        <span className="practice-test-label">
                            PRACTICE TEST
                        </span>

                        <h1>{subject}</h1>

                        <p>{level} Level</p>
                    </div>

                    <div className="practice-timer">
                        <span>Time Remaining</span>

                        <h2 className={timeLeft <= 60 ? "timer-warning" : ""}>
                            {formatTime(timeLeft)}
                        </h2>
                    </div>
                </div>

                {/* PROGRESS */}
                <div className="practice-progress-section">
                    <div className="practice-progress-info">
                        <span>
                            Question {currentQuestion + 1} of {questions.length}
                        </span>

                        <span>
                            {answeredCount} Answered
                        </span>
                    </div>

                    <div className="practice-progress-bar">
                        <div
                            style={{ width: `${progress}%` }}
                        ></div>
                    </div>
                </div>

                {error && (
                    <div className="practice-inline-error">
                        {error}
                    </div>
                )}

                {/* TWO COLUMN LAYOUT */}
                <div className="practice-test-layout">

                    {/* LEFT SIDE: QUESTION AND OPTIONS */}
                    <main className="practice-main-content">

                        <div className="practice-question-card">
                            <span className="practice-question-number">
                                QUESTION {currentQuestion + 1}
                            </span>

                            <h2>{question.question_text}</h2>

                            <div className="practice-options">
                                {question.options.map((option, index) => {
                                    const letter = optionLetters[index];

                                    const selected =
                                        answers[question.id] === letter;

                                    return (
                                        <button
                                            type="button"
                                            key={index}
                                            className={`practice-option ${
                                                selected ? "selected-option" : ""
                                            }`}
                                            onClick={() =>
                                                handleOptionSelect(question.id, letter)
                                            }
                                            disabled={submitting}
                                        >
                                            <span className="option-letter">
                                                {letter}
                                            </span>

                                            <span className="option-text">
                                                {cleanOption(option)}
                                            </span>

                                            {selected && (
                                                <span className="option-check">
                                                    ✓
                                                </span>
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* PREVIOUS AND NEXT */}
                        <div className="practice-question-navigation">
                            <button
                                className="practice-previous-button"
                                disabled={currentQuestion === 0 || submitting}
                                onClick={() =>
                                    setCurrentQuestion((previous) => previous - 1)
                                }
                            >
                                ← Previous
                            </button>

                            <button
                                className="practice-next-button"
                                disabled={
                                    currentQuestion === questions.length - 1 ||
                                    submitting
                                }
                                onClick={() =>
                                    setCurrentQuestion((previous) => previous + 1)
                                }
                            >
                                Next →
                            </button>
                        </div>

                    </main>

                    {/* RIGHT SIDE: QUESTION NAVIGATOR AND SUBMIT */}
                    <aside className="practice-sidebar">

                        {/* QUESTION NAVIGATOR */}
                        <div className="practice-question-palette">
                            <h3>Question Navigator</h3>

                            <p className="practice-navigator-instruction">
                                Click any number to jump directly to that question.
                            </p>

                            <div className="practice-palette-grid">
                                {questions.map((item, index) => (
                                    <button
                                        type="button"
                                        key={item.id}
                                        aria-label={`Go to question ${index + 1}`}
                                        aria-current={
                                            currentQuestion === index
                                                ? "step"
                                                : undefined
                                        }
                                        className={[
                                            "practice-palette-button",
                                            currentQuestion === index
                                                ? "palette-current"
                                                : "",
                                            answers[item.id]
                                                ? "palette-answered"
                                                : ""
                                        ].join(" ")}
                                        onClick={() => setCurrentQuestion(index)}
                                        disabled={submitting}
                                    >
                                        {index + 1}
                                    </button>
                                ))}
                            </div>

                            {/* LEGEND */}
                            <div className="practice-palette-legend">
                                <span>
                                    <i className="legend-current"></i>
                                    Current
                                </span>

                                <span>
                                    <i className="legend-answered"></i>
                                    Answered
                                </span>

                                <span>
                                    <i className="legend-unanswered"></i>
                                    Unanswered
                                </span>
                            </div>
                        </div>

                        {/* SUBMIT TEST */}
                        <div className="practice-submit-section">
                            <div>
                                <h3>Ready to Submit?</h3>

                                <p>
                                    {unansweredCount} questions remaining.
                                </p>
                            </div>

                            <button
                                className="practice-submit-button"
                                onClick={() => handleSubmit(false)}
                                disabled={submitting}
                            >
                                {submitting ? "Submitting..." : "Submit Test"}
                            </button>
                        </div>

                    </aside>

                </div>
            </div>
        </div>
    );
}

export default PracticeTest;
