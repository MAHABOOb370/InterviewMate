
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const topics = [
    {
        title: "Advanced SQL Functions",
        description: "Work with conditional, string, numeric and date functions.",
        explanation: [
            { heading: "1. What are SQL Functions?", content: "SQL functions perform operations on values and return a result." },
            { heading: "2. String Functions", content: "CONCAT(), LENGTH(), UPPER(), LOWER() and SUBSTRING() manipulate text." },
            { heading: "3. Numeric Functions", content: "ROUND(), CEIL(), FLOOR() and ABS() perform numeric calculations." },
            { heading: "4. Date Functions", content: "NOW(), CURDATE(), YEAR(), MONTH() and DATEDIFF() work with dates and times." },
            { heading: "5. Conditional Functions", content: "CASE, IF() and COALESCE() provide conditional output and handle NULL values." },
            { heading: "6. Aggregate Functions", content: "COUNT(), SUM(), AVG(), MIN() and MAX() summarize multiple rows." }
        ],
        syntax: `SELECT UPPER(name) FROM employees;

SELECT ROUND(salary, 2) FROM employees;

SELECT YEAR(join_date) FROM employees;

SELECT
    CASE
        WHEN salary >= 50000 THEN 'High'
        ELSE 'Normal'
    END AS salary_category
FROM employees;`,
        example: `SELECT
    name,
    UPPER(name) AS uppercase_name,
    ROUND(salary, 2) AS rounded_salary,
    YEAR(join_date) AS joining_year,
    CASE
        WHEN salary >= 50000 THEN 'High Salary'
        ELSE 'Normal Salary'
    END AS salary_status
FROM employees;`,
        output: `name  | uppercase_name | rounded_salary | joining_year | salary_status
------|----------------|----------------|--------------|--------------
Ravi  | RAVI           | 60000.00       | 2024         | High Salary
Basha | BASHA          | 35000.00       | 2025         | Normal Salary`,
        realWorld: "Business reports use SQL functions to format customer names, calculate totals, categorize salaries and extract information from dates.",
        keyPoints: [
            "SQL functions return calculated values.",
            "UPPER() and LOWER() modify text case.",
            "ROUND() rounds numeric values.",
            "YEAR() extracts the year from a date.",
            "CASE provides conditional output.",
            "COALESCE() returns the first non-NULL value."
        ],
        practice: [
            {
                question: "Display employee names in uppercase.",
                code: `SELECT UPPER(name) AS employee_name
FROM employees;`,
                output: `employee_name
-------------
RAVI
BASHA
ARUN`
            },
            {
                question: "Categorize employees based on salary.",
                code: `SELECT
    name,
    CASE
        WHEN salary >= 50000 THEN 'High'
        WHEN salary >= 30000 THEN 'Medium'
        ELSE 'Low'
    END AS category
FROM employees;`,
                output: `name  | category
------|---------
Ravi  | High
Basha | Medium
Arun  | Low`
            }
        ],
        questions: [
            { question: "Which function converts text into uppercase?", options: ["LOWER()", "UPPER()", "ROUND()", "COUNT()"], answer: "UPPER()", explanation: "UPPER() converts text characters to uppercase." },
            { question: "Which SQL expression supports conditional output?", options: ["CASE", "JOIN", "INDEX", "GROUP"], answer: "CASE", explanation: "CASE evaluates conditions and returns a matching result." },
            { question: "Which function extracts the year from a date in MySQL?", options: ["DATE()", "YEAR()", "MONTHNAME()", "TIME()"], answer: "YEAR()", explanation: "YEAR() returns the year component of a date." }
        ]
    },
    {
        title: "Window Functions",
        description: "Perform calculations across related rows without grouping them into one row.",
        explanation: [
            { heading: "1. What is a Window Function?", content: "A window function performs calculations across related rows while preserving individual rows in the result." },
            { heading: "2. OVER()", content: "OVER() defines the set of rows used by a window function." },
            { heading: "3. PARTITION BY", content: "PARTITION BY divides rows into groups for separate calculations without combining them into one row." },
            { heading: "4. ORDER BY", content: "ORDER BY inside OVER() controls the order used for ranking and calculations." },
            { heading: "5. ROW_NUMBER(), RANK() and DENSE_RANK()", content: "ROW_NUMBER() assigns unique numbers. RANK() leaves gaps after ties, while DENSE_RANK() does not leave gaps." },
            { heading: "6. LAG() and LEAD()", content: "LAG() accesses a value from a previous row. LEAD() accesses a value from the next row." }
        ],
        syntax: `SELECT
    name,
    salary,
    LAG(salary) OVER (
        ORDER BY salary
    ) AS previous_salary,
    LEAD(salary) OVER (
        ORDER BY salary
    ) AS next_salary
FROM employees;`,
        example: `SELECT
    name,
    department_id,
    salary,
    RANK() OVER (
        PARTITION BY department_id
        ORDER BY salary DESC
    ) AS salary_rank,
    LAG(salary) OVER (
        PARTITION BY department_id
        ORDER BY salary DESC
    ) AS previous_salary,
    LEAD(salary) OVER (
        PARTITION BY department_id
        ORDER BY salary DESC
    ) AS next_salary
FROM employees;`,
        output: `name  | department_id | salary | salary_rank | previous_salary | next_salary
------|---------------|--------|-------------|-----------------|------------
Ravi  | 10            | 60000  | 1           | NULL            | 50000
Arun  | 10            | 50000  | 2           | 60000            | NULL
Basha | 20            | 45000  | 1           | NULL            | NULL`,
        realWorld: "Companies use window functions to rank employees within departments, compare monthly sales, analyze previous and next records, and calculate running totals.",
        keyPoints: [
            "Window functions preserve individual rows.",
            "OVER() defines the calculation window.",
            "PARTITION BY divides rows into groups.",
            "ORDER BY controls calculation order.",
            "ROW_NUMBER() assigns unique sequence numbers.",
            "RANK() leaves gaps after ties.",
            "DENSE_RANK() does not leave gaps.",
            "LAG() accesses a previous row's value.",
            "LEAD() accesses a next row's value."
        ],
        practice: [
            {
                question: "Assign row numbers to employees ordered by salary.",
                code: `SELECT
    name,
    salary,
    ROW_NUMBER() OVER (
        ORDER BY salary DESC
    ) AS row_num
FROM employees;`,
                output: `name  | salary | row_num
------|--------|--------
Ravi  | 60000  | 1
Arun  | 50000  | 2
Basha | 45000  | 3`
            },
            {
                question: "Rank employees within each department.",
                code: `SELECT
    name,
    department_id,
    salary,
    DENSE_RANK() OVER (
        PARTITION BY department_id
        ORDER BY salary DESC
    ) AS salary_rank
FROM employees;`,
                output: `Employees are ranked separately within each department.`
            },
            {
                question: "Compare each employee's salary with the previous employee's salary.",
                code: `SELECT
    name,
    salary,
    LAG(salary) OVER (
        ORDER BY salary DESC
    ) AS previous_salary
FROM employees;`,
                output: `name  | salary | previous_salary
------|--------|----------------
Ravi  | 60000  | NULL
Arun  | 50000  | 60000
Basha | 45000  | 50000`
            }
        ],
        questions: [
            { question: "Which clause defines a window for a window function?", options: ["GROUP BY", "OVER()", "HAVING", "LIMIT"], answer: "OVER()", explanation: "OVER() defines the rows used by a window function." },
            { question: "Which function assigns a unique sequential number to each row?", options: ["RANK()", "DENSE_RANK()", "ROW_NUMBER()", "COUNT()"], answer: "ROW_NUMBER()", explanation: "ROW_NUMBER() assigns a unique number to every row." },
            { question: "Which clause divides rows into separate calculation groups?", options: ["PARTITION BY", "ORDER BY", "WHERE", "DISTINCT"], answer: "PARTITION BY", explanation: "PARTITION BY creates separate groups for window calculations." },
            { question: "Which function accesses the next row's value?", options: ["LAG()", "LEAD()", "RANK()", "COUNT()"], answer: "LEAD()", explanation: "LEAD() accesses a value from a following row in the window." }
        ]
    },
    {
        title: "Common Table Expressions (CTE)",
        description: "Organize complex SQL queries using named temporary result sets.",
        explanation: [
            { heading: "1. What is a CTE?", content: "A Common Table Expression is a named temporary result set defined using the WITH clause." },
            { heading: "2. WITH Clause", content: "WITH introduces one or more CTE definitions before the main SQL statement." },
            { heading: "3. Using a CTE", content: "The main query can reference a CTE by its name as though it were a table." },
            { heading: "4. Multiple CTEs", content: "A query can define multiple CTEs separated by commas." },
            { heading: "5. Recursive CTE", content: "A recursive CTE refers to its own results and can process hierarchical or sequential data." },
            { heading: "6. CTE Benefits", content: "CTEs make complex queries easier to read and maintain by separating query logic into named parts." }
        ],
        syntax: `-- Normal CTE
WITH high_salary AS (
    SELECT name, salary
    FROM employees
    WHERE salary > 40000
)
SELECT *
FROM high_salary;

-- Recursive CTE
WITH RECURSIVE numbers AS (
    SELECT 1 AS num

    UNION ALL

    SELECT num + 1
    FROM numbers
    WHERE num < 5
)
SELECT * FROM numbers;`,
        example: `-- Employee hierarchy using a recursive CTE

WITH RECURSIVE employee_hierarchy AS (
    SELECT
        employee_id,
        name,
        manager_id,
        1 AS hierarchy_level
    FROM employees
    WHERE manager_id IS NULL

    UNION ALL

    SELECT
        e.employee_id,
        e.name,
        e.manager_id,
        eh.hierarchy_level + 1
    FROM employees e
    JOIN employee_hierarchy eh
        ON e.manager_id = eh.employee_id
)
SELECT *
FROM employee_hierarchy;`,
        output: `num
---
1
2
3
4
5

The employee hierarchy query displays employees
according to their manager relationships.`,
        realWorld: "Reporting systems use CTEs to organize multi-step calculations. Recursive CTEs can retrieve organizational hierarchies and other related structures.",
        keyPoints: [
            "CTE stands for Common Table Expression.",
            "WITH defines a CTE.",
            "A CTE has a name.",
            "The main query can reference the CTE.",
            "Multiple CTEs can be defined in one WITH clause.",
            "Recursive CTEs can process hierarchical data.",
            "A recursive CTE contains an anchor query and a recursive query."
        ],
        practice: [
            {
                question: "Use a CTE to find employees earning more than 50000.",
                code: `WITH high_salary AS (
    SELECT name, salary
    FROM employees
    WHERE salary > 50000
)
SELECT *
FROM high_salary;`,
                output: `name | salary
-----|-------
Ravi | 60000`
            },
            {
                question: "Use two CTEs to organize a query.",
                code: `WITH department_list AS (
    SELECT department_id, department_name
    FROM departments
),
employee_list AS (
    SELECT name, department_id
    FROM employees
)
SELECT
    employee_list.name,
    department_list.department_name
FROM employee_list
JOIN department_list
ON employee_list.department_id =
   department_list.department_id;`,
                output: `Employee names displayed with department names.`
            },
            {
                question: "Generate numbers from 1 to 5 using a recursive CTE.",
                code: `WITH RECURSIVE numbers AS (
    SELECT 1 AS num

    UNION ALL

    SELECT num + 1
    FROM numbers
    WHERE num < 5
)
SELECT * FROM numbers;`,
                output: `num
---
1
2
3
4
5`
            }
        ],
        questions: [
            { question: "Which keyword defines a CTE?", options: ["CREATE", "WITH", "DECLARE", "TEMP"], answer: "WITH", explanation: "WITH introduces a Common Table Expression." },
            { question: "What is a CTE?", options: ["A named temporary result set", "A permanent database", "A user account", "An index"], answer: "A named temporary result set", explanation: "A CTE names a result set for use within a statement." },
            { question: "What is a recursive CTE used for?", options: ["Deleting rows", "Hierarchical or sequential data", "Creating users", "Changing passwords"], answer: "Hierarchical or sequential data", explanation: "Recursive CTEs can process structures such as organizational hierarchies." }
        ]
    },
    {
        title: "Transactions and ACID Properties",
        description: "Manage groups of database operations safely using transactions.",
        explanation: [
            { heading: "1. What is a Transaction?", content: "A transaction is a group of database operations treated as one logical unit of work." },
            { heading: "2. COMMIT", content: "COMMIT permanently saves the changes made in the current transaction." },
            { heading: "3. ROLLBACK", content: "ROLLBACK cancels uncommitted changes in the current transaction." },
            { heading: "4. SAVEPOINT", content: "SAVEPOINT creates a point inside a transaction that can be used for a partial rollback." },
            { heading: "5. ROLLBACK TO SAVEPOINT", content: "ROLLBACK TO SAVEPOINT reverses changes made after a savepoint while preserving earlier changes in the transaction." },
            { heading: "6. ACID Properties", content: "Atomicity means all operations succeed or the transaction is rolled back. Consistency preserves database rules. Isolation controls concurrent transactions. Durability ensures committed changes survive failures, subject to database guarantees." }
        ],
        syntax: `START TRANSACTION;

UPDATE accounts
SET balance = balance - 1000
WHERE account_id = 1;

UPDATE accounts
SET balance = balance + 1000
WHERE account_id = 2;

COMMIT;`,
        example: `START TRANSACTION;

UPDATE accounts
SET balance = balance - 1000
WHERE account_id = 1;

UPDATE accounts
SET balance = balance + 1000
WHERE account_id = 2;

SAVEPOINT after_transfer;

-- Optional additional operation
UPDATE accounts
SET balance = balance + 500
WHERE account_id = 2;

-- Undo only the optional operation
ROLLBACK TO SAVEPOINT after_transfer;

-- Keep the original transfer
COMMIT;`,
        output: `Transaction started.
Account 1 updated.
Account 2 updated.
Savepoint created.
Optional operation reversed.
Original transfer committed.`,
        realWorld: "Banking applications use transactions to transfer money between accounts while ensuring that both account updates are handled consistently.",
        keyPoints: [
            "A transaction groups database operations.",
            "START TRANSACTION begins a transaction.",
            "COMMIT saves changes.",
            "ROLLBACK cancels uncommitted changes.",
            "SAVEPOINT creates a partial rollback point.",
            "ROLLBACK TO SAVEPOINT reverses changes after a savepoint.",
            "ACID stands for Atomicity, Consistency, Isolation and Durability."
        ],
        practice: [
            {
                question: "Transfer 500 between two accounts using a transaction.",
                code: `START TRANSACTION;

UPDATE accounts
SET balance = balance - 500
WHERE account_id = 1;

UPDATE accounts
SET balance = balance + 500
WHERE account_id = 2;

COMMIT;`,
                output: `Both account updates committed.`
            },
            {
                question: "Cancel uncommitted changes.",
                code: `START TRANSACTION;

UPDATE employees
SET salary = 70000
WHERE employee_id = 1;

ROLLBACK;`,
                output: `Uncommitted salary change rolled back.`
            },
            {
                question: "Use a savepoint to undo an optional operation.",
                code: `START TRANSACTION;

UPDATE accounts
SET balance = balance - 1000
WHERE account_id = 1;

SAVEPOINT first_step;

UPDATE accounts
SET balance = balance + 500
WHERE account_id = 2;

ROLLBACK TO SAVEPOINT first_step;

COMMIT;`,
                output: `The operation after the savepoint is reversed.
Earlier transaction changes remain.`
            }
        ],
        questions: [
            { question: "Which command saves a transaction?", options: ["ROLLBACK", "COMMIT", "SAVEPOINT", "DELETE"], answer: "COMMIT", explanation: "COMMIT saves the transaction's changes." },
            { question: "Which command cancels uncommitted changes?", options: ["COMMIT", "ROLLBACK", "INSERT", "ALTER"], answer: "ROLLBACK", explanation: "ROLLBACK undoes uncommitted changes in a transaction." },
            { question: "What does ACID stand for?", options: ["Atomicity, Consistency, Isolation, Durability", "Access, Control, Insert, Delete", "Add, Create, Index, Drop", "Automatic, Common, Internal, Data"], answer: "Atomicity, Consistency, Isolation, Durability", explanation: "ACID describes four important transaction properties." },
            { question: "Which command reverses changes made after a savepoint?", options: ["COMMIT", "ROLLBACK TO SAVEPOINT", "DROP TABLE", "DELETE"], answer: "ROLLBACK TO SAVEPOINT", explanation: "It reverses changes after the specified savepoint." }
        ]
    },
    {
        title: "Triggers",
        description: "Automatically execute SQL logic when database events occur.",
        explanation: [
            { heading: "1. What is a Trigger?", content: "A trigger is a database object that automatically executes when a specified event occurs on a table." },
            { heading: "2. BEFORE Trigger", content: "A BEFORE trigger executes before the associated INSERT, UPDATE or DELETE operation." },
            { heading: "3. AFTER Trigger", content: "An AFTER trigger executes after the associated operation." },
            { heading: "4. OLD and NEW", content: "In MySQL triggers, OLD refers to previous row values and NEW refers to new row values where applicable." },
            { heading: "5. Trigger Events", content: "Triggers can be defined for INSERT, UPDATE and DELETE events." },
            { heading: "6. Trigger Uses", content: "Triggers can maintain audit information or perform automatic related actions. They should be designed carefully to avoid unexpected side effects." }
        ],
        syntax: `CREATE TRIGGER trigger_name
AFTER INSERT ON table_name
FOR EACH ROW
BEGIN
    -- SQL statements
END;`,
        example: `CREATE TABLE employee_log (
    message VARCHAR(200)
);

DELIMITER //

CREATE TRIGGER after_employee_insert
AFTER INSERT ON employees
FOR EACH ROW
BEGIN
    INSERT INTO employee_log(message)
    VALUES (
        CONCAT('New employee: ', NEW.name)
    );
END //

DELIMITER ;`,
        output: `After inserting an employee:

employee_log
-------------------------
New employee: Ravi`,
        realWorld: "An application can use triggers to record changes to employee or product records in an audit table.",
        keyPoints: [
            "Triggers execute automatically.",
            "BEFORE triggers run before the table event.",
            "AFTER triggers run after the table event.",
            "OLD refers to previous row values.",
            "NEW refers to new row values where available.",
            "MySQL supports INSERT, UPDATE and DELETE triggers."
        ],
        practice: [
            {
                question: "Create an AFTER INSERT trigger to record a new student.",
                code: `DELIMITER //

CREATE TRIGGER student_insert_log
AFTER INSERT ON students
FOR EACH ROW
BEGIN
    INSERT INTO student_log(message)
    VALUES (CONCAT('Added: ', NEW.student_name));
END //

DELIMITER ;`,
                output: `A log entry is added after a student is inserted.`
            },
            {
                question: "Create a BEFORE UPDATE trigger example.",
                code: `DELIMITER //

CREATE TRIGGER before_salary_update
BEFORE UPDATE ON employees
FOR EACH ROW
BEGIN
    IF NEW.salary < 0 THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Salary cannot be negative';
    END IF;
END //

DELIMITER ;`,
                output: `An update with a negative salary is rejected.`
            }
        ],
        questions: [
            { question: "What is a trigger?", options: ["A query result", "An automatically executed database action", "A database name", "A user-defined table"], answer: "An automatically executed database action", explanation: "A trigger executes automatically when its specified table event occurs." },
            { question: "Which keyword refers to new row values in a MySQL trigger?", options: ["OLD", "NEW", "CURRENT", "NEXT"], answer: "NEW", explanation: "NEW refers to the new row values in applicable trigger events." },
            { question: "Which trigger runs before an INSERT operation?", options: ["AFTER INSERT", "BEFORE INSERT", "AFTER SELECT", "BEFORE SELECT"], answer: "BEFORE INSERT", explanation: "A BEFORE INSERT trigger runs before the row is inserted." }
        ]
    },
    {
        title: "Database Normalization",
        description: "Organize relational tables to reduce duplication and improve data consistency.",
        explanation: [
            { heading: "1. What is Normalization?", content: "Normalization organizes database tables to reduce unnecessary duplication and improve data consistency." },
            { heading: "2. First Normal Form (1NF)", content: "Each column must contain atomic values. Repeating groups and multiple values in one cell should be avoided." },
            { heading: "3. Second Normal Form (2NF)", content: "A table must satisfy 1NF, and every non-key attribute must depend on the whole candidate key. This removes partial dependencies on composite keys." },
            { heading: "4. Partial Dependency", content: "A partial dependency occurs when a non-key attribute depends on only part of a composite candidate key instead of the entire key." },
            { heading: "5. Third Normal Form (3NF)", content: "A table must satisfy 2NF and non-key attributes must not depend transitively on candidate keys." },
            { heading: "6. Transitive Dependency", content: "A transitive dependency occurs when a non-key attribute depends on another non-key attribute instead of directly depending on a candidate key." },
            { heading: "7. Benefits", content: "Normalization reduces insertion, update and deletion anomalies. Some applications use controlled denormalization for performance." }
        ],
        syntax: `-- Separate department information

CREATE TABLE departments (
    department_id INT PRIMARY KEY,
    department_name VARCHAR(100)
);

CREATE TABLE employees (
    employee_id INT PRIMARY KEY,
    employee_name VARCHAR(100),
    department_id INT,
    FOREIGN KEY (department_id)
        REFERENCES departments(department_id)
);`,
        example: `-- Retrieve employee and department information

SELECT
    e.employee_name,
    d.department_name
FROM employees e
JOIN departments d
    ON e.department_id = d.department_id;`,
        output: `employee_name | department_name
--------------|----------------
Ravi          | IT
Basha         | HR
Arun          | IT`,
        realWorld: "An employee management system stores department information separately so department details do not need to be repeated for every employee.",
        keyPoints: [
            "Normalization organizes relational data.",
            "1NF requires atomic values.",
            "2NF removes partial dependency on a candidate key.",
            "3NF addresses transitive dependencies.",
            "Partial dependency occurs when an attribute depends on only part of a composite candidate key.",
            "Transitive dependency occurs when a non-key attribute depends on another non-key attribute.",
            "Functional dependency describes attribute relationships.",
            "Normalization reduces data anomalies."
        ],
        practice: [
            {
                question: "Separate department information from employee records.",
                code: `CREATE TABLE departments (
    department_id INT PRIMARY KEY,
    department_name VARCHAR(100)
);

CREATE TABLE employees (
    employee_id INT PRIMARY KEY,
    employee_name VARCHAR(100),
    department_id INT,
    FOREIGN KEY (department_id)
        REFERENCES departments(department_id)
);`,
                output: `Two related tables created.`
            },
            {
                question: "Retrieve employee and department details after normalization.",
                code: `SELECT
    e.employee_name,
    d.department_name
FROM employees e
JOIN departments d
    ON e.department_id = d.department_id;`,
                output: `Employee details displayed with department names.`
            },
            {
                question: "Identify a partial dependency example.",
                code: `-- Composite key: student_id, course_id
-- student_name depends only on student_id.

CREATE TABLE student_courses (
    student_id INT,
    course_id INT,
    student_name VARCHAR(100),
    course_name VARCHAR(100),
    PRIMARY KEY (student_id, course_id)
);

-- A better design separates student details
-- from course enrollment details.`,
                output: `Student details can be stored separately
to remove partial dependency.`
            }
        ],
        questions: [
            { question: "What is the main goal of normalization?", options: ["Increase duplication", "Reduce unnecessary duplication", "Delete relationships", "Remove primary keys"], answer: "Reduce unnecessary duplication", explanation: "Normalization organizes data to reduce redundancy and improve consistency." },
            { question: "Which normal form requires atomic values?", options: ["1NF", "2NF", "3NF", "4NF"], answer: "1NF", explanation: "First Normal Form requires atomic values and no repeating groups." },
            { question: "Which normal form addresses transitive dependencies?", options: ["1NF", "2NF", "3NF", "None"], answer: "3NF", explanation: "Third Normal Form addresses transitive dependencies of non-key attributes." }
        ]
    },
    {
        title: "Query Optimization and EXPLAIN",
        description: "Understand query execution plans and improve database query performance.",
        explanation: [
            { heading: "1. What is Query Optimization?", content: "Query optimization is the process of choosing an efficient way to execute a SQL query." },
            { heading: "2. EXPLAIN", content: "EXPLAIN displays information about how the database plans to execute a SELECT query." },
            { heading: "3. type", content: "The type field describes the table access method, such as ALL, index, range or ref. ALL generally indicates a full table scan." },
            { heading: "4. key", content: "The key field identifies the index selected by the database. NULL generally means no index was selected." },
            { heading: "5. rows", content: "The rows field estimates how many rows the database may need to examine." },
            { heading: "6. Extra", content: "The Extra field provides additional execution details, such as Using where, Using filesort or Using temporary." },
            { heading: "7. Optimization Techniques", content: "Select only required columns, create suitable indexes, use efficient joins and filters, and measure performance before and after changes." }
        ],
        syntax: `-- Inspect the execution plan

EXPLAIN
SELECT
    employee_id,
    name,
    salary
FROM employees
WHERE department_id = 10;

-- Create an index

CREATE INDEX idx_department
ON employees(department_id);

-- Inspect the plan again

EXPLAIN
SELECT name
FROM employees
WHERE department_id = 10;`,
        example: `EXPLAIN
SELECT
    e.name,
    d.department_name
FROM employees e
JOIN departments d
    ON e.department_id = d.department_id
WHERE e.salary > 40000;`,
        output: `EXPLAIN displays an execution plan.

Important fields:

type  - Table access method
key   - Selected index
rows  - Estimated rows examined
Extra - Additional execution information

The actual plan depends on the database,
indexes, table statistics and query.`,
        realWorld: "Large business applications analyze query plans to identify slow database operations and improve reporting and search performance.",
        keyPoints: [
            "Query optimization improves execution efficiency.",
            "EXPLAIN displays a query execution plan.",
            "The type field describes how a table is accessed.",
            "The key field identifies the index selected by the optimizer.",
            "The rows field estimates the number of rows examined.",
            "The Extra field provides additional execution information.",
            "Indexes can improve suitable searches.",
            "Avoid retrieving unnecessary columns.",
            "Measure query performance before and after changes."
        ],
        practice: [
            {
                question: "Display the execution plan for an employee query.",
                code: `EXPLAIN
SELECT *
FROM employees
WHERE department_id = 10;`,
                output: `The database displays its execution plan.`
            },
            {
                question: "Create an index for department searches.",
                code: `CREATE INDEX idx_employee_department
ON employees(department_id);

EXPLAIN
SELECT name
FROM employees
WHERE department_id = 10;`,
                output: `Index created.
EXPLAIN displays the query plan selected by the database.`
            },
            {
                question: "Retrieve only required columns instead of using SELECT *.",
                code: `SELECT
    employee_id,
    name,
    salary
FROM employees
WHERE department_id = 10;`,
                output: `Only employee_id, name and salary are retrieved.`
            }
        ],
        questions: [
            { question: "Which command helps inspect a query execution plan?", options: ["DESCRIBE DATABASE", "EXPLAIN", "SHOW USERS", "COMMIT"], answer: "EXPLAIN", explanation: "EXPLAIN displays information about the planned execution of a query." },
            { question: "Why should you avoid SELECT * when not all columns are needed?", options: ["It deletes columns", "It retrieves unnecessary data", "It creates an index", "It changes the table"], answer: "It retrieves unnecessary data", explanation: "Selecting only required columns can reduce unnecessary data retrieval." },
            { question: "What should you use to verify whether an optimization helped?", options: ["Guessing", "Execution plans and measurements", "Renaming the table", "Deleting indexes"], answer: "Execution plans and measurements", explanation: "Measure query behavior and compare execution plans to evaluate improvements." }
        ]
    },
    {
        title: "Advanced Grouping and Reporting",
        description: "Generate detailed reports using ROLLUP, GROUPING and conditional aggregates.",
        explanation: [
            { heading: "1. Advanced Grouping", content: "Advanced grouping techniques create reports with subtotals and totals across multiple dimensions." },
            { heading: "2. ROLLUP", content: "ROLLUP creates hierarchical subtotals and a grand total based on the order of columns in GROUP BY." },
            { heading: "3. GROUPING()", content: "GROUPING() identifies whether a NULL in a ROLLUP result represents a generated subtotal or an actual NULL value." },
            { heading: "4. Conditional Aggregation", content: "Conditional aggregation uses expressions such as SUM(CASE WHEN ... THEN ... END) to calculate separate totals." },
            { heading: "5. Multiple Aggregates", content: "A report can use COUNT(), SUM(), AVG(), MIN() and MAX() together." },
            { heading: "6. Reporting Uses", content: "Grouping techniques are useful for sales summaries, department reports and business dashboards." }
        ],
        syntax: `-- Department totals and grand total

SELECT
    department_id,
    SUM(salary) AS total_salary,
    GROUPING(department_id) AS is_grand_total
FROM employees
GROUP BY department_id WITH ROLLUP;

-- Conditional aggregation

SELECT
    SUM(CASE
        WHEN status = 'Active' THEN 1
        ELSE 0
    END) AS active_count,
    SUM(CASE
        WHEN status = 'Inactive' THEN 1
        ELSE 0
    END) AS inactive_count
FROM students;`,
        example: `SELECT
    department_id,
    COUNT(*) AS employee_count,
    SUM(salary) AS total_salary,
    AVG(salary) AS average_salary,
    GROUPING(department_id) AS is_total
FROM employees
GROUP BY department_id WITH ROLLUP;`,
        output: `department_id | employee_count | total_salary | average_salary | is_total
--------------|----------------|--------------|----------------|---------
10            | 2              | 110000       | 55000          | 0
20            | 1              | 45000        | 45000          | 0
NULL          | 3              | 155000       | 51666.67       | 1

is_total = 0: Department row
is_total = 1: Grand total row`,
        realWorld: "Management dashboards use advanced grouping to display department totals, company-wide totals and category-based reports.",
        keyPoints: [
            "ROLLUP creates subtotals and grand totals.",
            "The order of GROUP BY columns matters with ROLLUP.",
            "GROUPING() identifies generated subtotal and total rows.",
            "CASE can be used inside aggregate functions.",
            "Multiple aggregate functions can be used together.",
            "Advanced grouping supports reporting and analytics."
        ],
        practice: [
            {
                question: "Display total salary for each department and a grand total.",
                code: `SELECT
    department_id,
    SUM(salary) AS total_salary
FROM employees
GROUP BY department_id WITH ROLLUP;`,
                output: `Department totals followed by a grand total.`
            },
            {
                question: "Count active and inactive students using conditional aggregation.",
                code: `SELECT
    SUM(CASE
        WHEN status = 'Active' THEN 1
        ELSE 0
    END) AS active_students,
    SUM(CASE
        WHEN status = 'Inactive' THEN 1
        ELSE 0
    END) AS inactive_students
FROM students;`,
                output: `active_students | inactive_students
----------------|------------------
5               | 2`
            },
            {
                question: "Identify the grand total row using GROUPING().",
                code: `SELECT
    department_id,
    SUM(salary) AS total_salary,
    GROUPING(department_id) AS is_total
FROM employees
GROUP BY department_id WITH ROLLUP;`,
                output: `Department rows have is_total = 0.
The grand total row has is_total = 1.`
            }
        ],
        questions: [
            { question: "What does ROLLUP provide?", options: ["Only individual rows", "Subtotals and grand totals", "Only duplicate records", "Table deletion"], answer: "Subtotals and grand totals", explanation: "ROLLUP creates hierarchical subtotals and a grand total." },
            { question: "Which expression is useful for conditional aggregation?", options: ["CASE", "DROP", "ALTER", "TRUNCATE"], answer: "CASE", explanation: "CASE allows aggregate functions to calculate values based on conditions." },
            { question: "Which function helps identify ROLLUP-generated grouping rows?", options: ["GROUPING()", "COUNT()", "LOWER()", "ROUND()"], answer: "GROUPING()", explanation: "GROUPING() identifies whether a column was aggregated into a subtotal or total row." }
        ]
    }
];

