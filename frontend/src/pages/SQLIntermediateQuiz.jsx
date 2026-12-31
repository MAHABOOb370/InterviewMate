
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function SQLIntermediateQuiz() {
    const navigate = useNavigate();

    const questions = [
        // Topic 1: SQL Joins
        {
            question: "Which JOIN returns only matching records from both tables?",
            options: ["LEFT JOIN", "INNER JOIN", "RIGHT JOIN", "FULL JOIN"],
            answer: 1,
            explanation: "INNER JOIN returns records that have matching values in both tables."
        },
        {
            question: "Which JOIN returns all records from the left table and matching records from the right table?",
            options: ["INNER JOIN", "CROSS JOIN", "LEFT JOIN", "RIGHT JOIN"],
            answer: 2,
            explanation: "LEFT JOIN returns all rows from the left table. Unmatched right-side columns contain NULL."
        },
        {
            question: "Which JOIN returns every possible combination of rows from two tables?",
            options: ["CROSS JOIN", "INNER JOIN", "LEFT JOIN", "SELF JOIN"],
            answer: 0,
            explanation: "CROSS JOIN produces a Cartesian product of the two tables."
        },

        // Topic 2: Subqueries
        {
            question: "What is a subquery?",
            options: [
                "A query inside another query",
                "A database table",
                "A column constraint",
                "A type of JOIN"
            ],
            answer: 0,
            explanation: "A subquery is a query nested inside another SQL query."
        },
        {
            question: "Which operator checks whether a value matches any value returned by a subquery?",
            options: ["BETWEEN", "LIKE", "IN", "ORDER BY"],
            answer: 2,
            explanation: "IN checks whether a value matches any value in a list or subquery result."
        },
        {
            question: "Which operator checks whether a subquery returns at least one row?",
            options: ["EXISTS", "DISTINCT", "UNION", "COUNT"],
            answer: 0,
            explanation: "EXISTS returns TRUE when its subquery returns one or more rows."
        },

        // Topic 3: Constraints
        {
            question: "Which constraint prevents NULL values in a column?",
            options: ["UNIQUE", "NOT NULL", "DEFAULT", "CHECK"],
            answer: 1,
            explanation: "NOT NULL ensures that a column cannot store NULL values."
        },
        {
            question: "Which constraint ensures that all values in a column are unique?",
            options: ["CHECK", "DEFAULT", "UNIQUE", "FOREIGN KEY"],
            answer: 2,
            explanation: "UNIQUE prevents duplicate values in a column or combination of columns."
        },
        {
            question: "Which constraint maintains referential integrity between tables?",
            options: ["PRIMARY KEY", "NOT NULL", "CHECK", "FOREIGN KEY"],
            answer: 3,
            explanation: "A FOREIGN KEY links tables and ensures referenced values follow the defined relationship."
        },

        // Topic 4: Views
        {
            question: "What is a view in SQL?",
            options: [
                "A virtual table based on a query",
                "A physical database backup",
                "A database user",
                "A programming language"
            ],
            answer: 0,
            explanation: "A view is a virtual table created from the result of a SQL query."
        },
        {
            question: "Which command creates a view?",
            options: ["MAKE VIEW", "CREATE VIEW", "ADD VIEW", "INSERT VIEW"],
            answer: 1,
            explanation: "CREATE VIEW defines a new view using a SELECT statement."
        },
        {
            question: "Which command removes an existing view?",
            options: ["DELETE VIEW", "REMOVE VIEW", "DROP VIEW", "CLEAR VIEW"],
            answer: 2,
            explanation: "DROP VIEW removes a view definition from the database."
        },

        // Topic 5: Indexes
        {
            question: "What is the main purpose of an index?",
            options: [
                "To delete duplicate records",
                "To improve data retrieval speed",
                "To create a new database",
                "To replace primary keys"
            ],
            answer: 1,
            explanation: "Indexes help the database find records faster, especially in frequently searched columns."
        },
        {
            question: "Which command creates an index?",
            options: [
                "CREATE INDEX",
                "ADD INDEX TABLE",
                "MAKE INDEX",
                "INSERT INDEX"
            ],
            answer: 0,
            explanation: "CREATE INDEX creates an index on one or more table columns."
        },
        {
            question: "What is a possible disadvantage of having too many indexes?",
            options: [
                "SELECT always stops working",
                "Tables cannot store data",
                "INSERT, UPDATE and DELETE may become slower",
                "Primary keys are removed"
            ],
            answer: 2,
            explanation: "Indexes require storage and must be maintained when table data changes."
        },

        // Topic 6: Transactions
        {
            question: "What does ACID stand for in database transactions?",
            options: [
                "Atomicity, Consistency, Isolation, Durability",
                "Accuracy, Control, Integrity, Data",
                "Atomicity, Connection, Index, Database",
                "Access, Consistency, Input, Delivery"
            ],
            answer: 0,
            explanation: "ACID represents Atomicity, Consistency, Isolation and Durability."
        },
        {
            question: "Which command permanently saves a transaction?",
            options: ["ROLLBACK", "COMMIT", "SAVEPOINT", "DELETE"],
            answer: 1,
            explanation: "COMMIT permanently saves the changes made by a transaction."
        },
        {
            question: "Which command cancels uncommitted transaction changes?",
            options: ["UPDATE", "COMMIT", "ROLLBACK", "INSERT"],
            answer: 2,
            explanation: "ROLLBACK reverses uncommitted changes in a transaction."
        },

        // Topic 7: UNION and Set Operations
        {
            question: "Which operator combines results and removes duplicate rows?",
            options: ["UNION", "UNION ALL", "JOIN", "INTERSECT"],
            answer: 0,
            explanation: "UNION combines result sets and removes duplicate rows."
        },
        {
            question: "Which operator combines results while keeping duplicate rows?",
            options: ["UNION", "UNION ALL", "INTERSECT", "EXCEPT"],
            answer: 1,
            explanation: "UNION ALL combines result sets without removing duplicates."
        },
        {
            question: "What is required when using UNION between two SELECT statements?",
            options: [
                "Both tables must have the same name",
                "Both queries must use JOIN",
                "Both queries must return the same number of columns with compatible data types",
                "Both queries must have a primary key"
            ],
            answer: 2,
            explanation: "UNION requires the SELECT statements to return the same number of columns with compatible data types."
        },

        // Additional Intermediate SQL Questions
        {
            question: "Which clause is used to filter groups after GROUP BY?",
            options: ["WHERE", "HAVING", "ORDER BY", "DISTINCT"],
            answer: 1,
            explanation: "HAVING filters grouped results, often using aggregate functions."
        },
        {
            question: "What does the COALESCE() function do?",
            options: [
                "Sorts records",
                "Counts rows",
                "Returns the first non-NULL expression",
                "Deletes NULL values"
            ],
            answer: 2,
            explanation: "COALESCE() returns the first non-NULL value from the supplied expressions."
        },
        {
            question: "Which function returns the current date in many SQL databases?",
            options: ["CURRENT_DATE", "GET_TABLE", "DATE_COUNT", "NOW_ROW"],
            answer: 0,
            explanation: "CURRENT_DATE returns the current date. Exact support and syntax can vary by database."
        },
        {
            question: "What is a correlated subquery?",
            options: [
                "A query that never uses another query",
                "A subquery that references columns from the outer query",
                "A query that creates an index",
                "A query that deletes records"
            ],
            answer: 1,
            explanation: "A correlated subquery references the outer query and is evaluated in relation to its rows."
        },
        {
            question: "Which command can be used to change the definition of an existing view?",
            options: ["ALTER DATABASE", "UPDATE VIEW", "CREATE OR REPLACE VIEW", "INSERT VIEW"],
            answer: 2,
            explanation: "CREATE OR REPLACE VIEW can redefine an existing view in databases that support this syntax."
        },
        {
            question: "What is the purpose of SAVEPOINT in a transaction?",
            options: [
                "To create a table",
                "To permanently commit all changes",
                "To delete a transaction",
                "To mark a point for partial rollback"
            ],
            answer: 3,
            explanation: "SAVEPOINT creates a named point inside a transaction to which you can roll back."
        },
        {
            question: "Which SQL operator returns rows common to both query results in databases that support it?",
            options: ["UNION", "INTERSECT", "UNION ALL", "CROSS JOIN"],
            answer: 1,
            explanation: "INTERSECT returns rows that appear in both result sets."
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
                    level: "Intermediate",
                    quiz_name: "SQL Intermediate Quiz",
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
                "Error saving SQL Intermediate quiz result:",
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
                        navigate("/learning/sql/intermediate")
                    }
                >
                    Back to Lessons
                </button>
            </nav>

            <div className="course-content">

                {!finished ? (

                    <div className="level-card">

                        <h1>SQL Intermediate Practice Quiz 📝</h1>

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

                        <h1>SQL Intermediate Quiz Completed! 🎉</h1>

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
                                navigate("/learning/sql/intermediate")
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

export default SQLIntermediateQuiz;
