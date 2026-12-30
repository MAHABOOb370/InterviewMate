import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const topics = [
    {
        title: "Introduction to Databases",
        description: "Understand databases, tables, records, fields, and why databases are used.",
        explanation: [
            { heading: "1. What is a Database?", content: "A database is an organized collection of information stored electronically. It helps us store, manage, search, and update data easily." },
            { heading: "2. What is a Table?", content: "A table stores related information in rows and columns. For example, a Students table stores student details." },
            { heading: "3. Rows and Columns", content: "A row represents one complete record. A column represents one particular type of information, such as name, email, or age." },
            { heading: "4. What is SQL?", content: "SQL stands for Structured Query Language. It is used to communicate with relational databases and perform operations such as creating tables, inserting data, and retrieving records." }
        ],
        syntax: `SELECT column_name
FROM table_name;`,
        example: `SELECT * FROM Students;`,
        output: `id    name       age
1     Ravi       22
2     Priya      21
3     Kumar      23`,
        realWorld: "A college uses a database to store student details, courses, attendance, and examination results.",
        keyPoints: [
            "A database stores organized information.",
            "A table contains rows and columns.",
            "A row represents one record.",
            "A column represents one field.",
            "SQL is used to communicate with relational databases."
        ],
        practice: [
            {
                question: "Write a query to display all records from the Students table.",
                code: `SELECT * FROM Students;`,
                output: "Displays all columns and records from the Students table."
            },
            {
                question: "Write a query to display only student names.",
                code: `SELECT name FROM Students;`,
                output: "Displays only the name column."
            }
        ],
        questions: [
            {
                question: "What does SQL stand for?",
                options: ["Simple Query Language", "Structured Query Language", "Standard Question Language", "System Query Logic"],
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
                question: "Which language is commonly used to work with relational databases?",
                options: ["HTML", "CSS", "SQL", "XML"],
                answer: 2,
                explanation: "SQL is used to work with relational databases."
            }
        ]
    },
    {
        title: "DBMS and RDBMS",
        description: "Learn database management systems and relational database concepts.",
        explanation: [
            { heading: "1. What is DBMS?", content: "DBMS stands for Database Management System. It is software used to create, store, manage, and retrieve data from databases." },
            { heading: "2. What is RDBMS?", content: "RDBMS stands for Relational Database Management System. It stores data in related tables using rows and columns." },
            { heading: "3. What is a Primary Key?", content: "A primary key uniquely identifies each record in a table. It cannot contain duplicate or NULL values." },
            { heading: "4. What is a Foreign Key?", content: "A foreign key connects one table to another by referring to a primary key in another table." }
        ],
        syntax: `CREATE TABLE Students (
    student_id INT PRIMARY KEY,
    name VARCHAR(50)
);

CREATE TABLE Courses (
    course_id INT PRIMARY KEY,
    student_id INT,
    course_name VARCHAR(50),
    FOREIGN KEY (student_id)
        REFERENCES Students(student_id)
);`,
        example: `Students
student_id | name
1          | Ravi
2          | Priya

Courses
course_id | student_id | course_name
101       | 1          | Python
102       | 2          | Java`,
        output: "The student_id in Courses connects each course record to a student record.",
        realWorld: "A college database connects Students and Courses tables using student IDs.",
        keyPoints: [
            "DBMS manages databases.",
            "RDBMS stores information in related tables.",
            "A primary key uniquely identifies a record.",
            "A foreign key creates a relationship between tables.",
            "MySQL and PostgreSQL are examples of RDBMS."
        ],
        practice: [
            {
                question: "Create a Students table with a primary key.",
                code: `CREATE TABLE Students (
    id INT PRIMARY KEY,
    name VARCHAR(50),
    age INT
);`,
                output: "Creates a Students table with id, name, and age columns."
            },
            {
                question: "Create a Courses table with a foreign key referencing Students.",
                code: `CREATE TABLE Courses (
    course_id INT PRIMARY KEY,
    student_id INT,
    course_name VARCHAR(50),
    FOREIGN KEY (student_id)
        REFERENCES Students(id)
);`,
                output: "Creates a relationship between Courses and Students."
            }
        ],
        questions: [
            {
                question: "What is the full form of DBMS?",
                options: ["Database Management System", "Data Backup Management System", "Database Main System", "Data Management Software"],
                answer: 0,
                explanation: "DBMS stands for Database Management System."
            },
            {
                question: "Which key uniquely identifies each record?",
                options: ["Foreign Key", "Primary Key", "Duplicate Key", "Alternate Row"],
                answer: 1,
                explanation: "A primary key uniquely identifies each record."
            },
            {
                question: "What is the purpose of a foreign key?",
                options: ["Delete a database", "Sort records", "Connect related tables", "Create duplicate records"],
                answer: 2,
                explanation: "A foreign key connects related tables."
            }
        ]
    },
    {
        title: "SQL Data Types",
        description: "Understand the different data types used when creating database tables.",
        explanation: [
            { heading: "1. What are Data Types?", content: "Data types define what kind of values a column can store, such as numbers, text, dates, or true/false values." },
            { heading: "2. Numeric Data Types", content: "INT stores whole numbers. DECIMAL stores exact decimal values, which are useful for money. FLOAT stores approximate decimal values." },
            { heading: "3. String Data Types", content: "VARCHAR stores variable-length text. CHAR stores fixed-length text. TEXT is used for longer text." },
            { heading: "4. Date and Boolean Types", content: "DATE stores dates. TIMESTAMP stores date and time information. BOOLEAN represents true or false values, although the exact supported types vary between database systems." }
        ],
        syntax: `CREATE TABLE Employees (
    id INT,
    name VARCHAR(100),
    salary DECIMAL(10,2),
    joining_date DATE,
    is_active BOOLEAN
);`,
        example: `INSERT INTO Employees
(id, name, salary, joining_date, is_active)
VALUES
(1, 'Ravi', 25000.50, '2026-01-15', TRUE);`,
        output: `id | name | salary  | joining_date | is_active
1  | Ravi | 25000.50| 2026-01-15   | TRUE`,
        realWorld: "An employee database uses VARCHAR for names, INT for employee IDs, DECIMAL for salaries, and DATE for joining dates.",
        keyPoints: [
            "INT stores whole numbers.",
            "DECIMAL stores exact decimal numbers.",
            "VARCHAR stores variable-length text.",
            "DATE stores date values.",
            "Data type availability and syntax can vary by database."
        ],
        practice: [
            {
                question: "Create a table with integer ID and employee name.",
                code: `CREATE TABLE Employees (
    id INT,
    name VARCHAR(100)
);`,
                output: "Creates an Employees table with two columns."
            },
            {
                question: "Create a Products table with a decimal price.",
                code: `CREATE TABLE Products (
    product_id INT,
    product_name VARCHAR(100),
    price DECIMAL(10,2)
);`,
                output: "Creates a Products table with a decimal price column."
            }
        ],
        questions: [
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
            }
        ]
    },
    {
        title: "CREATE, ALTER and DROP",
        description: "Learn how to create, modify, and remove database tables.",
        explanation: [
            { heading: "1. CREATE", content: "CREATE is used to create database objects such as databases and tables." },
            { heading: "2. ALTER", content: "ALTER is used to modify an existing table, such as adding, changing, or removing a column." },
            { heading: "3. DROP", content: "DROP permanently removes a database object, such as a table or database. Use it carefully." },
            { heading: "4. DDL Commands", content: "CREATE, ALTER, and DROP are examples of Data Definition Language (DDL) commands." }
        ],
        syntax: `CREATE TABLE Students (
    id INT PRIMARY KEY,
    name VARCHAR(50)
);

ALTER TABLE Students
ADD email VARCHAR(100);

-- DROP TABLE Students;`,
        example: `CREATE TABLE Students (
    id INT PRIMARY KEY,
    name VARCHAR(50),
    age INT
);

ALTER TABLE Students
ADD city VARCHAR(50);`,
        output: "The Students table is created with three columns. The ALTER command adds a fourth column named city.",
        realWorld: "A developer creates a Students table and later adds an email column when the application requires it.",
        keyPoints: [
            "CREATE creates database objects.",
            "ALTER modifies an existing table.",
            "DROP removes database objects.",
            "These commands belong to DDL.",
            "DROP can permanently remove table data."
        ],
        practice: [
            {
                question: "Create a Departments table.",
                code: `CREATE TABLE Departments (
    department_id INT PRIMARY KEY,
    department_name VARCHAR(100)
);`,
                output: "Creates the Departments table."
            },
            {
                question: "Add a location column to Departments.",
                code: `ALTER TABLE Departments
ADD location VARCHAR(100);`,
                output: "Adds a location column. Exact ALTER syntax may vary between databases."
            }
        ],
        questions: [
            {
                question: "Which command creates a new table?",
                options: ["INSERT", "CREATE", "UPDATE", "SELECT"],
                answer: 1,
                explanation: "CREATE is used to create a new table."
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
            }
        ]
    },
    {
        title: "INSERT, UPDATE and DELETE",
        description: "Learn how to add, modify, and remove records from tables.",
        explanation: [
            { heading: "1. INSERT", content: "INSERT INTO adds new records to a table." },
            { heading: "2. UPDATE", content: "UPDATE modifies existing records. Always use a suitable WHERE condition when you want to update specific records." },
            { heading: "3. DELETE", content: "DELETE removes records from a table. Without a WHERE condition, it can remove every record." },
            { heading: "4. DML Commands", content: "INSERT, UPDATE, and DELETE are examples of Data Manipulation Language (DML) commands." }
        ],
        syntax: `INSERT INTO Students (id, name, age)
VALUES (1, 'Ravi', 22);

UPDATE Students
SET age = 23
WHERE id = 1;

DELETE FROM Students
WHERE id = 1;`,
        example: `INSERT INTO Students (id, name, age)
VALUES
(1, 'Ravi', 22),
(2, 'Priya', 21);

UPDATE Students
SET age = 22
WHERE id = 2;`,
        output: `id | name  | age
1  | Ravi  | 22
2  | Priya | 22`,
        realWorld: "A student registration application inserts new student records, updates student details, and deletes records when necessary.",
        keyPoints: [
            "INSERT adds records.",
            "UPDATE modifies existing records.",
            "DELETE removes records.",
            "WHERE helps target specific records.",
            "Always check your WHERE condition before UPDATE or DELETE."
        ],
        practice: [
            {
                question: "Insert a new student into the Students table.",
                code: `INSERT INTO Students (id, name, age)
VALUES (3, 'Kumar', 23);`,
                output: "Adds Kumar as a new student."
            },
            {
                question: "Update Ravi's age to 24.",
                code: `UPDATE Students
SET age = 24
WHERE name = 'Ravi';`,
                output: "Changes Ravi's age to 24."
            }
        ],
        questions: [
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
                options: ["Only the first row is deleted", "All rows can be deleted", "The table is renamed", "Nothing happens"],
                answer: 1,
                explanation: "DELETE without WHERE removes all records from the table."
            }
        ]
    },
    {
        title: "SELECT, WHERE and DISTINCT",
        description: "Retrieve specific records and filter information from database tables.",
        explanation: [
            { heading: "1. SELECT", content: "SELECT retrieves data from one or more tables. Use * to select all columns or specify the columns you need." },
            { heading: "2. WHERE", content: "WHERE filters records based on a condition. Only records matching the condition are returned." },
            { heading: "3. DISTINCT", content: "DISTINCT removes duplicate values from the result." },
            { heading: "4. Combining Conditions", content: "You can use AND and OR inside WHERE to filter records using multiple conditions." }
        ],
        syntax: `SELECT column_name
FROM table_name
WHERE condition;

SELECT DISTINCT city
FROM Students;`,
        example: `SELECT name, age
FROM Students
WHERE age > 21;

SELECT DISTINCT city
FROM Students;`,
        output: `Query 1:
name  | age
Ravi  | 22
Kumar | 23

Query 2:
city
Hyderabad
Bangalore`,
        realWorld: "A company uses SELECT and WHERE to find employees from a particular department or employees earning above a specified salary.",
        keyPoints: [
            "SELECT retrieves records.",
            "Use * to select all columns.",
            "WHERE filters records.",
            "DISTINCT removes duplicate results.",
            "AND and OR combine conditions."
        ],
        practice: [
            {
                question: "Display all students whose age is greater than 20.",
                code: `SELECT *
FROM Students
WHERE age > 20;`,
                output: "Displays students whose age is greater than 20."
            },
            {
                question: "Display unique cities from the Students table.",
                code: `SELECT DISTINCT city
FROM Students;`,
                output: "Displays each city only once."
            }
        ],
        questions: [
            {
                question: "Which command retrieves data?",
                options: ["INSERT", "SELECT", "DROP", "ALTER"],
                answer: 1,
                explanation: "SELECT retrieves data from tables."
            },
            {
                question: "Which clause filters records?",
                options: ["ORDER BY", "GROUP BY", "WHERE", "CREATE"],
                answer: 2,
                explanation: "WHERE filters records based on conditions."
            },
            {
                question: "What is the purpose of DISTINCT?",
                options: ["Delete records", "Create tables", "Remove duplicate results", "Update records"],
                answer: 2,
                explanation: "DISTINCT returns unique values."
            }
        ]
    },
    {
        title: "SQL Operators and ORDER BY",
        description: "Use comparison, logical, and sorting operators in SQL queries.",
        explanation: [
            { heading: "1. Comparison Operators", content: "Comparison operators include =, >, <, >=, <=, and <>. They compare values in conditions." },
            { heading: "2. Logical Operators", content: "AND requires all conditions to be true. OR requires at least one condition to be true. NOT reverses a condition." },
            { heading: "3. BETWEEN and IN", content: "BETWEEN checks whether a value falls within a range. IN checks whether a value matches one of the listed values." },
            { heading: "4. ORDER BY", content: "ORDER BY sorts query results. ASC sorts in ascending order and DESC sorts in descending order." },
            { heading: "5. LIKE", content: "LIKE searches for a pattern. The % wildcard represents zero or more characters, while _ represents a single character." }
        ],
        syntax: `SELECT *
FROM Students
WHERE age BETWEEN 20 AND 25
ORDER BY age DESC;

SELECT *
FROM Students
WHERE city IN ('Hyderabad', 'Bangalore');

SELECT *
FROM Students
WHERE name LIKE 'A%';`,
        example: `SELECT name, age
FROM Students
WHERE age >= 21
ORDER BY age DESC;`,
        output: `name  | age
Kumar | 23
Ravi  | 22
Priya | 21`,
        realWorld: "An online shopping application sorts products by price and filters products based on category, price range, or name.",
        keyPoints: [
            "Comparison operators compare values.",
            "AND, OR, and NOT are logical operators.",
            "BETWEEN checks a range.",
            "IN checks multiple possible values.",
            "LIKE searches for patterns.",
            "ORDER BY sorts results using ASC or DESC."
        ],
        practice: [
            {
                question: "Display students in descending order of age.",
                code: `SELECT *
FROM Students
ORDER BY age DESC;`,
                output: "Displays students from highest age to lowest age."
            },
            {
                question: "Find students whose names start with A.",
                code: `SELECT *
FROM Students
WHERE name LIKE 'A%';`,
                output: "Displays names starting with the letter A."
            }
        ],
        questions: [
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
            }
        ]
    },
    {
        title: "Aggregate Functions",
        description: "Calculate totals, averages, minimums, maximums, and record counts.",
        explanation: [
            { heading: "1. What are Aggregate Functions?", content: "Aggregate functions perform calculations on multiple rows and return a single result." },
            { heading: "2. COUNT()", content: "COUNT() returns the number of records or non-NULL values, depending on the expression." },
            { heading: "3. SUM() and AVG()", content: "SUM() calculates the total of numeric values. AVG() calculates their average." },
            { heading: "4. MIN() and MAX()", content: "MIN() returns the smallest value, while MAX() returns the largest value." }
        ],
        syntax: `SELECT COUNT(*) FROM Employees;

SELECT SUM(salary) FROM Employees;

SELECT AVG(salary) FROM Employees;

SELECT MIN(salary), MAX(salary)
FROM Employees;`,
        example: `SELECT
    COUNT(*) AS total_employees,
    SUM(salary) AS total_salary,
    AVG(salary) AS average_salary,
    MIN(salary) AS minimum_salary,
    MAX(salary) AS maximum_salary
FROM Employees;`,
        output: `total_employees | total_salary | average_salary | minimum_salary | maximum_salary
3               | 90000        | 30000          | 20000          | 40000`,
        realWorld: "A company uses aggregate functions to calculate the total number of employees and the average salary.",
        keyPoints: [
            "COUNT() counts records or non-NULL values.",
            "SUM() calculates the total.",
            "AVG() calculates the average.",
            "MIN() returns the smallest value.",
            "MAX() returns the largest value.",
            "Aggregate functions are often used with GROUP BY."
        ],
        practice: [
            {
                question: "Count the total number of students.",
                code: `SELECT COUNT(*) AS total_students
FROM Students;`,
                output: "Returns the total number of student records."
            },
            {
                question: "Find the highest salary from Employees.",
                code: `SELECT MAX(salary) AS highest_salary
FROM Employees;`,
                output: "Returns the highest salary."
            }
        ],
        questions: [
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
            }
        ]
    },
    {
        title: "GROUP BY and HAVING",
        description: "Group records and filter grouped results using aggregate functions.",
        explanation: [
            { heading: "1. What is GROUP BY?", content: "GROUP BY groups rows that have the same value in specified columns. It is commonly used with aggregate functions." },
            { heading: "2. Using GROUP BY", content: "For example, you can group employees by department and calculate the average salary for each department." },
            { heading: "3. What is HAVING?", content: "HAVING filters grouped results. It is commonly used with aggregate functions such as COUNT(), SUM(), and AVG()." },
            { heading: "4. WHERE vs HAVING", content: "WHERE filters individual rows before grouping. HAVING filters groups after GROUP BY." }
        ],
        syntax: `SELECT department, COUNT(*)
FROM Employees
GROUP BY department;

SELECT department, AVG(salary)
FROM Employees
GROUP BY department
HAVING AVG(salary) > 30000;`,
        example: `SELECT department, COUNT(*) AS total_employees
FROM Employees
GROUP BY department
HAVING COUNT(*) > 1;`,
        output: `department | total_employees
IT         | 3
HR         | 2`,
        realWorld: "A company groups employees by department to calculate employee counts and average salaries for each department.",
        keyPoints: [
            "GROUP BY groups rows with matching values.",
            "GROUP BY is often used with aggregate functions.",
            "HAVING filters grouped results.",
            "WHERE filters rows before grouping.",
            "HAVING filters groups after grouping."
        ],
        practice: [
            {
                question: "Count employees in each department.",
                code: `SELECT department, COUNT(*) AS total
FROM Employees
GROUP BY department;`,
                output: "Displays each department and its employee count."
            },
            {
                question: "Display departments with more than two employees.",
                code: `SELECT department, COUNT(*) AS total
FROM Employees
GROUP BY department
HAVING COUNT(*) > 2;`,
                output: "Displays only departments with more than two employees."
            }
        ],
        questions: [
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
                explanation: "WHERE filters individual rows before GROUP BY is applied."
            }
        ]
    }
];

