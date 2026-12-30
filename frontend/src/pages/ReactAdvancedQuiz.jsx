
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function ReactAdvancedQuiz() {
    const navigate = useNavigate();

    const questions = [
        {
            question: "1. What is the main purpose of useReducer()?",
            options: [
                "To manage complex state logic",
                "To navigate between pages",
                "To fetch API data",
                "To create CSS styles"
            ],
            answer: "To manage complex state logic"
        },
        {
            question: "2. Which function updates state in useReducer?",
            options: ["setState()", "dispatch()", "update()", "change()"],
            answer: "dispatch()"
        },
        {
            question: "3. What does React.lazy() help achieve?",
            options: [
                "State management",
                "Code splitting",
                "Form validation",
                "Event handling"
            ],
            answer: "Code splitting"
        },
        {
            question: "4. Which component is used with React.lazy() to show fallback content?",
            options: ["Fragment", "StrictMode", "Suspense", "Provider"],
            answer: "Suspense"
        },
        {
            question: "5. What is the purpose of useTransition()?",
            options: [
                "To manage urgent and non-urgent updates",
                "To create references",
                "To handle API errors",
                "To create context"
            ],
            answer: "To manage urgent and non-urgent updates"
        },
        {
            question: "6. Which React API allows rendering children outside their parent DOM node?",
            options: [
                "createRoot()",
                "createPortal()",
                "createContext()",
                "cloneElement()"
            ],
            answer: "createPortal()"
        },
        {
            question: "7. What is the main purpose of an Error Boundary?",
            options: [
                "To catch rendering errors in child components",
                "To handle CSS errors",
                "To validate user input",
                "To manage application routes"
            ],
            answer: "To catch rendering errors in child components"
        },
        {
            question: "8. Which lifecycle method is used by class-based Error Boundaries to update error state?",
            options: [
                "componentDidMount()",
                "componentWillUnmount()",
                "getDerivedStateFromError()",
                "shouldComponentUpdate()"
            ],
            answer: "getDerivedStateFromError()"
        },
        {
            question: "9. What is the purpose of useImperativeHandle()?",
            options: [
                "To customize the ref value exposed to a parent",
                "To create a new React component",
                "To fetch external data",
                "To update the browser URL"
            ],
            answer: "To customize the ref value exposed to a parent"
        },
        {
            question: "10. Which React feature helps measure rendering performance?",
            options: [
                "React.Fragment",
                "React.Profiler",
                "React.StrictMode",
                "React.Suspense"
            ],
            answer: "React.Profiler"
        },
        {
            question: "11. What does useDeferredValue() help with?",
            options: [
                "Deferring updates to a value",
                "Deleting state variables",
                "Creating event handlers",
                "Replacing useEffect()"
            ],
            answer: "Deferring updates to a value"
        },
        {
            question: "12. What is the purpose of React.memo()?",
            options: [
                "To prevent all component rendering",
                "To skip unnecessary re-renders when props are unchanged",
                "To manage global state",
                "To create a custom hook"
            ],
            answer: "To skip unnecessary re-renders when props are unchanged"
        },
        {
            question: "13. Which Hook is commonly used to cache an expensive calculation?",
            options: ["useEffect()", "useRef()", "useMemo()", "useContext()"],
            answer: "useMemo()"
        },
        {
            question: "14. What is the purpose of useCallback()?",
            options: [
                "To cache a function definition",
                "To cache an API response automatically",
                "To create a new DOM element",
                "To handle component errors"
            ],
            answer: "To cache a function definition"
        },
        {
            question: "15. What is code splitting in React?",
            options: [
                "Breaking CSS into multiple files",
                "Loading JavaScript code in smaller parts when needed",
                "Removing unused HTML elements",
                "Splitting a component into multiple states"
            ],
            answer: "Loading JavaScript code in smaller parts when needed"
        },
        {
            question: "16. Which React API is used to create a Context object?",
            options: [
                "React.createContext()",
                "React.createPortal()",
                "React.createRef()",
                "React.createElement()"
            ],
            answer: "React.createContext()"
        },
        {
            question: "17. What is the main purpose of a custom Hook?",
            options: [
                "To reuse stateful logic between components",
                "To replace React components",
                "To create HTML elements",
                "To configure CSS"
            ],
            answer: "To reuse stateful logic between components"
        },
        {
            question: "18. Which Hook can access a DOM element directly?",
            options: [
                "useMemo()",
                "useRef()",
                "useContext()",
                "useReducer()"
            ],
            answer: "useRef()"
        },
        {
            question: "19. What is a compound component pattern?",
            options: [
                "A group of components working together through a shared API",
                "A component containing only CSS",
                "A component without props",
                "A component that cannot use state"
            ],
            answer: "A group of components working together through a shared API"
        },
        {
            question: "20. What is the purpose of React.StrictMode?",
            options: [
                "To improve CSS styling",
                "To identify potential problems during development",
                "To deploy React applications",
                "To replace Error Boundaries"
            ],
            answer: "To identify potential problems during development"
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
                    level: "Advanced",
                    quiz_name: "React Advanced Quiz",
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

                <button
                    onClick={() =>
                        navigate("/learning/react/advanced")
                    }
                >
                    Back to Lessons
                </button>
            </nav>

            <div className="course-content">
                {!finished ? (
                    <div className="level-card">
                        <h1>React Advanced Quiz 📝</h1>

                        <p>
                            Question {currentQuestion + 1} of {questions.length}
                        </p>

                        <div className="quiz-progress">
                            <div
                                className="quiz-progress-fill"
                                style={{
                                    width: `${
                                        ((currentQuestion + 1) /
                                            questions.length) * 100
                                    }%`
                                }}
                            ></div>
                        </div>

                        <h2>{question.question}</h2>

                        <div className="quiz-options">
                            {question.options.map((option, index) => (
                                <label
                                    key={index}
                                    className={`quiz-option ${
                                        submitted &&
                                        option === question.answer
                                            ? "correct"
                                            : submitted &&
                                              option === selectedAnswer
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
                                        onChange={() =>
                                            setSelectedAnswer(option)
                                        }
                                    />

                                    {option}
                                </label>
                            ))}
                        </div>

                        {submitted && (
                            <p
                                className={
                                    selectedAnswer === question.answer
                                        ? "correct-text"
                                        : "incorrect-text"
                                }
                            >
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

                        <h2>
                            Your Score: {score} / {questions.length}
                        </h2>

                        <h3>
                            Percentage:{" "}
                            {Math.round(
                                (score / questions.length) * 100
                            )}%
                        </h3>

                        <p>
                            {score >= 16
                                ? "Excellent work! Keep learning. 🌟"
                                : score >= 10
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

                                <button
                                    onClick={() => saveQuizResult(score)}
                                >
                                    Retry Saving
                                </button>
                            </div>
                        )}

                        {saveStatus ===
                            "Login required. Please log in again." && (
                            <p className="incorrect-text">
                                Login required. Please log in again.
                            </p>
                        )}

                        <button onClick={restartQuiz}>
                            Try Again
                        </button>

                        <button
                            onClick={() =>
                                navigate("/learning/react/advanced")
                            }
                        >
                            Back to Lessons
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ReactAdvancedQuiz;
