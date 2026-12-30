
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const topics = [
    {
        title: "Advanced Test Design Techniques",
        description: "Learn systematic techniques to design effective test cases and improve testing coverage.",
        explanation: [
            { heading: "1. What are Test Design Techniques?", content: "Test design techniques are structured methods used to create effective test cases and identify defects efficiently." },
            { heading: "2. Black Box Testing", content: "Black box testing verifies application functionality without examining its internal source code." },
            { heading: "3. White Box Testing", content: "White box testing examines internal code structure, logic, conditions and execution paths." },
            { heading: "4. Grey Box Testing", content: "Grey box testing combines black box and white box approaches. The tester has partial knowledge of the internal system." },
            { heading: "5. Decision Table Testing", content: "Decision table testing checks combinations of conditions and their corresponding actions." },
            { heading: "6. State Transition Testing", content: "State transition testing verifies how an application behaves when moving from one state to another." },
            { heading: "7. Use Case Testing", content: "Use case testing verifies complete user workflows from the user's perspective." }
        ],
        syntax: `Test Design Techniques:

Black Box Testing
    - Functional behavior

White Box Testing
    - Internal code logic

Grey Box Testing
    - Partial internal knowledge

Decision Table
    - Conditions and actions

State Transition
    - States and transitions

Use Case Testing
    - Complete user workflows`,
        example: `Example: ATM Application

Black Box:
Verify cash withdrawal using valid details.

White Box:
Check the internal withdrawal calculation.

Grey Box:
Verify withdrawal using knowledge of
account balance and transaction limits.

Decision Table:
Check combinations of valid PIN,
sufficient balance and withdrawal limit.

State Transition:
Card inserted → PIN entered → Account accessed.

Use Case:
Complete ATM cash withdrawal workflow.`,
        output: `Test Design Techniques identified:
Black Box Testing
White Box Testing
Grey Box Testing
Decision Table Testing
State Transition Testing
Use Case Testing`,
        realWorld: "A banking QA team uses decision tables to test transaction conditions and state transition testing to verify ATM and payment workflows.",
        keyPoints: [
            "Test design techniques improve test effectiveness.",
            "Black box testing checks external behavior.",
            "White box testing examines internal code.",
            "Grey box testing combines both approaches.",
            "Decision tables test condition combinations.",
            "State transition testing checks state changes.",
            "Use case testing checks complete workflows."
        ],
        practice: [
            {
                question: "Identify the appropriate testing technique for each situation.",
                code: `1. Test application without seeing source code.
2. Check internal code branches.
3. Test combinations of account conditions.
4. Verify login states and logout transitions.
5. Test a complete purchase workflow.`,
                output: `1. Black Box Testing
2. White Box Testing
3. Decision Table Testing
4. State Transition Testing
5. Use Case Testing`
            },
            {
                question: "Create a simple decision table for login.",
                code: `Conditions:
Username Valid: Yes / No
Password Valid: Yes / No

Actions:
Both valid → Login Success
Any invalid → Login Failed`,
                output: `Valid username + Valid password = Success
Valid username + Invalid password = Failure
Invalid username + Valid password = Failure
Invalid username + Invalid password = Failure`
            }
        ],
        questions: [
            { question: "Which testing technique checks application behavior without examining source code?", options: ["White Box Testing", "Black Box Testing", "Code Review", "Unit Testing"], answer: "Black Box Testing", explanation: "Black box testing verifies external functionality without requiring knowledge of internal code." },
            { question: "Which testing technique examines internal code structure?", options: ["Black Box Testing", "White Box Testing", "Acceptance Testing", "Usability Testing"], answer: "White Box Testing", explanation: "White box testing examines internal logic, branches, conditions and code paths." },
            { question: "Which technique tests combinations of conditions and actions?", options: ["Decision Table Testing", "Smoke Testing", "Retesting", "Beta Testing"], answer: "Decision Table Testing", explanation: "Decision tables organize condition combinations and their corresponding expected actions." },
            { question: "Which technique verifies changes between application states?", options: ["State Transition Testing", "Load Testing", "Performance Testing", "Installation Testing"], answer: "State Transition Testing", explanation: "State transition testing checks how an application behaves when it moves between different states." },
            { question: "What does Grey Box Testing combine?", options: ["Manual and automation only", "Black box and white box approaches", "Smoke and sanity only", "Unit and acceptance only"], answer: "Black box and white box approaches", explanation: "Grey box testing uses partial knowledge of the internal system while testing external behavior." }
        ]
    },
    {
        title: "Boundary Value Analysis and Equivalence Partitioning",
        description: "Learn how to reduce test cases while identifying defects around input boundaries and data groups.",
        explanation: [
            { heading: "1. Equivalence Partitioning", content: "Equivalence Partitioning divides input data into groups expected to behave similarly. A representative value from each group can be tested." },
            { heading: "2. Valid Equivalence Class", content: "A valid equivalence class contains inputs that should be accepted by the application." },
            { heading: "3. Invalid Equivalence Class", content: "An invalid equivalence class contains inputs that should be rejected by the application." },
            { heading: "4. Boundary Value Analysis", content: "Boundary Value Analysis focuses on values at the edges of an allowed input range because defects commonly occur near boundaries." },
            { heading: "5. Boundary Values", content: "For a range from 18 to 60, important boundary values include 17, 18, 19, 59, 60 and 61." },
            { heading: "6. Why These Techniques Matter", content: "These techniques help reduce unnecessary test cases while improving the chances of finding input validation defects." }
        ],
        syntax: `Example: Age must be between 18 and 60.

Equivalence Classes:

Invalid: Age < 18
Valid:   Age >= 18 and Age <= 60
Invalid: Age > 60

Boundary Values:

17, 18, 19
59, 60, 61`,
        example: `Requirement:
A user must be between 18 and 60 years old.

Test Data:

Age 17 → Invalid
Age 18 → Valid
Age 19 → Valid
Age 40 → Valid
Age 59 → Valid
Age 60 → Valid
Age 61 → Invalid`,
        output: `Boundary Test Results:

17 → REJECT
18 → ACCEPT
19 → ACCEPT
59 → ACCEPT
60 → ACCEPT
61 → REJECT`,
        realWorld: "An insurance application may accept customers only within a specified age range. Boundary testing checks values immediately below, at and above the permitted limits.",
        keyPoints: [
            "Equivalence Partitioning divides data into groups.",
            "Valid classes contain accepted values.",
            "Invalid classes contain rejected values.",
            "Boundary Value Analysis focuses on input limits.",
            "Test values below, at and above boundaries.",
            "These techniques reduce unnecessary test cases."
        ],
        practice: [
            {
                question: "Identify the boundary values when an application accepts marks from 35 to 100.",
                code: `Minimum: 35
Maximum: 100

Check:
Minimum - 1
Minimum
Minimum + 1
Maximum - 1
Maximum
Maximum + 1`,
                output: `34 → Invalid
35 → Valid
36 → Valid
99 → Valid
100 → Valid
101 → Invalid`
            },
            {
                question: "Identify valid and invalid equivalence classes for a password that requires 8 to 16 characters.",
                code: `Password length:
Less than 8
Between 8 and 16
Greater than 16`,
                output: `Invalid: Less than 8 characters
Valid: 8 to 16 characters
Invalid: Greater than 16 characters`
            }
        ],
        questions: [
            { question: "What is the main purpose of Equivalence Partitioning?", options: ["Divide input data into groups", "Test every possible input", "Check source code only", "Measure server speed"], answer: "Divide input data into groups", explanation: "Equivalence Partitioning divides inputs into groups expected to behave similarly." },
            { question: "Which technique focuses on values at input limits?", options: ["Smoke Testing", "Boundary Value Analysis", "Regression Testing", "Alpha Testing"], answer: "Boundary Value Analysis", explanation: "Boundary Value Analysis checks values around the minimum and maximum allowed limits." },
            { question: "An age range is 18 to 60. Which value should be rejected?", options: ["18", "30", "60", "61"], answer: "61", explanation: "The maximum allowed age is 60, so 61 is outside the valid range." },
            { question: "What is a valid equivalence class?", options: ["Inputs expected to be accepted", "Inputs that always crash", "Only empty inputs", "Inputs without requirements"], answer: "Inputs expected to be accepted", explanation: "A valid equivalence class contains data that should be accepted by the application." },
            { question: "For a range of 10 to 50, which value is immediately below the minimum boundary?", options: ["9", "10", "11", "50"], answer: "9", explanation: "The value 9 is immediately below the minimum allowed value of 10." }
        ]
    },
    {
        title: "Risk-Based Testing and Test Coverage",
        description: "Understand how to prioritize testing based on risk and measure how much of an application has been tested.",
        explanation: [
            { heading: "1. What is Risk-Based Testing?", content: "Risk-Based Testing prioritizes testing activities based on the likelihood and impact of potential failures." },
            { heading: "2. Risk Identification", content: "The team identifies features, components and workflows that could fail and affect users or business operations." },
            { heading: "3. Risk Assessment", content: "Risk assessment considers the probability of a failure and its possible impact." },
            { heading: "4. Risk Priority", content: "High-risk features receive more testing attention than low-risk features." },
            { heading: "5. What is Test Coverage?", content: "Test coverage measures how much of the requirements, functionality or code is covered by testing." },
            { heading: "6. Requirement Coverage", content: "Requirement coverage measures how many identified requirements have corresponding test cases." },
            { heading: "7. Test Coverage Percentage", content: "Coverage percentage can be calculated by dividing covered items by total identified items and multiplying by 100." },
            { heading: "8. Limitations of Coverage", content: "High coverage does not guarantee that an application is defect-free. The quality of test cases is also important." }
        ],
        syntax: `Risk Priority Example:

Risk = Probability × Impact

Example:
Probability = 4
Impact = 5

Risk Score = 20

Requirement Coverage:

(Covered Requirements / Total Requirements) × 100`,
        example: `Project: Banking Application

High Risk:
Money Transfer
Login Security

Medium Risk:
Account Statement

Low Risk:
Profile Theme

Coverage:
Total Requirements = 50
Covered Requirements = 40

Coverage = (40 / 50) × 100
         = 80%`,
        output: `Risk Score: 20
Requirement Coverage: 80%

Testing priority:
High Risk → First
Medium Risk → Next
Low Risk → Later`,
        realWorld: "A banking QA team prioritizes fund transfers, authentication and payment security because failures in these features can have significant business and customer impact.",
        keyPoints: [
            "Risk-Based Testing prioritizes important areas.",
            "Risk considers probability and impact.",
            "High-risk features receive more testing attention.",
            "Test coverage measures testing completeness.",
            "Requirement coverage checks tested requirements.",
            "Coverage percentage uses covered items divided by total items.",
            "High coverage does not guarantee defect-free software."
        ],
        practice: [
            {
                question: "Calculate requirement coverage when 45 out of 60 requirements are tested.",
                code: `Total Requirements = 60
Covered Requirements = 45

Coverage =
(Covered / Total) * 100`,
                output: `Coverage = (45 / 60) * 100
Coverage = 75%`
            },
            {
                question: "Calculate a risk score when probability is 3 and impact is 5.",
                code: `Probability = 3
Impact = 5

Risk Score = Probability * Impact`,
                output: `Risk Score = 3 * 5
Risk Score = 15`
            }
        ],
        questions: [
            { question: "What is the purpose of Risk-Based Testing?", options: ["Prioritize testing based on risk", "Avoid all testing", "Test only visual design", "Replace test cases"], answer: "Prioritize testing based on risk", explanation: "Risk-Based Testing directs more attention toward features with greater failure probability or impact." },
            { question: "Which two factors are commonly used in a basic risk score?", options: ["Color and size", "Probability and impact", "Name and address", "Time and font"], answer: "Probability and impact", explanation: "A simple risk score can be calculated by multiplying probability by impact." },
            { question: "What does test coverage measure?", options: ["How much of the identified scope is tested", "Developer salary", "Application download size", "Number of users only"], answer: "How much of the identified scope is tested", explanation: "Test coverage measures how much of the requirements, functionality or code has been covered." },
            { question: "If 30 out of 40 requirements are covered, what is the coverage percentage?", options: ["50%", "65%", "75%", "90%"], answer: "75%", explanation: "Coverage = (30 / 40) × 100 = 75%." },
            { question: "Does 100% test coverage guarantee defect-free software?", options: ["Yes, always", "No, test quality also matters", "Only for banking apps", "Only for small applications"], answer: "No, test quality also matters", explanation: "Coverage measures what was tested, but it does not prove that all defects have been found." }
        ]
    },
    {
        title: "Advanced Defect Management and Root Cause Analysis",
        description: "Learn defect prioritization, defect analysis, root cause investigation and defect prevention.",
        explanation: [
            { heading: "1. Defect Management", content: "Defect management is the process of identifying, recording, prioritizing, tracking and resolving software defects." },
            { heading: "2. Defect Severity", content: "Severity describes the impact a defect has on the application's functionality or users." },
            { heading: "3. Defect Priority", content: "Priority describes how urgently a defect should be fixed based on business needs." },
            { heading: "4. Defect Triage", content: "Defect triage is a review process where the team evaluates defects and decides their priority, ownership and next actions." },
            { heading: "5. Root Cause Analysis", content: "Root Cause Analysis investigates the underlying reason a defect occurred rather than only fixing its visible symptoms." },
            { heading: "6. Five Whys Technique", content: "The Five Whys technique repeatedly asks why a problem occurred to help identify its underlying cause." },
            { heading: "7. Defect Prevention", content: "Defect prevention uses better requirements, reviews, coding practices and testing processes to reduce future defects." }
        ],
        syntax: `Defect Management:

Identify Defect
      ↓
Report Defect
      ↓
Triage and Prioritize
      ↓
Assign to Developer
      ↓
Fix Defect
      ↓
Retest
      ↓
Verify and Close

Root Cause Analysis:
Ask Why repeatedly
to identify the underlying cause.`,
        example: `Defect:
Payment fails during checkout.

Five Whys:

Why 1: Payment request failed.
Why 2: Required payment data was missing.
Why 3: Data mapping was incorrect.
Why 4: The integration was not reviewed.
Why 5: The integration checklist was incomplete.

Possible Root Cause:
Insufficient integration review process.`,
        output: `Defect: Payment Failure
Investigation: Five Whys
Root Cause: Incomplete integration review
Action: Improve review checklist and add tests`,
        realWorld: "A payment platform investigates repeated transaction failures to identify the underlying integration issue and prevent similar failures in future releases.",
        keyPoints: [
            "Defect management tracks defects from discovery to closure.",
            "Severity measures impact.",
            "Priority measures urgency.",
            "Defect triage reviews and prioritizes defects.",
            "Root Cause Analysis finds underlying causes.",
            "Five Whys is a root cause investigation technique.",
            "Defect prevention improves future software quality."
        ],
        practice: [
            {
                question: "Prepare a defect report for a payment failure.",
                code: `Bug ID: BUG_PAY_001
Title: Payment fails during checkout

Steps:
1. Add product to cart.
2. Open checkout.
3. Enter valid payment details.
4. Click Pay.

Expected:
Payment should complete.

Actual:
Payment error appears.

Severity: High
Priority: High`,
                output: `Defect report prepared.
The issue needs investigation and assignment.`
            },
            {
                question: "Use the Five Whys technique to investigate a failed login.",
                code: `Problem: Login fails.

Why 1: Authentication failed.
Why 2: Password comparison failed.
Why 3: Incorrect password hashing was used.
Why 4: Authentication configuration was incorrect.
Why 5: Configuration review was missed.

Identify the possible root cause.`,
                output: `Possible Root Cause:
Incorrect authentication configuration and missing review.

Preventive Action:
Review authentication configuration and add relevant tests.`
            }
        ],
        questions: [
            { question: "What does defect severity describe?", options: ["Business urgency only", "Impact of the defect", "Developer experience", "Test execution time"], answer: "Impact of the defect", explanation: "Severity measures how seriously a defect affects the application or its users." },
            { question: "What does defect priority describe?", options: ["How urgently a defect should be fixed", "The color of a defect report", "The programming language", "The number of test cases"], answer: "How urgently a defect should be fixed", explanation: "Priority indicates the urgency of fixing a defect." },
            { question: "What happens during defect triage?", options: ["Defects are reviewed and prioritized", "All defects are deleted", "The application is redesigned", "Users are registered"], answer: "Defects are reviewed and prioritized", explanation: "Defect triage helps teams decide priority, ownership and next actions for reported defects." },
            { question: "What is the purpose of Root Cause Analysis?", options: ["Find the underlying reason for a problem", "Hide defects", "Increase application size", "Skip retesting"], answer: "Find the underlying reason for a problem", explanation: "Root Cause Analysis investigates why a problem happened so the team can prevent recurrence." },
            { question: "Which technique repeatedly asks why a problem occurred?", options: ["Five Whys", "Smoke Testing", "Boundary Testing", "Load Testing"], answer: "Five Whys", explanation: "Five Whys is a simple technique for investigating the underlying cause of a problem." }
        ]
    },
    {
        title: "API Testing and Database Testing",
        description: "Understand how to validate APIs, HTTP responses, data exchange and database operations.",
        explanation: [
            { heading: "1. What is API Testing?", content: "API testing verifies that application programming interfaces work correctly, return expected responses and handle different inputs." },
            { heading: "2. HTTP Methods", content: "GET retrieves data, POST creates data, PUT replaces or updates a resource, PATCH partially updates a resource and DELETE removes a resource." },
            { heading: "3. HTTP Status Codes", content: "Common responses include 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 403 Forbidden and 404 Not Found." },
            { heading: "4. Request and Response", content: "An API request contains information sent to a server. The response contains the server's result, including a status code and possibly response data." },
            { heading: "5. API Validation", content: "API testing checks response status, response body, headers, data types, validation rules and error handling." },
            { heading: "6. What is Database Testing?", content: "Database testing verifies data accuracy, integrity, consistency and correct database operations." },
            { heading: "7. SQL Validation", content: "Testers can use SELECT queries to verify stored records and check whether application operations update the database correctly." },
            { heading: "8. Data Integrity", content: "Data integrity ensures that stored data remains accurate, consistent and valid across operations." }
        ],
        syntax: `API Testing:

GET    → Retrieve data
POST   → Create data
PUT    → Replace or update data
PATCH  → Partially update data
DELETE → Remove data

Common Status Codes:

200 → OK
201 → Created
400 → Bad Request
401 → Unauthorized
403 → Forbidden
404 → Not Found

Database Validation:

SELECT * FROM students;`,
        example: `Example: Student API

Request:
GET /api/students/

Expected:
Status Code: 200

Response:
[
    {
        "id": 1,
        "name": "Basha"
    }
]

Database Check:
SELECT * FROM students
WHERE id = 1;

Expected:
Student record should exist.`,
        output: `API Status: 200 OK
Response: Student data returned
Database: Student record verified
Result: PASS (if actual data matches expectations)`,
        realWorld: "A learning platform tests its student APIs to verify that registration creates a record, student details can be retrieved and unauthorized users cannot access protected information.",
        keyPoints: [
            "API testing verifies communication between software components.",
            "GET retrieves data.",
            "POST creates data.",
            "PUT and PATCH update resources.",
            "DELETE removes resources.",
            "HTTP status codes describe request outcomes.",
            "Database testing checks stored data.",
            "SQL queries help validate database records.",
            "Data integrity keeps information accurate and consistent."
        ],
        practice: [
            {
                question: "Identify the correct HTTP method for each operation.",
                code: `1. Retrieve all students.
2. Create a new student.
3. Update a student's full record.
4. Partially update a student's email.
5. Delete a student.`,
                output: `1. GET
2. POST
3. PUT
4. PATCH
5. DELETE`
            },
            {
                question: "Write an SQL query to verify a student record with ID 5.",
                code: `SELECT *
FROM students
WHERE id = 5;`,
                output: `The query returns the student record with ID 5 if it exists.`
            }
        ],
        questions: [
            { question: "What is the main purpose of API testing?", options: ["Verify API requests and responses", "Design application logos", "Replace databases", "Create CSS styles"], answer: "Verify API requests and responses", explanation: "API testing validates endpoints, responses, status codes, data and error handling." },
            { question: "Which HTTP method is commonly used to retrieve data?", options: ["POST", "GET", "DELETE", "PATCH"], answer: "GET", explanation: "GET requests retrieve information from a server." },
            { question: "What does HTTP status code 201 mean?", options: ["Not Found", "Unauthorized", "Created", "Server Error"], answer: "Created", explanation: "201 Created indicates that a resource was successfully created." },
            { question: "Which status code indicates an unauthorized request?", options: ["200", "201", "401", "404"], answer: "401", explanation: "401 Unauthorized indicates that valid authentication credentials are missing or invalid." },
            { question: "What is the purpose of database testing?", options: ["Verify data accuracy and integrity", "Change webpage colors", "Test only browser design", "Create animations"], answer: "Verify data accuracy and integrity", explanation: "Database testing checks stored data, consistency, integrity and correct database operations." }
        ]
    },
    {
        title: "Automation Testing Concepts and CI/CD",
        description: "Learn automation testing fundamentals, automation frameworks, test execution and continuous integration.",
        explanation: [
            { heading: "1. What is Automation Testing?", content: "Automation testing uses scripts and tools to execute test cases and compare actual results with expected results." },
            { heading: "2. When to Automate?", content: "Automation is useful for repetitive tests, regression suites, data-driven testing and tests that need frequent execution." },
            { heading: "3. When Manual Testing is Better", content: "Manual testing is useful for exploratory testing, usability evaluation and situations requiring human judgment." },
            { heading: "4. Test Automation Framework", content: "An automation framework provides a structured approach for organizing test scripts, test data, execution and reporting." },
            { heading: "5. Data-Driven Testing", content: "Data-driven testing executes the same test logic using multiple input data sets and expected results." },
            { heading: "6. Continuous Integration", content: "Continuous Integration (CI) involves frequently integrating code changes into a shared repository and running automated checks." },
            { heading: "7. Continuous Delivery and Deployment", content: "Continuous Delivery keeps software ready for release. Continuous Deployment automatically releases qualifying changes to production." },
            { heading: "8. Automation in CI/CD", content: "Automated tests can run in a CI/CD pipeline to detect problems early and provide feedback before release." }
        ],
        syntax: `Automation Testing Flow:

Write Test Script
       ↓
Execute Test
       ↓
Compare Expected and Actual
       ↓
Generate Test Report

CI/CD Pipeline:

Code Changes
     ↓
Build
     ↓
Automated Tests
     ↓
Deployment`,
        example: `Example: Automated Login Test

Test Data:
Username: valid_user
Password: valid_password

Test Steps:
1. Open login page.
2. Enter username.
3. Enter password.
4. Click Login.
5. Verify dashboard appears.

Expected:
Dashboard should be displayed.

CI Pipeline:
Developer pushes code.
Automated tests execute.
Results are reviewed.
Successful build proceeds to deployment.`,
        output: `Automation Test: Executed
Expected Result: Dashboard displayed
Actual Result: Dashboard displayed
Status: PASS

CI Pipeline:
Build: Success
Automated Tests: Passed
Next Step: Deployment approval or configured release`,
        realWorld: "A software company runs automated regression tests whenever developers push changes. The pipeline reports failures early and helps the team maintain application quality.",
        keyPoints: [
            "Automation testing executes tests using scripts and tools.",
            "Repetitive regression tests are good automation candidates.",
            "Manual testing is useful for exploratory testing.",
            "Frameworks organize automation code and execution.",
            "Data-driven testing uses multiple input sets.",
            "CI integrates code changes frequently.",
            "CD supports reliable software delivery or deployment.",
            "Automated tests provide early feedback in CI/CD pipelines."
        ],
        practice: [
            {
                question: "Design a simple automation test flow for a login feature.",
                code: `Test Name: Login Automation

Steps:
1. Open application.
2. Enter username.
3. Enter password.
4. Click Login.
5. Verify dashboard.

Expected:
Dashboard should appear.

Actual:
Dashboard appears.

Status: PASS`,
                output: `Login Automation: PASS
Expected and actual results match.`
            },
            {
                question: "Identify the stages of a basic CI pipeline.",
                code: `1. Developer pushes code.
2. Application is built.
3. Automated tests execute.
4. Test results are generated.
5. Successful changes proceed to deployment.`,
                output: `Code Changes → Build → Automated Tests → Test Results → Deployment`
            }
        ],
        questions: [
            { question: "What is automation testing?", options: ["Executing tests using scripts and tools", "Testing only with paper documents", "Writing user manuals", "Designing application logos"], answer: "Executing tests using scripts and tools", explanation: "Automation testing uses scripts and tools to execute tests and validate results." },
            { question: "Which type of testing is a good candidate for automation?", options: ["Repeated regression testing", "One-time visual opinion", "Exploratory testing only", "Informal customer interviews"], answer: "Repeated regression testing", explanation: "Regression tests are often repeated after code changes, making them suitable for automation." },
            { question: "What does Continuous Integration mean?", options: ["Frequently integrating code changes and running checks", "Stopping all code changes", "Manually installing every test", "Removing source control"], answer: "Frequently integrating code changes and running checks", explanation: "CI helps integrate changes frequently and detect problems early through automated checks." },
            { question: "What is the purpose of an automation framework?", options: ["Organize test scripts, data and execution", "Replace all developers", "Create database passwords", "Design web page colors"], answer: "Organize test scripts, data and execution", explanation: "An automation framework provides a structured way to develop, execute and maintain automated tests." },
            { question: "What is data-driven testing?", options: ["Running the same test with multiple data sets", "Testing without input data", "Testing only database backups", "Testing one fixed screen"], answer: "Running the same test with multiple data sets", explanation: "Data-driven testing uses multiple input and expected-result combinations with the same test logic." }
        ]
    }
];