function SQLBeginner() {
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

    // Load saved SQL Beginner progress.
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
                        level: "Beginner"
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
                            /^sql-beginner-(\d+)$/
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
                    "Error loading SQL lesson progress:",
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
                    level: "Beginner",
                    topic_key: `sql-beginner-${topicIndex + 1}`,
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
                "Error saving SQL lesson progress:",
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
        if (index < 0 || index >= topics.length) {
            return;
        }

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
                    level: "Beginner",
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

            // Automatically complete the lesson if the score is 70% or above.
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
                "Error saving SQL quiz result:",
                error.response?.data || error.message
            );

            setQuizSaveError(
                "Your answers were evaluated, but the quiz result could not be saved. Please try again."
            );
        } finally {
            setSavingQuiz(false);
        }
    };

    // Retry saving quiz.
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

                    <h1>SQL Beginner Course</h1>

                    <p>
                        Learn SQL from the basics with simple explanations,
                        practical queries, and knowledge checks.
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

                    {loadingProgress && (
                        <small>Loading saved progress...</small>
                    )}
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
                            Take the SQL Beginner assessment.
                        </p>

                        <button
                            onClick={() =>
                                navigate("/learning/sql/beginner/quiz")
                            }
                        >
                            Start Beginner Quiz
                        </button>

                        <button
                            onClick={() =>
                                navigate("/learning/sql/beginner/editor")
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

                    {/* Syntax */}
                    <div className="lesson-section">
                        <h2>📝 Syntax</h2>

                        <pre>
                            <code>{topic.syntax}</code>
                        </pre>
                    </div>

                    {/* Practical Example */}
                    <div className="lesson-section">
                        <h2>💻 Practical Code Example</h2>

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
                            Answer all questions and submit to see your score.
                        </p>

                        <p>
                            Questions answered:{" "}
                            {Object.keys(selectedAnswers).length} / {topic.questions.length}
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
                                                    name={`sql-question-${activeTopic}-${index}`}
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

                        {/* Submit Quiz */}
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

                </main>
            </div>
        </div>
    );
}

export default SQLBeginner;