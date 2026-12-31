import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function JavaBeginnerQuiz() {
    const navigate = useNavigate();

    const questions = [
        {
            question: "1. Who developed Java?",
            options: [
                "James Gosling",
                "Guido van Rossum",
                "Dennis Ritchie",
                "Brendan Eich"
            ],
            answer: "James Gosling"
        },
        {
            question: "2. Which keyword is used to create a class in Java?",
            options: ["function", "class", "define", "struct"],
            answer: "class"
        },
        {
            question: "3. Which method is the starting point of a Java program?",
            options: [
                "start()",
                "run()",
                "main()",
                "execute()"
            ],
            answer: "main()"
        },
        {
            question: "4. Which data type is used to store whole numbers?",
            options: ["float", "double", "int", "char"],
            answer: "int"
        },
        {
            question: "5. Which symbol is used to end a statement in Java?",
            options: [".", ":", ";", ","],
            answer: ";"
        },
        {
            question: "6. Which keyword is used to create an object?",
            options: ["new", "create", "object", "class"],
            answer: "new"
        },
        {
            question: "7. Which loop executes at least once?",
            options: ["for", "while", "do-while", "foreach"],
            answer: "do-while"
        },
        {
            question: "8. Which operator is used for comparison?",
            options: ["=", "==", "+", "&&"],
            answer: "=="
        },
        {
            question: "9. Which keyword is used to inherit a class in Java?",
            options: ["implements", "extends", "inherits", "super"],
            answer: "extends"
        },
        {
            question: "10. Which data type stores true or false values?",
            options: ["int", "String", "boolean", "char"],
            answer: "boolean"
        }
    ];

    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState("");
    const [answers, setAnswers] = useState([]);
    const [submitted, setSubmitted] = useState(false);
    const [finished, setFinished] = useState(false);
    const [saveStatus, setSaveStatus] = useState("");

    const question = questions[currentQuestion];

    // Save quiz result in the database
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
                    subject: "Java",
                    level: "Beginner",
                    quiz_name: "Java Beginner Quiz",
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
                "Error saving Java quiz result:",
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

    const percentage = Math.round(
        (score / questions.length) * 100
    );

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
                        navigate("/learning/java/beginner")
                    }
                >
                    Back to Lessons
                </button>
            </nav>

            <div className="course-content">

                {!finished ? (

                    <div className="level-card">

                        <h1>Java Beginner Quiz 📝</h1>

                        <p>
                            Question {currentQuestion + 1} of {questions.length}
                        </p>

                        <div className="quiz-progress">
                            <div
                                className="quiz-progress-fill"
                                style={{
                                    width: `${
                                        ((currentQuestion + 1) /
                                            questions.length) *
                                        100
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
                                        checked={
                                            selectedAnswer === option
                                        }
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

                        ) : (

                            <button onClick={handleNext}>
                                Next Question
                            </button>

                        )}

                    </div>

                ) : (

                    <div className="level-card quiz-result">

                        <h1>Quiz Completed! 🎉</h1>

                        <h2>
                            Your Score: {score} / {questions.length}
                        </h2>

                        <h3>
                            Percentage: {percentage}%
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
                                navigate("/learning/java/beginner")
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

export default JavaBeginnerQuiz;