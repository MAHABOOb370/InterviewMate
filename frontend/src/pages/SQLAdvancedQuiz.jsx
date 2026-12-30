
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function SQLAdvancedQuiz() {
    const navigate = useNavigate();

    const questions = [
        // Topic 1: Advanced SQL Functions
        {
            question: "Which SQL function converts a string into uppercase letters?",
            options: ["LOWER()", "UPPER()", "CONCAT()", "TRIM()"],
            answer: 1,
            explanation: "UPPER() converts all characters in a string to uppercase."
        },
        {
            question: "Which SQL expression is used to perform conditional logic?",
            options: ["CASE", "ORDER BY", "GROUP BY", "DISTINCT"],
            answer: 0,
            explanation: "CASE evaluates conditions and returns a value based on the first matching condition."
        },
        {
            question: "Which function extracts the year from a date in databases that support it?",
            options: ["MONTH()", "DAY()", "YEAR()", "DATECOUNT()"],
            answer: 2,
            explanation: "YEAR() returns the year portion of a date in databases such as MySQL and SQL Server."
        },
        {
            question: "What does COALESCE() return?",
            options: [
                "The last value in a table",
                "The first non-NULL expression",
                "The largest number",
                "The current date"
            ],
            answer: 1,
            explanation: "COALESCE() returns the first non-NULL expression from its arguments."
        },

        // Topic 2: Window Functions
        {
            question: "Which keyword is used to define a window for a window function?",
            options: ["GROUP BY", "HAVING", "OVER", "ORDER"],
            answer: 2,
            explanation: "The OVER clause defines the window of rows used by a window function."
        },
        {
            question: "Which function assigns a unique sequential number to each row?",
            options: ["RANK()", "ROW_NUMBER()", "COUNT()", "SUM()"],
            answer: 1,
            explanation: "ROW_NUMBER() assigns a unique sequential number to each row within a window."
        },
        {
            question: "What is the purpose of PARTITION BY in a window function?",
            options: [
                "To delete duplicate records",
                "To divide rows into groups for window calculations",
                "To create a new table",
                "To remove NULL values"
            ],
            answer: 1,
            explanation: "PARTITION BY divides rows into groups while keeping individual rows available in the result."
        },
        {
            question: "Which window function accesses a value from the following row?",
            options: ["LAG()", "LEAD()", "FIRST_VALUE()", "ROW_NUMBER()"],
            answer: 1,
            explanation: "LEAD() accesses a value from a subsequent row within the window."
        },

        // Topic 3: Common Table Expressions (CTE)
        {
            question: "Which keyword starts a Common Table Expression?",
            options: ["CREATE", "DEFINE", "WITH", "TEMP"],
            answer: 2,
            explanation: "WITH is used to define a Common Table Expression before the main query."
        },
        {
            question: "What is a CTE?",
            options: [
                "A temporary named result set used within a single statement",
                "A permanent database table",
                "A database user account",
                "An index on a table"
            ],
            answer: 0,
            explanation: "A CTE is a named result set that can be referenced within the statement where it is defined."
        },
        {
            question: "What is a recursive CTE commonly used for?",
            options: [
                "Deleting database records",
                "Handling hierarchical data such as employee-manager relationships",
                "Creating indexes",
                "Changing column data types"
            ],
            answer: 1,
            explanation: "Recursive CTEs can process hierarchical or tree-like data by repeatedly referencing their own result."
        },
        {
            question: "Which clause combines the initial result with the recursive result in a recursive CTE?",
            options: ["ORDER BY", "HAVING", "UNION ALL", "DISTINCT"],
            answer: 2,
            explanation: "UNION ALL commonly combines the anchor member and recursive member of a recursive CTE."
        },

        // Topic 4: Transactions and ACID Properties
        {
            question: "Which ACID property ensures that a transaction is completed entirely or not at all?",
            options: ["Consistency", "Isolation", "Durability", "Atomicity"],
            answer: 3,
            explanation: "Atomicity ensures that all operations in a transaction succeed together or are rolled back."
        },
        {
            question: "Which command makes transaction changes permanent?",
            options: ["ROLLBACK", "COMMIT", "SAVEPOINT", "SELECT"],
            answer: 1,
            explanation: "COMMIT permanently saves the changes made during a transaction."
        },
        {
            question: "Which command reverses uncommitted transaction changes?",
            options: ["INSERT", "UPDATE", "ROLLBACK", "COMMIT"],
            answer: 2,
            explanation: "ROLLBACK cancels uncommitted changes made during a transaction."
        },
        {
            question: "What is the purpose of SAVEPOINT?",
            options: [
                "To create a permanent table",
                "To mark a point for partial rollback",
                "To delete all records",
                "To commit a transaction automatically"
            ],
            answer: 1,
            explanation: "SAVEPOINT creates a named point inside a transaction that allows a partial rollback."
        },

        // Topic 5: Triggers
        {
            question: "What is a database trigger?",
            options: [
                "A query that runs only when manually executed",
                "A stored program that executes automatically in response to specified database events",
                "A database backup",
                "A type of index"
            ],
            answer: 1,
            explanation: "A trigger automatically executes when a configured event, such as INSERT, UPDATE or DELETE, occurs."
        },
        {
            question: "In MySQL triggers, what does NEW refer to?",
            options: [
                "The old row values",
                "The new row values being inserted or updated",
                "The database name",
                "The previous transaction"
            ],
            answer: 1,
            explanation: "NEW refers to the new row values in applicable INSERT and UPDATE triggers."
        },
        {
            question: "Which trigger timing executes before an INSERT operation?",
            options: ["AFTER INSERT", "BEFORE INSERT", "AFTER DELETE", "BEFORE SELECT"],
            answer: 1,
            explanation: "BEFORE INSERT triggers execute before a new row is inserted."
        },

        // Topic 6: Database Normalization
        {
            question: "What is the main purpose of database normalization?",
            options: [
                "To increase duplicate data",
                "To reduce redundancy and improve data integrity",
                "To remove all relationships",
                "To make every table contain one column"
            ],
            answer: 1,
            explanation: "Normalization organizes data to reduce unnecessary duplication and prevent data anomalies."
        },
        {
            question: "Which normal form requires each column to contain atomic values?",
            options: ["1NF", "2NF", "3NF", "BCNF"],
            answer: 0,
            explanation: "First Normal Form (1NF) requires each column to contain atomic values and each row to be identifiable."
        },
        {
            question: "Which normal form removes transitive dependencies of non-key attributes?",
            options: ["1NF", "2NF", "3NF", "None of these"],
            answer: 2,
            explanation: "Third Normal Form (3NF) removes transitive dependencies of non-key attributes on candidate keys."
        },

        // Topic 7: Query Optimization and EXPLAIN
        {
            question: "Which SQL command helps inspect how a database plans to execute a query?",
            options: ["DESCRIBE DATABASE", "EXPLAIN", "SHOW USERS", "CREATE INDEX"],
            answer: 1,
            explanation: "EXPLAIN displays the execution plan chosen by the database for a query."
        },
        {
            question: "Why should SELECT * often be avoided in performance-sensitive queries?",
            options: [
                "It always causes a syntax error",
                "It may retrieve unnecessary columns",
                "It deletes unused columns",
                "It automatically creates indexes"
            ],
            answer: 1,
            explanation: "Selecting only required columns can reduce unnecessary data retrieval and network transfer."
        },
        {
            question: "Which approach is useful when optimizing a slow SQL query?",
            options: [
                "Add indexes without checking anything",
                "Remove all WHERE conditions",
                "Inspect the execution plan and identify expensive operations",
                "Always replace JOIN with CROSS JOIN"
            ],
            answer: 2,
            explanation: "Inspecting execution plans helps identify expensive scans, joins and other operations before choosing optimizations."
        },

        // Topic 8: Advanced Grouping and Reporting
        {
            question: "Which SQL extension generates subtotal and grand total rows?",
            options: ["LIMIT", "ROLLUP", "DISTINCT", "OFFSET"],
            answer: 1,
            explanation: "ROLLUP generates hierarchical subtotals and a grand total for grouped data."
        },
        {
            question: "Which expression is commonly used for conditional aggregation?",
            options: [
                "CASE WHEN inside an aggregate function",
                "ORDER BY inside CREATE TABLE",
                "DROP inside SELECT",
                "LIMIT inside WHERE"
            ],
            answer: 0,
            explanation: "CASE WHEN inside functions such as SUM() allows calculations based on specified conditions."
        },
        {
            question: "What does GROUPING() help identify when using ROLLUP?",
            options: [
                "Duplicate database names",
                "Whether a grouped column represents a subtotal or grand total",
                "The number of indexes",
                "The current transaction"
            ],
            answer: 1,
            explanation: "GROUPING() identifies whether a column value represents a super-aggregate row generated by ROLLUP or another grouping operation."
        },
        {
            question: "Which clause is used to group rows and calculate aggregate values?",
            options: ["ORDER BY", "WHERE", "GROUP BY", "LIMIT"],
            answer: 2,
            explanation: "GROUP BY groups rows with matching values so aggregate functions can calculate results for each group."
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
                    level: "Advanced",
                    quiz_name: "SQL Advanced Quiz",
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
                "Error saving SQL Advanced quiz result:",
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
                        navigate("/learning/sql/advanced")
                    }
                >
                    Back to Lessons
                </button>
            </nav>

            <div className="course-content">

                {!finished ? (

                    <div className="level-card">

                        <h1>SQL Advanced Practice Quiz 📝</h1>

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

                        <h1>SQL Advanced Quiz Completed! 🎉</h1>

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
                                navigate("/learning/sql/advanced")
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

export default SQLAdvancedQuiz;
