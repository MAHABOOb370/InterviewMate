import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function ReactBeginnerQuiz() {
    const navigate = useNavigate();

    const questions = [
        {
            question: "1. What is React?",
            options: [
                "A database",
                "A JavaScript library for building user interfaces",
                "A programming language",
                "A CSS framework"
            ],
            answer: "A JavaScript library for building user interfaces"
        },
        {
            question: "2. Who developed React?",
            options: ["Google", "Microsoft", "Facebook (Meta)", "Amazon"],
            answer: "Facebook (Meta)"
        },
        {
            question: "3. What is JSX?",
            options: [
                "A database language",
                "HTML-like syntax used in JavaScript",
                "A CSS property",
                "A React hook"
            ],
            answer: "HTML-like syntax used in JavaScript"
        },
        {
            question: "4. Which function is commonly used to create a React component?",
            options: ["A JavaScript function", "A SQL query", "A CSS selector", "A Python function"],
            answer: "A JavaScript function"
        },
        {
            question: "5. Which method creates a React root?",
            options: [
                "React.start()",
                "ReactDOM.createRoot()",
                "React.renderPage()",
                "document.createReact()"
            ],
            answer: "ReactDOM.createRoot()"
        },
        {
            question: "6. What are props in React?",
            options: [
                "Data passed from parent to child components",
                "CSS styles",
                "Database records",
                "Routes"
            ],
            answer: "Data passed from parent to child components"
        },
        {
            question: "7. Which hook is used to manage state?",
            options: ["useEffect", "useNavigate", "useState", "useRoute"],
            answer: "useState"
        },
        {
            question: "8. What is the purpose of useEffect?",
            options: [
                "To create CSS files",
                "To handle side effects in components",
                "To create databases",
                "To define props"
            ],
            answer: "To handle side effects in components"
        },
        {
            question: "9. How does a parent component pass data to a child?",
            options: ["Using props", "Using CSS", "Using SQL", "Using loops only"],
            answer: "Using props"
        },
        {
            question: "10. Why do we use the key prop when rendering lists?",
            options: [
                "To add CSS colors",
                "To help React identify list items",
                "To create routes",
                "To connect to an API"
            ],
            answer: "To help React identify list items"
        }
    ];

    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState("");
    const [answers, setAnswers] = useState([]);
    const [submitted, setSubmitted] = useState(false);
    const [finished, setFinished] = useState(false);
    const [saveStatus, setSaveStatus] = useState("");

    const question = questions[currentQuestion];

    const saveQuizResult = async (finalScore) => {
        const token = localStorage.getItem("accessToken");

        if (!token) {
            setSaveStatus("Login required. Please log in again.");
            return;
        }

        try {
            setSaveStatus("saving");

            await API.post(
                "learning/quizzes/",
                {
                    subject: "React",
                    level: "Beginner",
                    quiz_name: "React Beginner Quiz",
                    score: finalScore,
                    total_questions: questions.length
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setSaveStatus("saved");
        } catch (error) {
            console.error(
                "Error saving quiz result:",
                error.response?.data || error.message
            );
            setSaveStatus("error");
        }
    };

    const handleSubmit = () => {
        if (!selectedAnswer) {
            alert("Please select an answer!");
            return;
        }

        const updatedAnswers = [
            ...answers,
            {
                selected: selectedAnswer,
                correct: selectedAnswer === question.answer
            }
        ];

        setAnswers(updatedAnswers);
        setSubmitted(true);

        if (currentQuestion === questions.length - 1) {
            const finalScore = updatedAnswers.filter(
                item => item.correct
            ).length;

            setFinished(true);
            saveQuizResult(finalScore);
        }
    };

    const handleNext = () => {
        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
            setSelectedAnswer("");
            setSubmitted(false);
        }
    };

    const score = answers.filter(item => item.correct).length;

    const restartQuiz = () => {
        setCurrentQuestion(0);
        setSelectedAnswer("");
        setAnswers([]);
        setSubmitted(false);
        setFinished(false);
        setSaveStatus("");
    };

    return (
        <div className="course-container">
            <nav className="course-navbar">
                <h2>InterviewMate</h2>

                <button onClick={() => navigate("/learning/react/beginner")}>
                    Back to Lessons
                </button>
            </nav>

            <div className="course-content">
                {!finished ? (
                    <div className="level-card">
                        <h1>React Beginner Quiz ⚛️</h1>

                        <p>
                            Question {currentQuestion + 1} of {questions.length}
                        </p>

                        <div className="quiz-progress">
                            <div
                                className="quiz-progress-fill"
                                style={{
                                    width: `${((currentQuestion + 1) / questions.length) * 100}%`
                                }}
                            ></div>
                        </div>

                        <h2>{question.question}</h2>

                        <div className="quiz-options">
                            {question.options.map((option, index) => (
                                <label
                                    key={index}
                                    className={`quiz-option ${
                                        submitted && option === question.answer
                                            ? "correct"
                                            : submitted && option === selectedAnswer
                                            ? "incorrect"
                                            : selectedAnswer === option
                                            ? "selected"
                                            : ""
                                    }`}
                                >
                                    <input
                                        type="radio"
                                        name="answer"
                                        value={option}
                                        checked={selectedAnswer === option}
                                        disabled={submitted}
                                        onChange={() => setSelectedAnswer(option)}
                                    />

                                    {option}
                                </label>
                            ))}
                        </div>

                        {submitted && (
                            <p className={
                                selectedAnswer === question.answer
                                    ? "correct-text"
                                    : "incorrect-text"
                            }>
                                {selectedAnswer === question.answer
                                    ? "Correct answer! 🎉"
                                    : `Incorrect! Correct answer: ${question.answer}`}
                            </p>
                        )}

                        {!submitted ? (
                            <button onClick={handleSubmit}>
                                Submit Answer
                            </button>
                        ) : currentQuestion < questions.length - 1 ? (
                            <button onClick={handleNext}>
                                Next Question
                            </button>
                        ) : null}
                    </div>
                ) : (
                    <div className="level-card quiz-result">
                        <h1>Quiz Completed! 🎉</h1>

                        <h2>Your Score: {score} / {questions.length}</h2>

                        <h3>
                            Percentage: {Math.round((score / questions.length) * 100)}%
                        </h3>

                        <p>
                            {score >= 8
                                ? "Excellent work! Keep learning. 🌟"
                                : score >= 5
                                ? "Good effort! Revise the topics and try again. 👍"
                                : "Keep practising. You can improve! 💪"}
                        </p>

                        {saveStatus === "saving" && (
                            <p>Saving your quiz result... ⏳</p>
                        )}

                        {saveStatus === "saved" && (
                            <p className="correct-text">
                                Quiz result saved successfully! ✅
                            </p>
                        )}

                        {saveStatus === "error" && (
                            <div>
                                <p className="incorrect-text">
                                    Unable to save your quiz result.
                                </p>

                                <button onClick={() => saveQuizResult(score)}>
                                    Retry Saving
                                </button>
                            </div>
                        )}

                        {saveStatus === "Login required. Please log in again." && (
                            <p className="incorrect-text">
                                Login required. Please log in again.
                            </p>
                        )}

                        <button onClick={restartQuiz}>
                            Try Again
                        </button>

                        <button onClick={() => navigate("/learning/react/beginner")}>
                            Back to Lessons
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ReactBeginnerQuiz;