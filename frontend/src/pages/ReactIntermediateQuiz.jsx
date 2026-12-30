
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function ReactIntermediateQuiz() {
    const navigate = useNavigate();

    const questions = [
        {
            question: "1. What is Lifting State Up in React?",
            options: [
                "Moving state to a common parent component",
                "Moving state to a child component",
                "Deleting component state",
                "Using global variables"
            ],
            answer: "Moving state to a common parent component"
        },
        {
            question: "2. What is the main purpose of useRef?",
            options: [
                "To update the component automatically",
                "To store a mutable value without causing re-render",
                "To fetch API data",
                "To create routes"
            ],
            answer: "To store a mutable value without causing re-render"
        },
        {
            question: "3. What does useMemo do?",
            options: [
                "Creates a new component",
                "Stores API responses permanently",
                "Memoizes a calculated value",
                "Handles routing"
            ],
            answer: "Memoizes a calculated value"
        },
        {
            question: "4. What is the purpose of useCallback?",
            options: [
                "To memoize a function",
                "To update state",
                "To create HTML elements",
                "To handle errors"
            ],
            answer: "To memoize a function"
        },
        {
            question: "5. Which hook is used to access Context API values?",
            options: [
                "useEffect",
                "useRef",
                "useContext",
                "useMemo"
            ],
            answer: "useContext"
        },
        {
            question: "6. What is React Router used for?",
            options: [
                "Database management",
                "Navigation between pages",
                "Styling components",
                "Managing server requests"
            ],
            answer: "Navigation between pages"
        },
        {
            question: "7. Which Axios method is commonly used to retrieve data from an API?",
            options: [
                "API.post()",
                "API.delete()",
                "API.get()",
                "API.put()"
            ],
            answer: "API.get()"
        },
        {
            question: "8. What is a Custom Hook?",
            options: [
                "A reusable JavaScript function that uses React Hooks",
                "A CSS component",
                "A database function",
                "A built-in HTML element"
            ],
            answer: "A reusable JavaScript function that uses React Hooks"
        },
        {
            question: "9. What does React.memo help with?",
            options: [
                "Preventing unnecessary component re-renders when props are unchanged",
                "Creating API endpoints",
                "Changing CSS styles",
                "Managing database connections"
            ],
            answer: "Preventing unnecessary component re-renders when props are unchanged"
        },
        {
            question: "10. Why are keys important when rendering lists in React?",
            options: [
                "They improve CSS styling",
                "They help React identify list items between renders",
                "They create API requests",
                "They automatically sort data"
            ],
            answer: "They help React identify list items between renders"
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
                    level: "Intermediate",
                    quiz_name: "React Intermediate Quiz",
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

                <button onClick={() => navigate("/learning/react/intermediate")}>
                    Back to Lessons
                </button>
            </nav>

            <div className="course-content">
                {!finished ? (
                    <div className="level-card">
                        <h1>React Intermediate Quiz ⚛️</h1>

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

                        <button onClick={() => navigate("/learning/react/intermediate")}>
                            Back to Lessons
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ReactIntermediateQuiz;