function SoftwareTestingAdvanced() {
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
                    params: {
                        subject: "Software Testing",
                        level: "Advanced"
                    },
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                if (!isMounted) return;

                const completed = response.data
                    .filter(item => item.is_completed)
                    .map(item => {
                        const match = (item.topic_key || "").match(
                            /^software-testing-advanced-(\d+)$/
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
                    "Error loading lesson progress:",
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
    }, []);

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

            await API.post(
                "learning/progress/",
                {
                    subject: "Software Testing",
                    level: "Advanced",
                    topic_key: `software-testing-advanced-${topicIndex + 1}`,
                    topic_title: topics[topicIndex].title,
                    is_completed: true
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setCompletedTopics(previous =>
                [...new Set([...previous, topicIndex])]
            );

            return true;

        } catch (error) {
            console.error(
                "Error saving lesson progress:",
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
        ) {
            return;
        }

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

    const changeTopic = (index) => {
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
                    subject: "Software Testing",
                    level: "Advanced",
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
                "Error saving quiz result:",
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

        if (saved) {
            setAutoCompletionError("");
        } else {
            setAutoCompletionError(
                "Unable to save lesson progress. Please try again."
            );
        }
    };

    const progress = Math.round(
        (completedTopics.length / topics.length) * 100
    );

    return (
        <div className="beginner-container">

            <nav className="beginner-navbar">
                <h2>InterviewMate</h2>

                <button onClick={() => navigate("/learning/software-testing")}>
                    Back to Software Testing Course
                </button>
            </nav>

            <div className="beginner-header">
                <div>
                    <span className="beginner-tag">
                        SOFTWARE TESTING LEARNING PATH
                    </span>

                    <h1>Software Testing Advanced Course 🧪</h1>

                    <p>
                        Master advanced software testing concepts with practical examples.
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

                        <p>Take the Software Testing Advanced assessment.</p>

                        <button
                            onClick={() =>
                                navigate("/learning/software-testing/advanced/quiz")
                            }
                        >
                            Start Advanced Quiz
                        </button>

                        <button
                            onClick={() =>
                                navigate("/learning/software-testing/advanced/editor")
                            }
                        >
                            Open Testing Practice Editor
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
                        <h2>📝 Format / Process</h2>
                        <pre><code>{topic.syntax}</code></pre>
                    </div>

                    <div className="lesson-section">
                        <h2>💻 Practical Example</h2>
                        <pre><code>{topic.example}</code></pre>
                    </div>

                    <div className="lesson-section">
                        <h2>🖥️ Expected Result</h2>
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
                        <h2>🎯 Practice Activities</h2>

                        {topic.practice.map((item, index) => (
                            <div key={index}>
                                <h3>Practice {index + 1}</h3>
                                <p>{item.question}</p>

                                <pre><code>{item.code}</code></pre>

                                <details>
                                    <summary>Show expected result</summary>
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
                                    const isCorrect = option === item.answer;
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
                                            {String.fromCharCode(65 + optionIndex)}. {option}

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
                                    <p style={{ color: "#22c55e", fontWeight: "bold" }}>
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
                                        <p style={{ color: "#22c55e", fontWeight: "bold" }}>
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

export default SoftwareTestingAdvanced;
