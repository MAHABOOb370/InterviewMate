
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function SoftwareTestingIntermediateQuiz() {
    const navigate = useNavigate();

    const questions = [
        {
            question: "1. What is Functional Testing?",
            options: [
                "Testing application performance",
                "Checking whether features work according to requirements",
                "Testing server hardware",
                "Checking application security only"
            ],
            answer: "Checking whether features work according to requirements"
        },
        {
            question: "2. Which of the following is an example of Non-Functional Testing?",
            options: [
                "Login functionality testing",
                "Registration form validation",
                "Performance Testing",
                "Password reset testing"
            ],
            answer: "Performance Testing"
        },
        {
            question: "3. What is the main purpose of Smoke Testing?",
            options: [
                "To test every feature in detail",
                "To check whether the critical functionalities of a new build work",
                "To test application security only",
                "To check database storage"
            ],
            answer: "To check whether the critical functionalities of a new build work"
        },
        {
            question: "4. When is Sanity Testing generally performed?",
            options: [
                "After a small change or bug fix",
                "Before requirements are collected",
                "Only before application development",
                "After deleting the application"
            ],
            answer: "After a small change or bug fix"
        },
        {
            question: "5. What is the main difference between Smoke Testing and Sanity Testing?",
            options: [
                "Smoke testing checks basic build stability; sanity testing checks specific changes",
                "Both are exactly the same",
                "Smoke testing checks only security",
                "Sanity testing checks only database performance"
            ],
            answer: "Smoke testing checks basic build stability; sanity testing checks specific changes"
        },
        {
            question: "6. What is Regression Testing?",
            options: [
                "Testing only newly developed features",
                "Checking whether existing functionality still works after changes",
                "Testing without requirements",
                "Checking only application design"
            ],
            answer: "Checking whether existing functionality still works after changes"
        },
        {
            question: "7. What is Retesting?",
            options: [
                "Testing unrelated application features",
                "Testing a previously failed test case after fixing its defect",
                "Testing application performance",
                "Testing only new requirements"
            ],
            answer: "Testing a previously failed test case after fixing its defect"
        },
        {
            question: "8. Which statement correctly describes Retesting and Regression Testing?",
            options: [
                "Both check exactly the same thing",
                "Retesting verifies a specific fix; regression checks existing features",
                "Regression testing checks only new features",
                "Retesting is performed only before development"
            ],
            answer: "Retesting verifies a specific fix; regression checks existing features"
        },
        {
            question: "9. What is Integration Testing?",
            options: [
                "Testing individual components separately",
                "Testing communication between combined modules",
                "Testing only application appearance",
                "Testing only source code formatting"
            ],
            answer: "Testing communication between combined modules"
        },
        {
            question: "10. What is System Testing?",
            options: [
                "Testing individual functions only",
                "Testing the complete integrated application",
                "Testing only database tables",
                "Testing only user registration"
            ],
            answer: "Testing the complete integrated application"
        },
        {
            question: "11. What is the primary purpose of a Test Plan?",
            options: [
                "To define testing scope, resources, schedule and approach",
                "To write application source code",
                "To design database tables",
                "To create user accounts"
            ],
            answer: "To define testing scope, resources, schedule and approach"
        },
        {
            question: "12. What does a Test Strategy describe?",
            options: [
                "The overall testing approach and objectives",
                "Only the application's user interface",
                "Only the developer's responsibilities",
                "The database password"
            ],
            answer: "The overall testing approach and objectives"
        },
        {
            question: "13. What is Agile Testing?",
            options: [
                "Testing only after the entire project is complete",
                "Continuous testing throughout Agile development",
                "Testing without communication",
                "Testing only by customers"
            ],
            answer: "Continuous testing throughout Agile development"
        },
        {
            question: "14. What is a Sprint in Scrum?",
            options: [
                "A fixed-length development period",
                "A software testing tool",
                "A database management system",
                "A type of programming language"
            ],
            answer: "A fixed-length development period"
        },
        {
            question: "15. What is the purpose of the Daily Scrum?",
            options: [
                "To inspect progress and coordinate the day's work",
                "To complete all project documentation",
                "To replace software testing",
                "To release the application immediately"
            ],
            answer: "To inspect progress and coordinate the day's work"
        },
        {
            question: "16. Which testing checks whether different modules work together correctly?",
            options: [
                "Unit Testing",
                "Integration Testing",
                "Acceptance Testing",
                "Usability Testing"
            ],
            answer: "Integration Testing"
        },
        {
            question: "17. Which testing focuses on application speed and responsiveness?",
            options: [
                "Functional Testing",
                "Retesting",
                "Performance Testing",
                "Smoke Testing"
            ],
            answer: "Performance Testing"
        },
        {
            question: "18. What is the main purpose of a Test Scenario?",
            options: [
                "To describe a high-level functionality or situation to be tested",
                "To write the application's source code",
                "To create database connections",
                "To define employee salaries"
            ],
            answer: "To describe a high-level functionality or situation to be tested"
        },
        {
            question: "19. Which activity is commonly performed during Agile testing?",
            options: [
                "Continuous collaboration between developers and testers",
                "Testing only at the end of the project",
                "Avoiding customer feedback",
                "Skipping regression testing"
            ],
            answer: "Continuous collaboration between developers and testers"
        },
        {
            question: "20. What happens when a defect is fixed and the tester checks the affected functionality again?",
            options: [
                "Smoke Testing",
                "Retesting",
                "System Testing",
                "Acceptance Testing"
            ],
            answer: "Retesting"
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
                    level: "Intermediate",
                    quiz_name: "Software Testing Intermediate Quiz",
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

                <button onClick={() => navigate("/learning/software-testing/intermediate")}>
                    Back to Lessons
                </button>
            </nav>

            <div className="course-content">
                {!finished ? (
                    <div className="level-card">
                        <h1>Software Testing Intermediate Quiz 🧪</h1>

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

                        <button onClick={() => navigate("/learning/software-testing/intermediate")}>
                            Back to Lessons
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default SoftwareTestingIntermediateQuiz;
