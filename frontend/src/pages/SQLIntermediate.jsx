import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

// Keep the complete topics array from your existing SQLIntermediate.jsx
// unchanged here. It contains all 7 lessons and their explanations,
// examples, practice queries, and knowledge-check questions.

const topics = [
    {
        title: "SQL Joins",
        description: "Combine related data from two or more tables using different JOIN operations.",
        explanation: [
            { heading: "1. Why do we use JOIN?", content: "Relational databases store related information in separate tables. JOIN combines matching rows so an application can display related information together." },
            { heading: "2. INNER JOIN", content: "INNER JOIN returns only rows that have matching values in both tables." },
            { heading: "3. LEFT JOIN", content: "LEFT JOIN returns every row from the left table and matching rows from the right table. If no match exists, right-table columns contain NULL." },
            { heading: "4. RIGHT JOIN and aliases", content: "RIGHT JOIN keeps all rows from the right table. Table aliases such as s and c make queries shorter and easier to read." }
        ],
        syntax: `SELECT columns
FROM table1
INNER JOIN table2
    ON table1.id = table2.table1_id;

SELECT columns
FROM table1
LEFT JOIN table2
    ON table1.id = table2.table1_id;`,
        example: `SELECT s.name, c.course_name
FROM Students AS s
INNER JOIN Courses AS c
    ON s.student_id = c.student_id;`,
        output: `name  | course_name
Ravi  | Python
Priya | Java`,
        realWorld: "A college portal joins Students and Courses tables to show the courses selected by each student.",
        keyPoints: [
            "INNER JOIN returns matching rows.",
            "LEFT JOIN keeps all rows from the left table.",
            "RIGHT JOIN keeps all rows from the right table.",
            "ON defines the matching condition.",
            "Aliases make queries easier to read."
        ],
        practice: [
            {
                question: "Display each employee with their department name.",
                code: `SELECT e.employee_name, d.department_name
FROM Employees e
INNER JOIN Departments d
    ON e.department_id = d.department_id;`,
                output: "Displays employee names with their matching department names."
            },
            {
                question: "Display all students, including students who have not selected a course.",
                code: `SELECT s.name, c.course_name
FROM Students s
LEFT JOIN Courses c
    ON s.student_id = c.student_id;`,
                output: "Students without a matching course are still displayed; course_name is NULL."
            }
        ],
        questions: [
            {
                question: "Which JOIN returns only matching rows from both tables?",
                options: ["LEFT JOIN", "INNER JOIN", "CROSS JOIN", "FULL OUTER JOIN"],
                answer: 1,
                explanation: "INNER JOIN returns rows where the join condition matches in both tables."
            },
            {
                question: "Which JOIN keeps every row from the left table?",
                options: ["LEFT JOIN", "INNER JOIN", "CROSS JOIN", "SELF JOIN"],
                answer: 0,
                explanation: "LEFT JOIN preserves every row from the left table."
            },
            {
                question: "Which keyword specifies the matching condition?",
                options: ["GROUP BY", "ORDER BY", "ON", "HAVING"],
                answer: 2,
                explanation: "ON specifies how rows from the joined tables are related."
            }
        ]
    },
    {
        title: "Subqueries",
        description: "Use a query inside another query to solve multi-step data retrieval problems.",
        explanation: [
            { heading: "1. What is a Subquery?", content: "A subquery is a SELECT statement written inside another SQL statement. The inner query provides a result used by the outer query." },
            { heading: "2. Subquery with WHERE", content: "A subquery in WHERE can compare a value with the result of another query, such as finding employees whose salary is above the company average." },
            { heading: "3. IN and EXISTS", content: "IN checks whether a value belongs to a returned list. EXISTS checks whether the subquery returns at least one row." },
            { heading: "4. Single-row and multiple-row subqueries", content: "A single-row subquery returns one value. A multiple-row subquery may return several values and is commonly used with IN, ANY, or ALL." }
        ],
        syntax: `SELECT column_name
FROM table_name
WHERE column_name > (
    SELECT AVG(column_name)
    FROM table_name
);`,
        example: `SELECT employee_name, salary
FROM Employees
WHERE salary > (
    SELECT AVG(salary)
    FROM Employees
);`,
        output: `employee_name | salary
Anita         | 60000
Kiran         | 75000`,
        realWorld: "An HR system can find employees earning more than the overall average salary without calculating the average separately.",
        keyPoints: [
            "A subquery is nested inside another query.",
            "The inner query is evaluated to provide data to the outer query.",
            "IN is useful for a list of values.",
            "EXISTS checks whether matching rows exist.",
            "Use parentheses around a subquery."
        ],
        practice: [
            {
                question: "Find products priced above the average product price.",
                code: `SELECT product_name, price
FROM Products
WHERE price > (
    SELECT AVG(price)
    FROM Products
);`,
                output: "Returns products whose price is greater than the average price."
            },
            {
                question: "Find students who have at least one course record.",
                code: `SELECT s.student_id, s.name
FROM Students s
WHERE EXISTS (
    SELECT 1
    FROM Courses c
    WHERE c.student_id = s.student_id
);`,
                output: "Returns students for whom a related course row exists."
            }
        ],
        questions: [
            {
                question: "What is a subquery?",
                options: ["A query inside another query", "A database name", "A table constraint", "A sorting operation"],
                answer: 0,
                explanation: "A subquery is a query nested inside another SQL statement."
            },
            {
                question: "Which operator checks whether a value matches any value in a list?",
                options: ["LIKE", "IN", "BETWEEN", "IS NULL"],
                answer: 1,
                explanation: "IN checks whether an expression matches one of the values returned or listed."
            },
            {
                question: "What does EXISTS test?",
                options: ["Whether a column is numeric", "Whether a table is empty in all cases", "Whether the subquery returns at least one row", "Whether values are sorted"],
                answer: 2,
                explanation: "EXISTS is true when its subquery returns one or more rows."
            }
        ]
    },
    {
        title: "Constraints",
        description: "Apply rules to columns and tables to maintain accurate and reliable data.",
        explanation: [
            { heading: "1. What are Constraints?", content: "Constraints are rules applied to table columns. They help prevent invalid data from being inserted or updated." },
            { heading: "2. NOT NULL and UNIQUE", content: "NOT NULL prevents a column from storing NULL. UNIQUE ensures that values in a column or column combination do not repeat." },
            { heading: "3. PRIMARY KEY and FOREIGN KEY", content: "A PRIMARY KEY uniquely identifies each row. A FOREIGN KEY enforces a relationship with a candidate or primary key in another table." },
            { heading: "4. CHECK and DEFAULT", content: "CHECK validates a condition on values. DEFAULT supplies a value when an INSERT statement does not provide one for that column." }
        ],
        syntax: `CREATE TABLE Employees (
    employee_id INT PRIMARY KEY,
    email VARCHAR(100) UNIQUE NOT NULL,
    salary DECIMAL(10,2) CHECK (salary >= 0),
    status VARCHAR(20) DEFAULT 'Active'
);`,
        example: `INSERT INTO Employees
    (employee_id, email, salary)
VALUES
    (101, 'ravi@example.com', 35000);`,
        output: `employee_id | email             | salary | status
101         | ravi@example.com  | 35000  | Active`,
        realWorld: "A banking application uses constraints to prevent duplicate account numbers, missing customer identifiers, and invalid account balances.",
        keyPoints: [
            "NOT NULL requires a value.",
            "UNIQUE prevents duplicate values.",
            "PRIMARY KEY uniquely identifies a row.",
            "FOREIGN KEY maintains relationships.",
            "CHECK validates a condition.",
            "DEFAULT supplies a value when one is omitted."
        ],
        practice: [
            {
                question: "Create a table with a primary key and unique email.",
                code: `CREATE TABLE Users (
    user_id INT PRIMARY KEY,
    email VARCHAR(100) UNIQUE NOT NULL
);`,
                output: "Creates a Users table where each user ID is unique and email is required and unique."
            },
            {
                question: "Create a table that only accepts non-negative prices.",
                code: `CREATE TABLE Products (
    product_id INT PRIMARY KEY,
    price DECIMAL(10,2) CHECK (price >= 0)
);`,
                output: "The CHECK constraint rejects negative prices when supported by the database engine."
            }
        ],
        questions: [
            {
                question: "Which constraint prevents NULL values?",
                options: ["DEFAULT", "NOT NULL", "CHECK", "FOREIGN KEY"],
                answer: 1,
                explanation: "NOT NULL requires a value for the column."
            },
            {
                question: "Which constraint uniquely identifies each row?",
                options: ["PRIMARY KEY", "DEFAULT", "CHECK", "INDEX"],
                answer: 0,
                explanation: "A primary key uniquely identifies each record."
            },
            {
                question: "Which constraint validates a condition?",
                options: ["UNIQUE", "FOREIGN KEY", "CHECK", "NOT NULL"],
                answer: 2,
                explanation: "CHECK enforces a condition on inserted or updated values."
            }
        ]
    },
    {
        title: "Views",
        description: "Create virtual tables that simplify complex queries and control which data users see.",
        explanation: [
            { heading: "1. What is a View?", content: "A view is a named query that can be used like a virtual table. In many database systems, the view stores the query definition rather than a separate copy of the result." },
            { heading: "2. Creating a View", content: "CREATE VIEW defines a view using a SELECT statement. Users can query the view with SELECT." },
            { heading: "3. Updating and Dropping Views", content: "CREATE OR REPLACE VIEW is supported by some database systems. DROP VIEW removes the view definition." },
            { heading: "4. Benefits of Views", content: "Views can simplify repeated joins, present selected columns, and provide a controlled interface to underlying tables. Permissions should still be configured correctly." }
        ],
        syntax: `CREATE VIEW view_name AS
SELECT column1, column2
FROM table_name
WHERE condition;

SELECT * FROM view_name;

DROP VIEW view_name;`,
        example: `CREATE VIEW ActiveEmployees AS
SELECT employee_id, employee_name, department_id
FROM Employees
WHERE status = 'Active';

SELECT * FROM ActiveEmployees;`,
        output: `employee_id | employee_name | department_id
101         | Ravi          | 10
103         | Priya         | 20`,
        realWorld: "An organization can provide a view containing employee names and departments without exposing salary columns in that view.",
        keyPoints: [
            "A view is based on a SELECT query.",
            "Views can simplify complex queries.",
            "A view can expose selected columns and rows.",
            "DROP VIEW removes a view definition.",
            "View capabilities differ across database systems."
        ],
        practice: [
            {
                question: "Create a view showing only active employees.",
                code: `CREATE VIEW ActiveEmployees AS
SELECT employee_id, employee_name
FROM Employees
WHERE status = 'Active';`,
                output: "Creates a view containing active employee IDs and names."
            },
            {
                question: "Retrieve all rows from the ActiveEmployees view.",
                code: `SELECT *
FROM ActiveEmployees;`,
                output: "Displays the rows returned by the view query."
            }
        ],
        questions: [
            {
                question: "What is a view?",
                options: ["A virtual table based on a query", "A physical backup", "A database user", "A transaction"],
                answer: 0,
                explanation: "A view is a named SELECT query that can be queried like a table."
            },
            {
                question: "Which command creates a view?",
                options: ["MAKE VIEW", "CREATE VIEW", "ADD VIEW", "INSERT VIEW"],
                answer: 1,
                explanation: "CREATE VIEW defines a view."
            },
            {
                question: "Which command removes a view?",
                options: ["DELETE VIEW", "REMOVE TABLE", "DROP VIEW", "TRUNCATE VIEW"],
                answer: 2,
                explanation: "DROP VIEW removes the view definition."
            }
        ]
    },
    {
        title: "Indexes",
        description: "Understand how indexes can improve data retrieval and what trade-offs they introduce.",
        explanation: [
            { heading: "1. What is an Index?", content: "An index is a database structure that helps the database locate rows more efficiently, similar to an index in a book." },
            { heading: "2. Creating an Index", content: "CREATE INDEX creates an index on one or more columns. The database can consider it when executing suitable queries." },
            { heading: "3. Unique Index", content: "A unique index prevents duplicate indexed values. A UNIQUE constraint is often implemented using a unique index." },
            { heading: "4. Index Trade-offs", content: "Indexes consume storage and can make INSERT, UPDATE, and DELETE operations more expensive because index entries must also be maintained." }
        ],
        syntax: `CREATE INDEX index_name
ON table_name (column_name);

CREATE UNIQUE INDEX index_name
ON table_name (column_name);`,
        example: `CREATE INDEX idx_employees_department
ON Employees (department_id);

SELECT employee_name
FROM Employees
WHERE department_id = 10;`,
        output: "The index may help the database find employees in department 10 more efficiently. The actual execution plan depends on the database and data.",
        realWorld: "An e-commerce website may index product category and product code columns to speed up frequent searches.",
        keyPoints: [
            "Indexes can speed up suitable reads.",
            "Indexes use additional storage.",
            "Writes may become slower because indexes need maintenance.",
            "Choose indexed columns based on query patterns.",
            "An index does not guarantee that every query becomes faster."
        ],
        practice: [
            {
                question: "Create an index on the email column of Users.",
                code: `CREATE INDEX idx_users_email
ON Users (email);`,
                output: "Creates an index that may help searches filtering by email."
            },
            {
                question: "Create a unique index on product_code.",
                code: `CREATE UNIQUE INDEX idx_product_code
ON Products (product_code);`,
                output: "Creates an index that also enforces uniqueness for product_code."
            }
        ],
        questions: [
            {
                question: "What is a main purpose of an index?",
                options: ["Improve suitable data retrieval", "Delete duplicate tables", "Replace all constraints", "Store application passwords"],
                answer: 0,
                explanation: "Indexes can help the database locate rows faster for suitable queries."
            },
            {
                question: "What is one cost of adding indexes?",
                options: ["No storage use", "More storage and write overhead", "All queries become slower", "Tables cannot be joined"],
                answer: 1,
                explanation: "Indexes consume storage and must be maintained during data changes."
            },
            {
                question: "Which command creates an index?",
                options: ["ADD KEY", "MAKE INDEX", "CREATE INDEX", "INSERT INDEX"],
                answer: 2,
                explanation: "CREATE INDEX is used to create an index."
            }
        ]
    },
    {
        title: "Transactions",
        description: "Group database operations into reliable units using transaction control commands.",
        explanation: [
            { heading: "1. What is a Transaction?", content: "A transaction is a group of database operations treated as one logical unit of work." },
            { heading: "2. COMMIT", content: "COMMIT makes the changes in the current transaction permanent." },
            { heading: "3. ROLLBACK", content: "ROLLBACK cancels uncommitted changes in the current transaction, subject to the database's transaction behavior." },
            { heading: "4. ACID Properties", content: "Atomicity, Consistency, Isolation, and Durability are the four ACID properties that describe reliable transaction behavior." }
        ],
        syntax: `START TRANSACTION;

UPDATE Accounts
SET balance = balance - 500
WHERE account_id = 1;

UPDATE Accounts
SET balance = balance + 500
WHERE account_id = 2;

COMMIT;`,
        example: `START TRANSACTION;

UPDATE Accounts
SET balance = balance - 500
WHERE account_id = 1;

-- If validation fails:
ROLLBACK;`,
        output: "COMMIT saves the transaction changes. ROLLBACK cancels the uncommitted changes. Transaction commands vary slightly by database system.",
        realWorld: "When transferring money, a banking system must debit one account and credit another as a single reliable operation.",
        keyPoints: [
            "A transaction groups related operations.",
            "COMMIT saves changes.",
            "ROLLBACK cancels uncommitted changes.",
            "ACID stands for Atomicity, Consistency, Isolation, Durability.",
            "Use transactions when multiple changes must succeed together."
        ],
        practice: [
            {
                question: "Transfer 100 from one account to another in a transaction.",
                code: `START TRANSACTION;

UPDATE Accounts
SET balance = balance - 100
WHERE account_id = 1;

UPDATE Accounts
SET balance = balance + 100
WHERE account_id = 2;

COMMIT;`,
                output: "Both updates are committed together if the transaction succeeds."
            },
            {
                question: "Cancel an uncommitted transaction.",
                code: `START TRANSACTION;

UPDATE Products
SET price = 0
WHERE product_id = 10;

ROLLBACK;`,
                output: "The uncommitted price update is rolled back."
            }
        ],
        questions: [
            {
                question: "Which command makes transaction changes permanent?",
                options: ["ROLLBACK", "COMMIT", "DELETE", "SAVE"],
                answer: 1,
                explanation: "COMMIT makes the current transaction's changes permanent."
            },
            {
                question: "Which command cancels uncommitted changes?",
                options: ["ROLLBACK", "COMMIT", "ALTER", "GRANT"],
                answer: 0,
                explanation: "ROLLBACK cancels changes made in the current uncommitted transaction."
            },
            {
                question: "Which ACID property means all-or-nothing?",
                options: ["Isolation", "Durability", "Atomicity", "Consistency"],
                answer: 2,
                explanation: "Atomicity means a transaction is treated as an all-or-nothing unit."
            }
        ]
    },
    {
        title: "UNION and Set Operations",
        description: "Combine the results of multiple SELECT statements using SQL set operators.",
        explanation: [
            { heading: "1. UNION", content: "UNION combines the results of two SELECT statements and removes duplicate rows." },
            { heading: "2. UNION ALL", content: "UNION ALL combines result sets while retaining duplicates. It can avoid the duplicate-removal work." },
            { heading: "3. Column Compatibility", content: "Each SELECT must return the same number of columns, and corresponding columns must have compatible data types." },
            { heading: "4. INTERSECT and EXCEPT", content: "Some database systems support INTERSECT to return common rows and EXCEPT to return rows from the first query that are absent from the second. Availability and naming vary by database." }
        ],
        syntax: `SELECT city FROM Customers
UNION
SELECT city FROM Suppliers;

SELECT city FROM Customers
UNION ALL
SELECT city FROM Suppliers;`,
        example: `SELECT email FROM Customers
UNION
SELECT email FROM NewsletterSubscribers;`,
        output: "Returns a combined list of email values with duplicates removed.",
        realWorld: "A marketing application can combine customer and newsletter subscriber lists to create one set of contact addresses.",
        keyPoints: [
            "UNION combines results and removes duplicates.",
            "UNION ALL keeps duplicates.",
            "Each SELECT needs the same number of columns.",
            "Corresponding columns need compatible types.",
            "Set operator support varies across database products."
        ],
        practice: [
            {
                question: "Combine customer and supplier cities without duplicates.",
                code: `SELECT city FROM Customers
UNION
SELECT city FROM Suppliers;`,
                output: "Returns unique city values from both queries."
            },
            {
                question: "Combine two lists while keeping duplicates.",
                code: `SELECT email FROM Customers
UNION ALL
SELECT email FROM NewsletterSubscribers;`,
                output: "Returns all email rows from both queries, including duplicates."
            }
        ],
        questions: [
            {
                question: "Which operator removes duplicate rows from combined results?",
                options: ["UNION", "UNION ALL", "JOIN", "ORDER BY"],
                answer: 0,
                explanation: "UNION removes duplicate rows from the combined result."
            },
            {
                question: "Which operator keeps duplicates?",
                options: ["UNION", "UNION ALL", "DISTINCT", "INTERSECT"],
                answer: 1,
                explanation: "UNION ALL retains duplicate rows."
            },
            {
                question: "What must be compatible between SELECT statements in a UNION?",
                options: ["Table names", "Column count and corresponding data types", "Primary key names", "Index names"],
                answer: 1,
                explanation: "The SELECT statements must return the same number of columns with compatible corresponding types."
            }
        ]
    }
];

