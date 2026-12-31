
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function SoftwareTestingAdvancedQuiz() {
    const navigate = useNavigate();

    const questions = [
        {
            question: "1. What is Equivalence Partitioning in software testing?",
            options: [
                "Dividing input data into groups expected to behave similarly",
                "Testing every possible input value",
                "Testing only invalid inputs",
                "Checking application performance"
            ],
            answer: "Dividing input data into groups expected to behave similarly"
        },
        {
            question: "2. What is Boundary Value Analysis?",
            options: [
                "Testing only random input values",
                "Testing values at and around the boundaries of input ranges",
                "Testing database connections",
                "Testing application security"
            ],
            answer: "Testing values at and around the boundaries of input ranges"
        },
        {
            question: "3. A form accepts ages from 18 to 60. Which set is most useful for Boundary Value Analysis?",
            options: [
                "20, 30, 40, 50",
                "17, 18, 19, 59, 60, 61",
                "25, 35, 45, 55",
                "10, 20, 30, 40"
            ],
            answer: "17, 18, 19, 59, 60, 61"
        },
        {
            question: "4. What is Decision Table Testing mainly used for?",
            options: [
                "Testing different combinations of conditions and their actions",
                "Testing application loading speed",
                "Checking only user interface colors",
                "Measuring database storage"
            ],
            answer: "Testing different combinations of conditions and their actions"
        },
        {
            question: "5. What is State Transition Testing?",
            options: [
                "Testing changes between application states based on events",
                "Testing only source code formatting",
                "Testing server hardware",
                "Testing only static web pages"
            ],
            answer: "Testing changes between application states based on events"
        },
        {
            question: "6. What is Exploratory Testing?",
            options: [
                "Testing only with predefined scripts",
                "Simultaneously learning, designing and executing tests",
                "Testing without observing application behavior",
                "Testing only database backups"
            ],
            answer: "Simultaneously learning, designing and executing tests"
        },
        {
            question: "7. What is the main purpose of API Testing?",
            options: [
                "To verify API requests, responses and business logic",
                "To check only website colors",
                "To test computer hardware",
                "To design application logos"
            ],
            answer: "To verify API requests, responses and business logic"
        },
        {
            question: "8. Which HTTP status code usually indicates that a request was successful and a resource was created?",
            options: [
                "200 OK",
                "201 Created",
                "400 Bad Request",
                "500 Internal Server Error"
            ],
            answer: "201 Created"
        },
        {
            question: "9. What should an API tester verify when testing a login endpoint?",
            options: [
                "Only the response message",
                "Authentication behavior, response status and returned data",
                "Only the page background",
                "Only the server operating system"
            ],
            answer: "Authentication behavior, response status and returned data"
        },
        {
            question: "10. What is the main purpose of an Automation Testing Framework?",
            options: [
                "To organize reusable test scripts and testing components",
                "To replace all software requirements",
                "To eliminate the need for test cases",
                "To manage employee attendance"
            ],
            answer: "To organize reusable test scripts and testing components"
        },
        {
            question: "11. What is Data-Driven Testing?",
            options: [
                "Executing the same test logic with multiple sets of test data",
                "Testing without any input data",
                "Testing only database design",
                "Running tests manually without recording results"
            ],
            answer: "Executing the same test logic with multiple sets of test data"
        },
        {
            question: "12. What is the main benefit of Continuous Testing in a CI/CD pipeline?",
            options: [
                "Finding defects earlier through automated test execution",
                "Removing the need for software development",
                "Stopping all code changes",
                "Testing only after the final release"
            ],
            answer: "Finding defects earlier through automated test execution"
        },
        {
            question: "13. What is Risk-Based Testing?",
            options: [
                "Prioritizing testing based on the likelihood and impact of failures",
                "Testing every feature with equal priority",
                "Testing only features with no business impact",
                "Avoiding testing of critical features"
            ],
            answer: "Prioritizing testing based on the likelihood and impact of failures"
        },
        {
            question: "14. What is the difference between Severity and Priority?",
            options: [
                "Severity describes defect impact; priority describes how urgently it should be fixed",
                "Severity and priority always mean the same thing",
                "Severity describes the developer's experience",
                "Priority measures application response time"
            ],
            answer: "Severity describes defect impact; priority describes how urgently it should be fixed"
        },
        {
            question: "15. What is Load Testing?",
            options: [
                "Evaluating application behavior under expected user workloads",
                "Testing application source code formatting",
                "Checking only login validation",
                "Testing application installation"
            ],
            answer: "Evaluating application behavior under expected user workloads"
        },
        {
            question: "16. What is Stress Testing?",
            options: [
                "Testing application behavior beyond normal operating capacity",
                "Testing only expected daily workloads",
                "Checking user interface alignment",
                "Testing only database records"
            ],
            answer: "Testing application behavior beyond normal operating capacity"
        },
        {
            question: "17. What is Security Testing mainly intended to identify?",
            options: [
                "Security vulnerabilities and unauthorized access risks",
                "Only spelling mistakes",
                "Slow page animations",
                "Incorrect font sizes"
            ],
            answer: "Security vulnerabilities and unauthorized access risks"
        },
        {
            question: "18. What does Code Coverage measure?",
            options: [
                "The proportion of code executed by tests",
                "The number of developers in a team",
                "The size of the database",
                "The total number of application screens"
            ],
            answer: "The proportion of code executed by tests"
        },
        {
            question: "19. What is Defect Leakage?",
            options: [
                "Defects that escape testing and are discovered in a later stage or production",
                "Defects that are successfully fixed",
                "Test cases that are executed twice",
                "Requirements that are documented"
            ],
            answer: "Defects that escape testing and are discovered in a later stage or production"
        },
        {
            question: "20. What is the main purpose of a Test Summary Report?",
            options: [
                "To communicate testing activities, results, defects and overall quality status",
                "To write application source code",
                "To create database tables",
                "To replace the project requirements"
            ],
            answer: "To communicate testing activities, results, defects and overall quality status"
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
                    level: "Advanced",
                    quiz_name: "Software Testing Advanced Quiz",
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

                <button onClick={() => navigate("/learning/software-testing/advanced")}>
                    Back to Lessons
                </button>
            </nav>

            <div className="course-content">
                {!finished ? (
                    <div className="level-card">
                        <h1>Software Testing Advanced Quiz 🧪</h1>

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

                        <button onClick={() => navigate("/learning/software-testing/advanced")}>
                            Back to Lessons
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default SoftwareTestingAdvancedQuiz;
