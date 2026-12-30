
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function SoftwareTestingBeginnerQuiz() {
    const navigate = useNavigate();

    const questions = [
        {
            question: "1. What is Software Testing?",
            options: [
                "Writing application code",
                "Checking software to identify defects",
                "Designing database tables",
                "Creating user interfaces"
            ],
            answer: "Checking software to identify defects"
        },
        {
            question: "2. What is the main objective of Software Testing?",
            options: [
                "To increase file size",
                "To identify defects and verify software quality",
                "To create programming languages",
                "To replace developers"
            ],
            answer: "To identify defects and verify software quality"
        },
        {
            question: "3. What does SDLC stand for?",
            options: [
                "Software Development Life Cycle",
                "Software Design Level Control",
                "System Data Life Connection",
                "Software Deployment Level Cycle"
            ],
            answer: "Software Development Life Cycle"
        },
        {
            question: "4. What does STLC stand for?",
            options: [
                "System Testing Level Control",
                "Software Testing Life Cycle",
                "Software Technical Learning Course",
                "System Technology Life Cycle"
            ],
            answer: "Software Testing Life Cycle"
        },
        {
            question: "5. Which of the following is a testing level?",
            options: [
                "Unit Testing",
                "Database Designing",
                "Code Formatting",
                "UI Development"
            ],
            answer: "Unit Testing"
        },
        {
            question: "6. What is Manual Testing?",
            options: [
                "Testing performed by a human without test automation",
                "Testing performed only by robots",
                "Testing without checking results",
                "Testing performed by a compiler"
            ],
            answer: "Testing performed by a human without test automation"
        },
        {
            question: "7. What is a test case?",
            options: [
                "A programming language",
                "A document containing steps, inputs and expected results",
                "A database connection",
                "A software installation file"
            ],
            answer: "A document containing steps, inputs and expected results"
        },
        {
            question: "8. What is a bug in software testing?",
            options: [
                "A feature request",
                "An error or defect in software",
                "A testing tool",
                "A project deadline"
            ],
            answer: "An error or defect in software"
        },
        {
            question: "9. What is the purpose of a bug report?",
            options: [
                "To document and communicate software defects",
                "To create application designs",
                "To install software",
                "To write source code"
            ],
            answer: "To document and communicate software defects"
        },
        {
            question: "10. What is Regression Testing?",
            options: [
                "Testing only newly created software",
                "Checking existing functionality after changes",
                "Testing without test cases",
                "Checking database storage only"
            ],
            answer: "Checking existing functionality after changes"
        },
        {
            question: "11. Which testing checks individual components?",
            options: [
                "System Testing",
                "Acceptance Testing",
                "Unit Testing",
                "Performance Testing"
            ],
            answer: "Unit Testing"
        },
        {
            question: "12. What is Integration Testing?",
            options: [
                "Testing individual lines of code",
                "Testing interactions between combined components",
                "Testing only the user interface",
                "Testing software installation"
            ],
            answer: "Testing interactions between combined components"
        },
        {
            question: "13. What is Smoke Testing?",
            options: [
                "Detailed testing of every feature",
                "Basic testing to check whether major functionality works",
                "Testing application security only",
                "Testing database performance only"
            ],
            answer: "Basic testing to check whether major functionality works"
        },
        {
            question: "14. What is a Test Scenario?",
            options: [
                "A high-level description of what needs to be tested",
                "A programming error",
                "A database table",
                "A software development tool"
            ],
            answer: "A high-level description of what needs to be tested"
        },
        {
            question: "15. What does Expected Result mean in a test case?",
            options: [
                "The actual application output",
                "The result that should occur when the test is executed",
                "The developer's salary",
                "The number of test cases"
            ],
            answer: "The result that should occur when the test is executed"
        },
        {
            question: "16. What is the first step when reporting a bug?",
            options: [
                "Delete the application",
                "Clearly document the defect and reproduction steps",
                "Close the test case",
                "Ignore the issue"
            ],
            answer: "Clearly document the defect and reproduction steps"
        },
        {
            question: "17. What does Severity indicate in a bug report?",
            options: [
                "The impact of the defect on the application",
                "The time taken to write code",
                "The developer's experience",
                "The number of users in a team"
            ],
            answer: "The impact of the defect on the application"
        },
        {
            question: "18. What does Priority indicate in bug management?",
            options: [
                "How urgently a defect should be fixed",
                "The size of the application",
                "The programming language used",
                "The number of developers"
            ],
            answer: "How urgently a defect should be fixed"
        },
        {
            question: "19. What is the purpose of a Test Summary Report?",
            options: [
                "To summarize testing activities and results",
                "To write application source code",
                "To create database backups",
                "To design application logos"
            ],
            answer: "To summarize testing activities and results"
        },
        {
            question: "20. What is the difference between Verification and Validation?",
            options: [
                "Both mean exactly the same thing",
                "Verification checks work products; Validation checks whether the product meets user needs",
                "Verification is coding; Validation is database design",
                "Both are types of programming languages"
            ],
            answer: "Verification checks work products; Validation checks whether the product meets user needs"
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
                    subject: "Software Testing",
                    level: "Beginner",
                    quiz_name: "Software Testing Beginner Quiz",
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

                <button onClick={() => navigate("/learning/software-testing/beginner")}>
                    Back to Lessons
                </button>
            </nav>

            <div className="course-content">
                {!finished ? (
                    <div className="level-card">
                        <h1>Software Testing Beginner Quiz 🧪</h1>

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

                        <button onClick={() => navigate("/learning/software-testing/beginner")}>
                            Back to Lessons
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default SoftwareTestingBeginnerQuiz;