function SQLAdvanced() {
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

    useEffect(() => {
        let isMounted = true;

        const fetchProgress = async () => {
            try {
                const token = localStorage.getItem("accessToken");
                if (!token) return;

                const response = await API.get("learning/progress/", {
                    params: { subject: "SQL", level: "Advanced" },
                    headers: { Authorization: `Bearer ${token}` }
                });

                if (!isMounted) return;

                const completed = response.data
                    .filter(item => item.is_completed)
                    .map(item => {
                        const match = (item.topic_key || "").match(
                            /^sql-advanced-(\d+)$/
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
                    "Error loading SQL Advanced progress:",
                    error.response?.data || error.message
                );
            } finally {
                if (isMounted) setLoadingProgress(false);
            }
        };

        fetchProgress();

        return () => {
            isMounted = false;
        };
    }, []);

    const saveLessonCompletion = async (topicIndex = activeTopic) => {
        if (completedTopics.includes(topicIndex)) return true;

        const token = localStorage.getItem("accessToken");

        if (!token) {
            navigate("/login");
            return false;
        }

        try {
            setSavingProgress(true);

            await API.post(
                "learning/progress/",
                {
                    subject: "SQL",
                    level: "Advanced",
                    topic_key: `sql-advanced-${topicIndex + 1}`,
                    topic_title: topics[topicIndex].title,
                    is_completed: true
                },
                {
                    headers: { Authorization: `Bearer ${token}` }
                }
            );

            setCompletedTopics(previous =>
                [...new Set([...previous, topicIndex])]
            );

            return true;
        } catch (error) {
            console.error(
                "Error saving SQL lesson progress:",
                error.response?.data || error.message
            );
            return false;
        } finally {
            setSavingProgress(false);
        }
    };

    const markCompleted = async () => {
        if (
            completedTopics.includes(activeTopic) ||
            savingProgress ||
            savingQuiz ||
            loadingProgress
        ) return;

        const saved = await saveLessonCompletion(activeTopic);

        if (!saved) {
            alert("Unable to save lesson progress. Please try again.");
        }
    };

    const resetLessonQuiz = () => {
        setSelectedAnswers({});
        setQuizSubmitted(false);
        setSavingQuiz(false);
        setQuizSaved(false);
        setQuizSaveError("");
        setAutoCompletionError("");
    };

    const changeTopic = index => {
        if (index < 0 || index >= topics.length) return;

        setActiveTopic(index);
        resetLessonQuiz();
    };

    const goNext = () => {
        if (activeTopic < topics.length - 1) {
            changeTopic(activeTopic + 1);
        }
    };

    const goPrevious = () => {
        if (activeTopic > 0) {
            changeTopic(activeTopic - 1);
        }
    };

    const score = topic.questions.filter(
        (item, index) => selectedAnswers[index] === item.answer
    ).length;

    const percentage = Math.round(
        (score / topic.questions.length) * 100
    );

    const submitQuiz = async () => {
        if (
            Object.keys(selectedAnswers).length !== topic.questions.length ||
            savingQuiz ||
            savingProgress ||
            (quizSubmitted && !quizSaveError)
        ) return;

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
                    level: "Advanced",
                    quiz_name: `${topic.title} Knowledge Check`,
                    score,
                    total_questions: topic.questions.length,
                    percentage
                },
                {
                    headers: { Authorization: `Bearer ${token}` }
                }
            );

            setQuizSaved(true);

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

    return (
        <div className="beginner-container">
            <nav className="beginner-navbar">
                <h2>InterviewMate</h2>
                <button onClick={() => navigate("/learning/sql")}>
                    Back to SQL Course
                </button>
            </nav>

            <div className="beginner-header">
                <div>
                    <span className="beginner-tag">
                        SQL LEARNING PATH
                    </span>
                    <h1>SQL Advanced Course 🚀</h1>
                    <p>
                        Master advanced SQL concepts, window functions,
                        transactions, triggers and query optimization.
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
            </div>

            <div className="beginner-layout">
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
                        <p>Take the SQL Advanced assessment.</p>

                        <button
                            onClick={() =>
                                navigate("/learning/sql/advanced/quiz")
                            }
                        >
                            Start Advanced Quiz
                        </button>

                        <button
                            onClick={() =>
                                navigate("/learning/sql/advanced/editor")
                            }
                        >
                            Open SQL Editor
                        </button>
                    </div>
                </aside>

                <main className="beginner-lesson">
                    <span className="lesson-label">
                        LESSON {activeTopic + 1} OF {topics.length}
                    </span>

                    <h1>{topic.title}</h1>
                    <p className="lesson-description">
                        {topic.description}
                    </p>

                    <div className="lesson-section">
                        <h2>📖 Detailed Explanation</h2>

                        {topic.explanation.map((item, index) => (
                            <div key={index}>
                                <h3>{item.heading}</h3>
                                <p>{item.content}</p>
                            </div>
                        ))}
                    </div>

                    <div className="lesson-section">
                        <h2>📝 Syntax</h2>
                        <pre><code>{topic.syntax}</code></pre>
                    </div>

                    <div className="lesson-section">
                        <h2>💻 Practical SQL Example</h2>
                        <pre><code>{topic.example}</code></pre>
                    </div>

                    <div className="lesson-section">
                        <h2>🖥️ Expected Output</h2>
                        <pre><code>{topic.output}</code></pre>
                    </div>

                    <div className="lesson-section real-world-section">
                        <h2>🌍 Real-World Application</h2>
                        <p>{topic.realWorld}</p>
                    </div>

                    <div className="lesson-section">
                        <h2>⭐ Important Key Points</h2>
                        <ul>
                            {topic.keyPoints.map((point, index) => (
                                <li key={index}>{point}</li>
                            ))}
                        </ul>
                    </div>

                    <div className="lesson-section">
                        <h2>🎯 Practice Programs</h2>

                        {topic.practice.map((item, index) => (
                            <div key={index}>
                                <h3>Practice {index + 1}</h3>
                                <p>{item.question}</p>
                                <pre><code>{item.code}</code></pre>

                                <details>
                                    <summary>Show expected output</summary>
                                    <pre><code>{item.output}</code></pre>
                                </details>
                            </div>
                        ))}
                    </div>

                    <div className="lesson-section">
                        <h2>🧠 Knowledge Check</h2>
                        <p>
                            Answer all questions and submit to see your score.
                        </p>

                        <p>
                            Questions answered:{" "}
                            {Object.keys(selectedAnswers).length}
                            {" / "}
                            {topic.questions.length}
                        </p>

                        {topic.questions.map((item, index) => (
                            <div
                                key={index}
                                className="knowledge-question"
                                style={{
                                    padding: "18px",
                                    marginBottom: "20px",
                                    borderRadius: "10px",
                                    border: "1px solid #334155"
                                }}
                            >
                                <h3>
                                    {index + 1}. {item.question}
                                </h3>

                                {item.options.map((option, optionIndex) => {
                                    const isCorrect =
                                        option === item.answer;

                                    const isSelected =
                                        selectedAnswers[index] === option;

                                    let background = "#172238";
                                    let border = "1px solid #334155";

                                    if (quizSubmitted && isCorrect) {
                                        background = "#14532d";
                                        border = "2px solid #22c55e";
                                    } else if (
                                        quizSubmitted &&
                                        isSelected &&
                                        !isCorrect
                                    ) {
                                        background = "#7f1d1d";
                                        border = "2px solid #ef4444";
                                    } else if (isSelected) {
                                        background = "#3730a3";
                                        border = "2px solid #818cf8";
                                    }

                                    return (
                                        <label
                                            key={optionIndex}
                                            style={{
                                                display: "block",
                                                padding: "12px",
                                                margin: "8px 0",
                                                borderRadius: "8px",
                                                cursor: quizSubmitted
                                                    ? "default"
                                                    : "pointer",
                                                border,
                                                background
                                            }}
                                        >
                                            <input
                                                type="radio"
                                                name={`question-${activeTopic}-${index}`}
                                                value={option}
                                                checked={isSelected}
                                                disabled={quizSubmitted}
                                                onChange={() =>
                                                    setSelectedAnswers(previous => ({
                                                        ...previous,
                                                        [index]: option
                                                    }))
                                                }
                                            />

                                            {" "}
                                            {String.fromCharCode(65 + optionIndex)}.
                                            {" "}
                                            {option}

                                            {quizSubmitted && isCorrect && (
                                                <strong> ✓ Correct</strong>
                                            )}

                                            {quizSubmitted &&
                                                isSelected &&
                                                !isCorrect && (
                                                    <strong> ✗ Incorrect</strong>
                                                )}
                                        </label>
                                    );
                                })}

                                {quizSubmitted && (
                                    <div
                                        style={{
                                            marginTop: "15px",
                                            padding: "12px",
                                            borderRadius: "8px",
                                            background: "#0f172a"
                                        }}
                                    >
                                        <p>
                                            <strong>
                                                {selectedAnswers[index] === item.answer
                                                    ? "✓ Correct Answer!"
                                                    : "✗ Incorrect Answer"}
                                            </strong>
                                        </p>

                                        <p>
                                            <strong>Correct Answer:</strong>{" "}
                                            {item.answer}
                                        </p>

                                        <p>{item.explanation}</p>
                                    </div>
                                )}
                            </div>
                        ))}

                        {!quizSubmitted ? (
                            <button
                                onClick={submitQuiz}
                                disabled={
                                    Object.keys(selectedAnswers).length !==
                                        topic.questions.length ||
                                    savingQuiz ||
                                    savingProgress
                                }
                            >
                                {savingQuiz
                                    ? "Saving Quiz..."
                                    : "Submit Answers"}
                            </button>
                        ) : (
                            <div style={{ marginTop: "20px" }}>
                                <h3>
                                    Your Score: {score} / {topic.questions.length}
                                </h3>

                                <h3>Percentage: {percentage}%</h3>

                                <p>
                                    {score === topic.questions.length
                                        ? "Excellent! Perfect score. 🎉"
                                        : score >= topic.questions.length / 2
                                            ? "Good work! Keep practising. 👍"
                                            : "Keep learning and try again. 💪"}
                                </p>

                                {percentage >= 70 ? (
                                    <p
                                        style={{
                                            color: "#22c55e",
                                            fontWeight: "bold"
                                        }}
                                    >
                                        🎯 You passed! Required score: 70%
                                    </p>
                                ) : (
                                    <p style={{ color: "#f59e0b" }}>
                                        You need at least 70% to complete this lesson.
                                    </p>
                                )}

                                {savingQuiz && (
                                    <p>Saving your quiz result...</p>
                                )}

                                {quizSaved && (
                                    <p style={{ color: "#22c55e" }}>
                                        ✓ Quiz result saved successfully!
                                    </p>
                                )}

                                {quizSaved &&
                                    percentage >= 70 &&
                                    completedTopics.includes(activeTopic) && (
                                        <p
                                            style={{
                                                color: "#22c55e",
                                                fontWeight: "bold"
                                            }}
                                        >
                                            🎉 Congratulations! Lesson completed automatically!
                                        </p>
                                    )}

                                {quizSaveError && (
                                    <div>
                                        <p style={{ color: "#ef4444" }}>
                                            {quizSaveError}
                                        </p>

                                        <button
                                            onClick={submitQuiz}
                                            disabled={savingQuiz || savingProgress}
                                        >
                                            {savingQuiz
                                                ? "Retrying..."
                                                : "Retry Saving Quiz Result"}
                                        </button>
                                    </div>
                                )}

                                {autoCompletionError && (
                                    <div>
                                        <p style={{ color: "#ef4444" }}>
                                            {autoCompletionError}
                                        </p>

                                        <button
                                            onClick={retryLessonCompletion}
                                            disabled={savingProgress || savingQuiz}
                                        >
                                            {savingProgress
                                                ? "Saving..."
                                                : "Retry Lesson Completion"}
                                        </button>
                                    </div>
                                )}

                                <button
                                    onClick={resetLessonQuiz}
                                    disabled={savingQuiz || savingProgress}
                                    style={{ marginTop: "12px" }}
                                >
                                    ↻ Retake Quiz
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="lesson-actions">
                        <button
                            className="previous-btn"
                            onClick={goPrevious}
                            disabled={activeTopic === 0}
                        >
                            ← Previous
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
                            {savingProgress
                                ? "Saving..."
                                : completedTopics.includes(activeTopic)
                                    ? "✓ Completed"
                                    : "Mark as Completed"}
                        </button>

                        <button
                            className="next-btn"
                            onClick={goNext}
                            disabled={activeTopic === topics.length - 1}
                        >
                            Next Lesson →
                        </button>
                    </div>
                </main>
            </div>
        </div>
    );
}

export default SQLAdvanced;