function SQLIntermediate() {
    const navigate = useNavigate();

    const [activeTopic, setActiveTopic] = useState(0);
    const [completedTopics, setCompletedTopics] = useState([]);
    const [loadingProgress, setLoadingProgress] = useState(true);
    const [savingProgress, setSavingProgress] = useState(false);
    const [selectedAnswers, setSelectedAnswers] = useState({});
    const [quizSubmitted, setQuizSubmitted] = useState(false);
    const [savingQuiz, setSavingQuiz] = useState(false);
    const [quizSaved, setQuizSaved] = useState(false);
    const [quizSaveError, setQuizSaveError] = useState("");
    const [autoCompletionError, setAutoCompletionError] = useState("");

    const topic = topics[activeTopic];

    // Load saved SQL Intermediate progress.
    useEffect(() => {
        let isMounted = true;

        const fetchProgress = async () => {
            const token = localStorage.getItem("accessToken");

            if (!token) {
                navigate("/login");
                return;
            }

            try {
                const response = await API.get("learning/progress/", {
                    params: {
                        subject: "SQL",
                        level: "Intermediate"
                    },
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                if (!isMounted) return;

                const progressData = Array.isArray(response.data)
                    ? response.data
                    : response.data.results || [];

                const completed = progressData
                    .filter(item => item.is_completed)
                    .map(item => {
                        const match = (item.topic_key || "").match(
                            /^sql-intermediate-(\d+)$/
                        );

                        return match ? Number(match[1]) - 1 : -1;
                    })
                    .filter(index => index >= 0 && index < topics.length);

                const completedSet = [...new Set(completed)];
                setCompletedTopics(completedSet);

                const firstIncomplete = topics.findIndex(
                    (_, index) => !completedSet.includes(index)
                );

                setActiveTopic(
                    firstIncomplete === -1
                        ? topics.length - 1
                        : firstIncomplete
                );
            } catch (error) {
                console.error(
                    "Error loading SQL Intermediate progress:",
                    error.response?.data || error.message
                );
            } finally {
                if (isMounted) {
                    setLoadingProgress(false);
                }
            }
        };

        fetchProgress();

        return () => {
            isMounted = false;
        };
    }, [navigate]);

    // Save completed lesson.
    const saveLessonCompletion = async (topicIndex = activeTopic) => {
        if (completedTopics.includes(topicIndex)) {
            return true;
        }

        const token = localStorage.getItem("accessToken");

        if (!token) {
            navigate("/login");
            return false;
        }

        try {
            setSavingProgress(true);
            setAutoCompletionError("");

            await API.post(
                "learning/progress/",
                {
                    subject: "SQL",
                    level: "Intermediate",
                    topic_key: `sql-intermediate-${topicIndex + 1}`,
                    topic_title: topics[topicIndex].title,
                    is_completed: true
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setCompletedTopics(previous => [
                ...new Set([...previous, topicIndex])
            ]);

            return true;
        } catch (error) {
            console.error(
                "Error saving SQL Intermediate progress:",
                error.response?.data || error.message
            );

            setAutoCompletionError(
                error.response?.data?.detail ||
                "Unable to save lesson progress. Please try again."
            );

            return false;
        } finally {
            setSavingProgress(false);
        }
    };

    // Manually mark a lesson as completed.
    const markCompleted = async () => {
        if (
            completedTopics.includes(activeTopic) ||
            savingProgress ||
            savingQuiz ||
            loadingProgress
        ) {
            return;
        }

        const saved = await saveLessonCompletion(activeTopic);

        if (!saved) {
            setAutoCompletionError(
                "Unable to save lesson progress. Please try again."
            );
        }
    };

    // Reset quiz when changing or retaking a lesson.
    const resetLessonQuiz = () => {
        setSelectedAnswers({});
        setQuizSubmitted(false);
        setSavingQuiz(false);
        setQuizSaved(false);
        setQuizSaveError("");
        setAutoCompletionError("");
    };

    // Change the current lesson.
    const changeTopic = index => {
        if (index < 0 || index >= topics.length) return;

        setActiveTopic(index);
        resetLessonQuiz();
    };

    // Calculate quiz score.
    const score = topic.questions.filter(
        (question, index) => selectedAnswers[index] === question.answer
    ).length;

    const percentage = Math.round(
        (score / topic.questions.length) * 100
    );

    // Submit quiz and save result.
    const submitQuiz = async () => {
        if (
            Object.keys(selectedAnswers).length !== topic.questions.length ||
            savingQuiz ||
            savingProgress ||
            (quizSubmitted && !quizSaveError)
        ) {
            return;
        }

        const token = localStorage.getItem("accessToken");

        setQuizSubmitted(true);
        setQuizSaveError("");
        setAutoCompletionError("");

        if (!token) {
            setQuizSaveError("Please login to save your quiz result.");
            return;
        }

        try {
            setSavingQuiz(true);

            await API.post(
                "learning/quizzes/",
                {
                    subject: "SQL",
                    level: "Intermediate",
                    quiz_name: `${topic.title} Knowledge Check`,
                    score,
                    total_questions: topic.questions.length,
                    percentage
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setQuizSaved(true);

            // A score of 70% or above automatically completes the lesson.
            if (
                percentage >= 70 &&
                !completedTopics.includes(activeTopic)
            ) {
                const saved = await saveLessonCompletion(activeTopic);

                if (!saved) {
                    setAutoCompletionError(
                        "You passed the quiz, but lesson progress could not be saved. Please retry."
                    );
                }
            }
        } catch (error) {
            console.error(
                "Error saving SQL Intermediate quiz:",
                error.response?.data || error.message
            );

            setQuizSaveError(
                error.response?.data?.detail ||
                "Your answers were evaluated, but the quiz result could not be saved. Please try again."
            );
        } finally {
            setSavingQuiz(false);
        }
    };

    // Retry saving quiz result.
    const retryQuizSave = async () => {
        if (savingQuiz) return;

        setQuizSaveError("");
        setQuizSubmitted(false);
        await submitQuiz();
    };

    // Retry saving lesson completion.
    const retryLessonCompletion = async () => {
        if (savingProgress || savingQuiz) return;

        const saved = await saveLessonCompletion(activeTopic);

        setAutoCompletionError(
            saved
                ? ""
                : "Unable to save lesson progress. Please try again."
        );
    };

    const progress = Math.round(
        (completedTopics.length / topics.length) * 100
    );

    if (loadingProgress) {
        return (
            <div className="beginner-container">
                <p>Loading your SQL course...</p>
            </div>
        );
    }

    return (
        <div className="beginner-container">

            {/* Navbar */}
            <nav className="beginner-navbar">
                <h2>InterviewMate</h2>

                <button onClick={() => navigate("/learning/sql")}>
                    Back to SQL Course
                </button>
            </nav>

            {/* Course Header */}
            <header className="beginner-header">
                <div>
                    <span className="beginner-tag">
                        SQL LEARNING PATH
                    </span>

                    <h1>SQL Intermediate Course</h1>

                    <p>
                        Build practical SQL skills with joins, subqueries,
                        constraints, views, indexes, transactions, and set operations.
                    </p>
                </div>

                <div className="beginner-progress">
                    <h3>{progress}% Completed</h3>

                    <div className="beginner-progress-track">
                        <div
                            className="beginner-progress-fill"
                            style={{ width: `${progress}%` }}
                        />
                    </div>

                    <small>
                        {completedTopics.length} of {topics.length} lessons completed
                    </small>
                </div>
            </header>

            {/* Main Layout */}
            <div className="beginner-layout">

                {/* Sidebar */}
                <aside className="beginner-sidebar">
                    <h3>Course Contents</h3>

                    {topics.map((item, index) => (
                        <button
                            key={index}
                            className={`beginner-topic ${
                                activeTopic === index ? "active" : ""
                            }`}
                            onClick={() => changeTopic(index)}
                        >
                            <span>
                                {completedTopics.includes(index)
                                    ? "✓"
                                    : index + 1}
                            </span>

                            {item.title}
                        </button>
                    ))}

                    <div className="beginner-quiz-link">
                        <h4>Ready to test yourself?</h4>

                        <p>
                            Take the SQL Intermediate assessment.
                        </p>

                        <button
                            onClick={() =>
                                navigate("/learning/sql/intermediate/quiz")
                            }
                        >
                            Start Intermediate Quiz
                        </button>

                        <button
                            onClick={() =>
                                navigate("/learning/sql/intermediate/editor")
                            }
                        >
                            Open SQL Editor
                        </button>
                    </div>
                </aside>

                {/* Lesson Content */}
                <main className="beginner-lesson">

                    <span className="lesson-label">
                        LESSON {activeTopic + 1} OF {topics.length}
                    </span>

                    <h1>{topic.title}</h1>

                    <p className="lesson-description">
                        {topic.description}
                    </p>

                    {/* Detailed Explanation */}
                    <div className="lesson-section">
                        <h2>📖 Detailed Explanation</h2>

                        {topic.explanation.map((item, index) => (
                            <div key={index}>
                                <h3>{item.heading}</h3>
                                <p>{item.content}</p>
                            </div>
                        ))}
                    </div>

                    {/* SQL Syntax */}
                    <div className="lesson-section">
                        <h2>📝 SQL Syntax</h2>

                        <pre>
                            <code>{topic.syntax}</code>
                        </pre>
                    </div>

                    {/* Practical Example */}
                    <div className="lesson-section">
                        <h2>💻 Practical SQL Example</h2>

                        <pre>
                            <code>{topic.example}</code>
                        </pre>
                    </div>

                    {/* Expected Output */}
                    <div className="lesson-section">
                        <h2>🖥️ Expected Output</h2>

                        <pre>
                            <code>{topic.output}</code>
                        </pre>
                    </div>

                    {/* Real World */}
                    <div className="lesson-section real-world-section">
                        <h2>🌍 Real-World Application</h2>

                        <p>{topic.realWorld}</p>
                    </div>

                    {/* Key Points */}
                    <div className="lesson-section">
                        <h2>⭐ Important Key Points</h2>

                        <ul>
                            {topic.keyPoints.map((point, index) => (
                                <li key={index}>{point}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Practice Programs */}
                    <div className="lesson-section">
                        <h2>🎯 Practice Programs</h2>

                        {topic.practice.map((item, index) => (
                            <div key={index}>
                                <h3>Practice {index + 1}</h3>

                                <p>{item.question}</p>

                                <pre>
                                    <code>{item.code}</code>
                                </pre>

                                <details>
                                    <summary>Show expected output</summary>

                                    <pre>
                                        <code>{item.output}</code>
                                    </pre>
                                </details>
                            </div>
                        ))}
                    </div>

                    {/* Knowledge Check */}
                    <div className="lesson-section">
                        <h2>🧠 Knowledge Check</h2>

                        <p>
                            Answer all questions. You need at least 70% to pass.
                        </p>

                        <p>
                            Questions answered: {Object.keys(selectedAnswers).length} / {topic.questions.length}
                        </p>

                        {topic.questions.map((item, index) => (
                            <div
                                key={index}
                                className="knowledge-question"
                            >
                                <h3>
                                    {index + 1}. {item.question}
                                </h3>

                                <div className="quiz-options">
                                    {item.options.map((option, optionIndex) => {
                                        const isCorrect = optionIndex === item.answer;
                                        const isSelected = selectedAnswers[index] === optionIndex;

                                        let optionClass = "quiz-option";

                                        if (quizSubmitted && isCorrect) {
                                            optionClass += " correct";
                                        } else if (
                                            quizSubmitted &&
                                            isSelected &&
                                            !isCorrect
                                        ) {
                                            optionClass += " incorrect";
                                        } else if (isSelected) {
                                            optionClass += " selected";
                                        }

                                        return (
                                            <label
                                                key={optionIndex}
                                                className={optionClass}
                                            >
                                                <input
                                                    type="radio"
                                                    name={`sql-intermediate-question-${activeTopic}-${index}`}
                                                    value={optionIndex}
                                                    checked={isSelected}
                                                    disabled={quizSubmitted}
                                                    onChange={() =>
                                                        setSelectedAnswers(previous => ({
                                                            ...previous,
                                                            [index]: optionIndex
                                                        }))
                                                    }
                                                />

                                                <span>
                                                    {String.fromCharCode(65 + optionIndex)}. {option}
                                                </span>

                                                {quizSubmitted && isCorrect && (
                                                    <strong> ✓ Correct</strong>
                                                )}

                                                {quizSubmitted && isSelected && !isCorrect && (
                                                    <strong> ✗ Incorrect</strong>
                                                )}
                                            </label>
                                        );
                                    })}
                                </div>

                                {quizSubmitted && (
                                    <div className="quiz-feedback">
                                        <p>
                                            <strong>
                                                {selectedAnswers[index] === item.answer
                                                    ? "✓ Correct Answer!"
                                                    : "✗ Incorrect Answer"}
                                            </strong>
                                        </p>

                                        <p>
                                            <strong>Correct Answer:</strong>{" "}
                                            {item.options[item.answer]}
                                        </p>

                                        <p>{item.explanation}</p>
                                    </div>
                                )}
                            </div>
                        ))}

                        {!quizSubmitted ? (
                            <button
                                className="complete-btn"
                                onClick={submitQuiz}
                                disabled={
                                    Object.keys(selectedAnswers).length !== topic.questions.length ||
                                    savingQuiz ||
                                    savingProgress
                                }
                            >
                                {savingQuiz ? "Saving Quiz..." : "Submit Quiz"}
                            </button>
                        ) : (
                            <div className="quiz-result">
                                <h3>
                                    Your Score: {score} / {topic.questions.length}
                                </h3>

                                <h3>Percentage: {percentage}%</h3>

                                {percentage >= 70 ? (
                                    <p>
                                        🎉 Congratulations! You passed this lesson quiz.
                                    </p>
                                ) : (
                                    <p>
                                        Keep practicing. You need at least 70% to complete
                                        this lesson through the quiz.
                                    </p>
                                )}

                                {quizSaved && (
                                    <p>✓ Quiz result saved successfully.</p>
                                )}

                                {quizSaveError && (
                                    <div>
                                        <p>{quizSaveError}</p>

                                        <button
                                            onClick={retryQuizSave}
                                            disabled={savingQuiz}
                                        >
                                            Retry Saving Quiz
                                        </button>
                                    </div>
                                )}

                                {autoCompletionError && (
                                    <div>
                                        <p>{autoCompletionError}</p>

                                        <button
                                            onClick={retryLessonCompletion}
                                            disabled={savingProgress}
                                        >
                                            Retry Lesson Completion
                                        </button>
                                    </div>
                                )}

                                <button onClick={resetLessonQuiz}>
                                    Retake Quiz
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Progress Error */}
                    {autoCompletionError && !quizSubmitted && (
                        <div className="lesson-section">
                            <p>{autoCompletionError}</p>

                            <button
                                onClick={retryLessonCompletion}
                                disabled={savingProgress}
                            >
                                Retry Saving Progress
                            </button>
                        </div>
                    )}

                    {/* Lesson Navigation */}
                    <div className="lesson-actions">
                        <button
                            className="previous-btn"
                            onClick={() => changeTopic(activeTopic - 1)}
                            disabled={activeTopic === 0}
                        >
                            Previous Lesson
                        </button>

                        <button
                            className="complete-btn"
                            onClick={markCompleted}
                            disabled={
                                completedTopics.includes(activeTopic) ||
                                savingProgress ||
                                savingQuiz ||
                                loadingProgress
                            }
                        >
                            {completedTopics.includes(activeTopic)
                                ? "✓ Completed"
                                : savingProgress
                                    ? "Saving..."
                                    : "Mark as Completed"}
                        </button>

                        <button
                            className="next-btn"
                            onClick={() => changeTopic(activeTopic + 1)}
                            disabled={activeTopic === topics.length - 1}
                        >
                            Next Lesson
                        </button>
                    </div>

                    {completedTopics.length === topics.length && (
                        <div className="lesson-section">
                            <h2>🎉 SQL Intermediate Course Completed!</h2>

                            <p>
                                Congratulations! You have completed all {topics.length} SQL Intermediate lessons.
                            </p>

                            <button
                                className="complete-btn"
                                onClick={() => navigate("/learning/sql")}
                            >
                                Back to SQL Course
                            </button>
                        </div>
                    )}

                </main>
            </div>
        </div>
    );
}

export default SQLIntermediate;