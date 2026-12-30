
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function SQLBeginnerQuiz() {
    const navigate = useNavigate();

    const questions = [
        // Topic 1: Introduction to Databases
        {
            question: "What does SQL stand for?",
            options: [
                "Simple Query Language",
                "Structured Query Language",
                "Standard Question Language",
                "System Query Logic"
            ],
            answer: 1,
            explanation: "SQL stands for Structured Query Language."
        },
        {
            question: "What does a row represent in a table?",
            options: ["A database", "A column", "A record", "A query"],
            answer: 2,
            explanation: "A row represents one complete record."
        },
        {
            question: "Which language is commonly used with relational databases?",
            options: ["HTML", "CSS", "SQL", "XML"],
            answer: 2,
            explanation: "SQL is used to communicate with relational databases."
        },

        // Topic 2: DBMS and RDBMS
        {
            question: "What is the full form of DBMS?",
            options: [
                "Database Management System",
                "Data Backup Management System",
                "Database Main System",
                "Data Management Software"
            ],
            answer: 0,
            explanation: "DBMS stands for Database Management System."
        },
        {
            question: "Which key uniquely identifies each record?",
            options: [
                "Foreign Key",
                "Primary Key",
                "Duplicate Key",
                "Alternate Row"
            ],
            answer: 1,
            explanation: "A primary key uniquely identifies each record."
        },
        {
            question: "What is the purpose of a foreign key?",
            options: [
                "Delete a database",
                "Sort records",
                "Connect related tables",
                "Create duplicate records"
            ],
            answer: 2,
            explanation: "A foreign key connects related tables."
        },

        // Topic 3: SQL Data Types
        {
            question: "Which data type is commonly used for whole numbers?",
            options: ["VARCHAR", "DATE", "INT", "TEXT"],
            answer: 2,
            explanation: "INT stores whole numbers."
        },
        {
            question: "Which data type is suitable for exact monetary values?",
            options: ["DECIMAL", "BOOLEAN", "CHAR", "DATE"],
            answer: 0,
            explanation: "DECIMAL stores exact decimal values."
        },
        {
            question: "Which data type stores variable-length text?",
            options: ["INT", "VARCHAR", "DATE", "BOOLEAN"],
            answer: 1,
            explanation: "VARCHAR stores variable-length text."
        },

        // Topic 4: CREATE, ALTER and DROP
        {
            question: "Which command creates a new table?",
            options: ["INSERT", "CREATE", "UPDATE", "SELECT"],
            answer: 1,
            explanation: "CREATE is used to create database objects."
        },
        {
            question: "Which command modifies an existing table structure?",
            options: ["ALTER", "DROP", "DELETE", "SELECT"],
            answer: 0,
            explanation: "ALTER modifies an existing table structure."
        },
        {
            question: "Which command removes a table?",
            options: ["UPDATE", "INSERT", "DROP", "WHERE"],
            answer: 2,
            explanation: "DROP removes a table and its data."
        },

        // Topic 5: INSERT, UPDATE and DELETE
        {
            question: "Which command adds new records?",
            options: ["UPDATE", "DELETE", "INSERT", "DROP"],
            answer: 2,
            explanation: "INSERT adds new records to a table."
        },
        {
            question: "Which command modifies existing records?",
            options: ["UPDATE", "CREATE", "SELECT", "DROP"],
            answer: 0,
            explanation: "UPDATE modifies existing records."
        },
        {
            question: "What happens when DELETE is used without WHERE?",
            options: [
                "Only the first row is deleted",
                "All rows can be deleted",
                "The table is renamed",
                "Nothing happens"
            ],
            answer: 1,
            explanation: "DELETE without WHERE removes all records from the table."
        },

        // Topic 6: SELECT, WHERE and DISTINCT
        {
            question: "Which command retrieves data?",
            options: ["INSERT", "SELECT", "DROP", "ALTER"],
            answer: 1,
            explanation: "SELECT retrieves data from tables."
        },
        {
            question: "Which clause filters individual records?",
            options: ["ORDER BY", "GROUP BY", "WHERE", "CREATE"],
            answer: 2,
            explanation: "WHERE filters records based on conditions."
        },
        {
            question: "What is the purpose of DISTINCT?",
            options: [
                "Delete records",
                "Create tables",
                "Remove duplicate results",
                "Update records"
            ],
            answer: 2,
            explanation: "DISTINCT returns unique values."
        },

        // Topic 7: SQL Operators and ORDER BY
        {
            question: "Which keyword sorts query results?",
            options: ["WHERE", "ORDER BY", "INSERT", "UPDATE"],
            answer: 1,
            explanation: "ORDER BY sorts query results."
        },
        {
            question: "Which keyword sorts values from highest to lowest?",
            options: ["ASC", "DESC", "DISTINCT", "GROUP"],
            answer: 1,
            explanation: "DESC sorts values in descending order."
        },
        {
            question: "Which operator checks whether a value is within a range?",
            options: ["LIKE", "IN", "BETWEEN", "NOT"],
            answer: 2,
            explanation: "BETWEEN checks whether a value falls within a range."
        },

        // Topic 8: Aggregate Functions
        {
            question: "Which function counts records?",
            options: ["SUM()", "COUNT()", "AVG()", "MAX()"],
            answer: 1,
            explanation: "COUNT() counts records or non-NULL values."
        },
        {
            question: "Which function calculates an average?",
            options: ["MIN()", "SUM()", "AVG()", "COUNT()"],
            answer: 2,
            explanation: "AVG() calculates the average of numeric values."
        },
        {
            question: "Which function returns the highest value?",
            options: ["MIN()", "MAX()", "COUNT()", "AVG()"],
            answer: 1,
            explanation: "MAX() returns the highest value."
        },

        // Topic 9: GROUP BY and HAVING
        {
            question: "Which clause groups records?",
            options: ["WHERE", "ORDER BY", "GROUP BY", "INSERT"],
            answer: 2,
            explanation: "GROUP BY groups records with matching values."
        },
        {
            question: "Which clause filters grouped results?",
            options: ["HAVING", "CREATE", "UPDATE", "DISTINCT"],
            answer: 0,
            explanation: "HAVING filters groups after grouping."
        },
        {
            question: "Which clause filters individual rows before grouping?",
            options: ["HAVING", "WHERE", "GROUP BY", "ORDER BY"],
            answer: 1,
            explanation: "WHERE filters individual rows before grouping."
        }
    ];

    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState("");
    const [answers, setAnswers] = useState([]);
    const [submitted, setSubmitted] = useState(false);
    const [finished, setFinished] = useState(false);
    const [saveStatus, setSaveStatus] = useState("");

    const question = questions[currentQuestion];

    const score = answers.filter(item => item.correct).length;

    const percentage = Math.round(
        (score / questions.length) * 100
    );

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
                    subject: "SQL",
                    level: "Beginner",
                    quiz_name: "SQL Beginner Quiz",
                    score: finalScore,
                    total_questions: questions.length,
                    percentage: Math.round(
                        (finalScore / questions.length) * 100
                    )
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
                "Error saving SQL quiz result:",
                error.response?.data || error.message
            );

            setSaveStatus("error");
        }
    };

    const handleSubmit = () => {
        if (selectedAnswer === "") {
            alert("Please select an answer!");
            return;
        }

        const updatedAnswers = [
            ...answers,
            {
                selected: Number(selectedAnswer),
                correct: Number(selectedAnswer) === question.answer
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
                        navigate("/learning/sql/beginner")
                    }
                >
                    Back to Lessons
                </button>
            </nav>

            <div className="course-content">

                {!finished ? (

                    <div className="level-card">

                        <h1>SQL Beginner Practice Quiz 📝</h1>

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
                            />
                        </div>

                        <h2>{question.question}</h2>

                        <div className="quiz-options">

                            {question.options.map((option, index) => (

                                <label
                                    key={index}
                                    className={`quiz-option ${
                                        submitted &&
                                        index === question.answer
                                            ? "correct"
                                            : submitted &&
                                              index === Number(selectedAnswer)
                                            ? "incorrect"
                                            : Number(selectedAnswer) === index &&
                                              selectedAnswer !== ""
                                            ? "selected"
                                            : ""
                                    }`}
                                >

                                    <input
                                        type="radio"
                                        name="answer"
                                        value={index}
                                        checked={
                                            selectedAnswer === String(index)
                                        }
                                        disabled={submitted}
                                        onChange={() =>
                                            setSelectedAnswer(String(index))
                                        }
                                    />

                                    {String.fromCharCode(65 + index)}. {option}

                                </label>

                            ))}

                        </div>

                        {submitted && (

                            <div className={
                                Number(selectedAnswer) === question.answer
                                    ? "correct-text"
                                    : "incorrect-text"
                            }>

                                <p>
                                    {Number(selectedAnswer) === question.answer
                                        ? "Correct answer! 🎉"
                                        : "Incorrect answer!"}
                                </p>

                                <p>
                                    Correct answer:{" "}
                                    {question.options[question.answer]}
                                </p>

                                <p>{question.explanation}</p>

                            </div>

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

                        <h1>SQL Quiz Completed! 🎉</h1>

                        <h2>
                            Your Score: {score} / {questions.length}
                        </h2>

                        <h3>Percentage: {percentage}%</h3>

                        <p>
                            {percentage >= 70
                                ? "Excellent work! You passed the quiz. 🌟"
                                : percentage >= 50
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
                                navigate("/learning/sql/beginner")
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

export default SQLBeginnerQuiz;
