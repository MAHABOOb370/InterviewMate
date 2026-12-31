
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const topics = [
    {
        title: "Introduction to Software Testing",
        description: "Understand software testing, its importance, objectives and fundamental concepts.",
        explanation: [
            { heading: "1. What is Software Testing?", content: "Software testing is the process of checking an application to identify defects and verify that it works according to its requirements." },
            { heading: "2. Why is Software Testing Important?", content: "Testing helps identify defects, improve software quality, reduce risks, protect user data and ensure customer satisfaction." },
            { heading: "3. Objectives of Testing", content: "The main objectives are to detect defects, verify requirements, validate user expectations and improve reliability." },
            { heading: "4. What is a Defect?", content: "A defect is a problem in software that causes the application to behave differently from its expected behavior." },
            { heading: "5. What is Quality Assurance?", content: "Quality Assurance (QA) focuses on improving processes to prevent defects and ensure quality throughout software development." },
            { heading: "6. What is Quality Control?", content: "Quality Control (QC) focuses on checking the actual product to identify defects. Software testing is an important QC activity." },
            { heading: "7. Manual and Automation Testing", content: "Manual testing is performed by a person without test automation scripts. Automation testing uses tools and scripts to execute tests." },
            { heading: "8. Role of a Software Tester", content: "A tester understands requirements, prepares test cases, executes tests, reports defects and verifies fixes." }
        ],
        syntax: `Test Case:
Test Case ID:
Test Scenario:
Test Steps:
Expected Result:
Actual Result:
Status:`,
        example: `Application: Login Page

Test Scenario:
Verify login with valid credentials.

Test Steps:
1. Open the application.
2. Enter a valid username.
3. Enter a valid password.
4. Click Login.

Expected Result:
User should successfully log in.

Actual Result:
User reaches the dashboard.

Status: PASS`,
        output: `Test Case: TC_LOGIN_001
Expected: Dashboard should open
Actual: Dashboard opened
Status: PASS`,
        realWorld: "When testing an online shopping application, testers verify registration, login, product search, cart operations and payment functionality.",
        keyPoints: [
            "Testing checks software quality.",
            "Testing identifies defects.",
            "QA focuses on preventing defects.",
            "QC focuses on checking product quality.",
            "Manual testing is performed by a person.",
            "Automation testing uses scripts and tools.",
            "A tester verifies requirements and reports defects."
        ],
        practice: [
            { question: "Write a simple test case for verifying a login page.", code: `Test Case ID: TC_LOGIN_001
Scenario: Verify login with valid credentials
Steps:
1. Open login page
2. Enter valid username
3. Enter valid password
4. Click Login

Expected Result:
User should reach the dashboard.`, output: `Test Case: TC_LOGIN_001
Expected: Dashboard should open
Status: PASS (if actual result matches)` },
            { question: "Write a test scenario for a registration page.", code: `Test Scenario: Verify user registration

Test Conditions:
1. Register with valid details.
2. Register with an existing email.
3. Submit empty fields.
4. Enter an invalid email.
5. Enter a weak password.`, output: `Five registration scenarios identified.` }
        ],
        questions: [
            { question: "What is the main purpose of software testing?", options: ["To design logos", "To identify defects and verify quality", "To purchase software", "To install operating systems"], answer: "To identify defects and verify quality", explanation: "Software testing checks whether an application meets requirements and identifies defects." },
            { question: "What is a defect?", options: ["A software feature", "A documentation format", "A problem in software", "A programming language"], answer: "A problem in software", explanation: "A defect is an issue that causes software to behave differently from the expected result." },
            { question: "What does QA stand for?", options: ["Quality Application", "Quality Assurance", "Quick Analysis", "Query Access"], answer: "Quality Assurance", explanation: "QA stands for Quality Assurance and focuses on improving processes to prevent defects." },
            { question: "Which testing is performed manually by a person?", options: ["Automation testing", "Load testing", "Manual testing", "Performance testing"], answer: "Manual testing", explanation: "Manual testing is performed by a tester without executing automated test scripts." },
            { question: "Who verifies whether an application meets requirements?", options: ["Software tester", "Customer support only", "Graphic designer", "Network administrator"], answer: "Software tester", explanation: "Software testers verify requirements and report defects." }
        ]
    },
    {
        title: "SDLC - Software Development Life Cycle",
        description: "Learn the stages of software development and understand how testing fits into the development process.",
        explanation: [
            { heading: "1. What is SDLC?", content: "SDLC stands for Software Development Life Cycle. It is a structured process used to develop software." },
            { heading: "2. Requirement Analysis", content: "The team gathers and understands customer requirements. Testers study these requirements to identify what needs to be tested." },
            { heading: "3. Planning", content: "The team estimates time, cost, resources and project risks. Testing activities are also planned." },
            { heading: "4. Design", content: "The software architecture, database structure, user interfaces and technical design are prepared." },
            { heading: "5. Development", content: "Developers write code and build the application according to the design and requirements." },
            { heading: "6. Testing", content: "Testers execute test cases, identify defects and verify that the application works correctly." },
            { heading: "7. Deployment", content: "The completed application is released to the production environment for users." },
            { heading: "8. Maintenance", content: "The software is monitored and updated to fix issues, improve functionality and support new requirements." }
        ],
        syntax: `SDLC Flow:

Requirement Analysis
        ↓
Planning
        ↓
Design
        ↓
Development
        ↓
Testing
        ↓
Deployment
        ↓
Maintenance`,
        example: `Example: Online Shopping Application

1. Requirement: Users should purchase products.
2. Planning: Estimate time and resources.
3. Design: Create application screens.
4. Development: Build shopping features.
5. Testing: Verify cart and payment.
6. Deployment: Release the application.
7. Maintenance: Fix production issues.`,
        output: `SDLC stages:
Requirement Analysis
Planning
Design
Development
Testing
Deployment
Maintenance`,
        realWorld: "When a company develops a banking application, it follows SDLC stages to understand requirements, develop features, test transactions and release the application.",
        keyPoints: [
            "SDLC means Software Development Life Cycle.",
            "Requirement analysis identifies customer needs.",
            "Planning estimates resources and time.",
            "Design defines the software structure.",
            "Development involves writing code.",
            "Testing identifies defects.",
            "Deployment releases software.",
            "Maintenance supports software after release."
        ],
        practice: [
            { question: "Arrange these SDLC stages in the correct order.", code: `Requirement Analysis
Planning
Design
Development
Testing
Deployment
Maintenance`, output: `Requirement Analysis → Planning → Design → Development → Testing → Deployment → Maintenance` },
            { question: "Identify the SDLC stage where testers execute test cases.", code: `Stage: Testing

Activity:
Execute test cases.
Compare actual and expected results.
Report defects.`, output: `Testing stage` }
        ],
        questions: [
            { question: "What is the full form of SDLC?", options: ["Software Design Level Control", "Software Development Life Cycle", "System Data Life Cycle", "Software Development Language Code"], answer: "Software Development Life Cycle", explanation: "SDLC means Software Development Life Cycle." },
            { question: "In which stage are customer requirements gathered?", options: ["Deployment", "Testing", "Requirement Analysis", "Maintenance"], answer: "Requirement Analysis", explanation: "Requirement analysis identifies and documents customer needs." },
            { question: "Which stage involves writing program code?", options: ["Design", "Development", "Planning", "Deployment"], answer: "Development", explanation: "Developers write and implement software code during development." },
            { question: "When is software released to users?", options: ["Deployment", "Requirement Analysis", "Planning", "Design"], answer: "Deployment", explanation: "Deployment makes the application available in its target environment." },
            { question: "Which stage handles updates after release?", options: ["Design", "Maintenance", "Planning", "Requirement Analysis"], answer: "Maintenance", explanation: "Maintenance includes fixing issues and updating released software." }
        ]
    },
    {
        title: "STLC - Software Testing Life Cycle",
        description: "Understand the testing process and the activities performed during each testing phase.",
        explanation: [
            { heading: "1. What is STLC?", content: "STLC stands for Software Testing Life Cycle. It describes the activities performed by a testing team to ensure software quality." },
            { heading: "2. Requirement Analysis", content: "Testers study requirements, identify testable features and clarify doubts with stakeholders." },
            { heading: "3. Test Planning", content: "The testing team decides the scope, strategy, resources, schedule, tools and risks." },
            { heading: "4. Test Case Development", content: "Testers prepare test scenarios, test cases and test data based on requirements." },
            { heading: "5. Test Environment Setup", content: "The team prepares the required hardware, software, browser, database and test environment." },
            { heading: "6. Test Execution", content: "Testers execute test cases, compare actual and expected results and record pass or fail status." },
            { heading: "7. Test Cycle Closure", content: "The team reviews test results, prepares reports, documents lessons learned and completes testing activities." },
            { heading: "8. SDLC vs STLC", content: "SDLC covers the complete software development process. STLC focuses specifically on software testing activities." }
        ],
        syntax: `STLC Flow:

Requirement Analysis
        ↓
Test Planning
        ↓
Test Case Development
        ↓
Test Environment Setup
        ↓
Test Execution
        ↓
Test Cycle Closure`,
        example: `Example: Testing a Login Page

1. Requirement Analysis:
Understand login requirements.

2. Test Planning:
Decide testing scope and resources.

3. Test Case Development:
Prepare valid and invalid login cases.

4. Environment Setup:
Prepare application and test accounts.

5. Test Execution:
Execute the prepared test cases.

6. Test Closure:
Prepare the testing summary.`,
        output: `STLC activities completed:
Requirements reviewed
Test cases prepared
Environment configured
Test cases executed
Test summary prepared`,
        realWorld: "A testing team uses STLC when verifying a new mobile banking feature, from understanding requirements to preparing a final test summary.",
        keyPoints: [
            "STLC means Software Testing Life Cycle.",
            "Requirement analysis identifies testable requirements.",
            "Test planning defines the testing approach.",
            "Test case development prepares test cases.",
            "Environment setup prepares testing resources.",
            "Test execution runs test cases.",
            "Test closure summarizes testing results.",
            "STLC focuses on testing activities."
        ],
        practice: [
            { question: "Identify the correct STLC stage for preparing test cases.", code: `Activity: Write test cases
STLC Stage: Test Case Development`, output: `Test Case Development` },
            { question: "Identify the stage where actual and expected results are compared.", code: `Activity: Execute test cases
Compare actual and expected results
Record PASS or FAIL

STLC Stage: Test Execution`, output: `Test Execution` }
        ],
        questions: [
            { question: "What is the full form of STLC?", options: ["Software Testing Life Cycle", "System Testing Level Code", "Software Technical Life Control", "System Test Learning Course"], answer: "Software Testing Life Cycle", explanation: "STLC stands for Software Testing Life Cycle." },
            { question: "When are test cases prepared?", options: ["Deployment", "Test Case Development", "Maintenance", "Test Closure"], answer: "Test Case Development", explanation: "Testers prepare test cases during the test case development phase." },
            { question: "Which phase involves running test cases?", options: ["Test Planning", "Requirement Analysis", "Test Execution", "Test Closure"], answer: "Test Execution", explanation: "Test execution involves running test cases and recording their results." },
            { question: "What is the main difference between SDLC and STLC?", options: ["They are identical", "SDLC covers software development; STLC covers testing activities", "STLC is only coding", "SDLC is only documentation"], answer: "SDLC covers software development; STLC covers testing activities", explanation: "SDLC covers the complete development process, while STLC focuses on testing." },
            { question: "Which phase prepares the testing scope and schedule?", options: ["Test Planning", "Test Execution", "Test Closure", "Deployment"], answer: "Test Planning", explanation: "Test planning defines the scope, strategy, resources and schedule." }
        ]
    },
    {
        title: "Fundamentals of Manual Testing",
        description: "Learn manual testing, its process, testing approaches and the responsibilities of a manual tester.",
        explanation: [
            { heading: "1. What is Manual Testing?", content: "Manual testing is the process of checking software functionality manually without using automation scripts to execute test cases." },
            { heading: "2. Why Manual Testing?", content: "Manual testing helps verify user experience, visual appearance, exploratory behavior and functionality that requires human judgment." },
            { heading: "3. Test Scenario", content: "A test scenario is a high-level description of what needs to be tested." },
            { heading: "4. Test Case", content: "A test case contains specific steps, input data and expected results used to verify a particular requirement." },
            { heading: "5. Test Data", content: "Test data is the information used while executing test cases, such as usernames, passwords and payment details." },
            { heading: "6. Expected and Actual Results", content: "The expected result describes what should happen. The actual result describes what really happens during testing." },
            { heading: "7. Positive Testing", content: "Positive testing verifies that an application works correctly with valid input." },
            { heading: "8. Negative Testing", content: "Negative testing checks how an application behaves with invalid, unexpected or missing input." }
        ],
        syntax: `Test Case Format:

Test Case ID:
Test Scenario:
Preconditions:
Test Steps:
Test Data:
Expected Result:
Actual Result:
Status:`,
        example: `Test Case ID: TC_LOGIN_002

Scenario: Login with invalid password

Steps:
1. Open the login page.
2. Enter a valid username.
3. Enter an invalid password.
4. Click Login.

Expected Result:
An appropriate error message should appear.

Actual Result:
Error message displayed.

Status: PASS`,
        output: `Test Case ID: TC_LOGIN_002
Test Scenario: Invalid password
Expected: Error message
Actual: Error message displayed
Status: PASS`,
        realWorld: "A manual tester checks whether a shopping website displays the correct product details, validates cart updates and shows appropriate messages for invalid payment information.",
        keyPoints: [
            "Manual testing is performed by a person.",
            "A test scenario describes what to test.",
            "A test case explains how to test.",
            "Test data provides input for test execution.",
            "Expected result describes the correct behavior.",
            "Actual result describes observed behavior.",
            "Positive testing uses valid inputs.",
            "Negative testing uses invalid or unexpected inputs."
        ],
        practice: [
            { question: "Write a positive test case for a login page.", code: `Test Case ID: TC_001
Scenario: Login with valid details

Steps:
1. Open login page.
2. Enter valid username.
3. Enter valid password.
4. Click Login.

Expected Result:
Dashboard should open.`, output: `Positive test case
Expected: Dashboard opens` },
            { question: "Write a negative test case for a login page.", code: `Test Case ID: TC_002
Scenario: Login with invalid password

Steps:
1. Open login page.
2. Enter valid username.
3. Enter invalid password.
4. Click Login.

Expected Result:
Login should be rejected.`, output: `Negative test case
Expected: Login rejected with an appropriate error` }
        ],
        questions: [
            { question: "What is manual testing?", options: ["Testing without manually checking the application", "Testing performed by a person without automation scripts", "Only writing code", "Only database design"], answer: "Testing performed by a person without automation scripts", explanation: "Manual testing is performed by a tester who executes test steps manually." },
            { question: "What is a test scenario?", options: ["A high-level description of what to test", "A programming language", "A database table", "A deployment tool"], answer: "A high-level description of what to test", explanation: "A test scenario describes a functionality or situation that needs testing." },
            { question: "What does a test case contain?", options: ["Only the application name", "Steps and expected results", "Only source code", "Only user details"], answer: "Steps and expected results", explanation: "A test case contains steps, test data and expected results." },
            { question: "What is positive testing?", options: ["Testing with valid input", "Testing with invalid input only", "Testing without requirements", "Testing server hardware"], answer: "Testing with valid input", explanation: "Positive testing verifies expected behavior using valid input." },
            { question: "What is negative testing?", options: ["Testing with valid input only", "Testing with invalid or unexpected input", "Skipping test cases", "Deleting the application"], answer: "Testing with invalid or unexpected input", explanation: "Negative testing checks how software handles invalid or unexpected input." }
        ]
    },
    {
        title: "Testing Levels",
        description: "Understand unit, integration, system and acceptance testing.",
        explanation: [
            { heading: "1. What are Testing Levels?", content: "Testing levels describe different stages at which software is tested, from individual components to the complete system." },
            { heading: "2. Unit Testing", content: "Unit testing checks individual functions, methods or components. It is commonly performed by developers." },
            { heading: "3. Integration Testing", content: "Integration testing checks whether multiple modules or components work correctly together." },
            { heading: "4. System Testing", content: "System testing checks the complete integrated application against its specified requirements." },
            { heading: "5. Acceptance Testing", content: "Acceptance testing checks whether the application meets business and user requirements. It may involve customers or business representatives." },
            { heading: "6. Alpha Testing", content: "Alpha testing is performed at the developer's site or controlled environment before the product is released to external users." },
            { heading: "7. Beta Testing", content: "Beta testing involves releasing software to selected external users to collect feedback in real-world conditions." }
        ],
        syntax: `Testing Levels:

Unit Testing
      ↓
Integration Testing
      ↓
System Testing
      ↓
Acceptance Testing`,
        example: `Example: Online Shopping Application

Unit:
Check calculateTotal() function.

Integration:
Check whether cart and payment modules
communicate correctly.

System:
Test the complete shopping application.

Acceptance:
Verify whether it meets customer requirements.`,
        output: `Unit: Individual component checked
Integration: Modules checked together
System: Complete application checked
Acceptance: Business requirements verified`,
        realWorld: "In a banking application, developers test individual transaction functions, testers check connections between account and payment modules, and the complete application is tested before customer acceptance.",
        keyPoints: [
            "Unit testing checks individual components.",
            "Integration testing checks interactions between modules.",
            "System testing checks the complete application.",
            "Acceptance testing checks business requirements.",
            "Alpha testing occurs in a controlled environment.",
            "Beta testing collects feedback from selected external users."
        ],
        practice: [
            { question: "Identify the correct testing level for each activity.", code: `1. Check a single login function.
2. Check login and database connection together.
3. Check the complete application.
4. Check whether the customer requirements are satisfied.`, output: `1. Unit Testing
2. Integration Testing
3. System Testing
4. Acceptance Testing` }
        ],
        questions: [
            { question: "Which testing checks individual functions or components?", options: ["System Testing", "Unit Testing", "Acceptance Testing", "Beta Testing"], answer: "Unit Testing", explanation: "Unit testing checks individual units such as functions or methods." },
            { question: "Which testing checks communication between modules?", options: ["Unit Testing", "Integration Testing", "Acceptance Testing", "Alpha Testing"], answer: "Integration Testing", explanation: "Integration testing verifies interactions between connected modules." },
            { question: "Which testing checks the complete application?", options: ["Unit Testing", "System Testing", "Code Review", "Unit Design"], answer: "System Testing", explanation: "System testing evaluates the complete integrated system." },
            { question: "Which testing verifies business and user requirements?", options: ["Acceptance Testing", "Unit Testing", "Integration Testing", "Code Compilation"], answer: "Acceptance Testing", explanation: "Acceptance testing verifies whether the application meets acceptance criteria." },
            { question: "Which testing involves selected external users?", options: ["Unit Testing", "Beta Testing", "Integration Testing", "Code Review"], answer: "Beta Testing", explanation: "Beta testing gathers feedback from selected external users in real-world conditions." }
        ]
    },
    {
        title: "Types of Software Testing",
        description: "Learn functional and non-functional testing and important testing techniques.",
        explanation: [
            { heading: "1. Functional Testing", content: "Functional testing verifies whether application features work according to their requirements." },
            { heading: "2. Non-Functional Testing", content: "Non-functional testing checks quality characteristics such as performance, usability, reliability and security." },
            { heading: "3. Smoke Testing", content: "Smoke testing checks the critical basic functions of a new build to decide whether it is stable enough for further testing." },
            { heading: "4. Sanity Testing", content: "Sanity testing is a focused check of specific functionality after a small change or bug fix." },
            { heading: "5. Regression Testing", content: "Regression testing checks whether existing features still work after code changes." },
            { heading: "6. Retesting", content: "Retesting executes previously failed test cases again to verify whether reported defects have been fixed." },
            { heading: "7. Performance Testing", content: "Performance testing checks system speed, responsiveness, stability and behavior under different workloads." },
            { heading: "8. Security Testing", content: "Security testing identifies vulnerabilities and checks whether application data and resources are protected." },
            { heading: "9. Usability Testing", content: "Usability testing checks whether users can understand and use an application easily." }
        ],
        syntax: `Testing Categories:

Functional Testing
  - Smoke Testing
  - Sanity Testing
  - Regression Testing
  - Retesting

Non-Functional Testing
  - Performance Testing
  - Security Testing
  - Usability Testing`,
        example: `Example: Shopping Website

Functional:
Verify Add to Cart works.

Smoke:
Verify login, search and cart open.

Sanity:
Check the corrected discount feature.

Regression:
Verify existing checkout still works.

Retesting:
Execute the previously failed discount test.

Performance:
Check response time under load.

Security:
Check access protection.`,
        output: `Functional: Features verified
Smoke: Critical features checked
Sanity: Specific change checked
Regression: Existing features checked
Retesting: Fixed defect verified
Performance: Speed and stability checked
Security: Vulnerabilities checked`,
        realWorld: "An e-commerce company performs functional testing on shopping features, performance testing during major sales and security testing to protect customer information.",
        keyPoints: [
            "Functional testing verifies features.",
            "Non-functional testing verifies quality characteristics.",
            "Smoke testing checks critical basic functionality.",
            "Sanity testing focuses on specific changes.",
            "Regression testing checks existing functionality after changes.",
            "Retesting verifies whether a defect has been fixed.",
            "Performance testing checks speed and stability.",
            "Security testing checks vulnerabilities."
        ],
        practice: [
            { question: "Identify the correct testing type for each situation.", code: `1. Check whether login works.
2. Check the complete application after a new build.
3. Verify a fixed password-reset bug.
4. Check whether existing features work after an update.
5. Check application response under heavy traffic.`, output: `1. Functional Testing
2. Smoke Testing
3. Retesting
4. Regression Testing
5. Performance Testing` }
        ],
        questions: [
            { question: "Which testing checks application features against requirements?", options: ["Functional Testing", "Performance Testing", "Security Testing", "Usability Testing"], answer: "Functional Testing", explanation: "Functional testing verifies whether features work according to requirements." },
            { question: "Which testing checks critical basic functionality of a new build?", options: ["Regression Testing", "Smoke Testing", "Retesting", "Usability Testing"], answer: "Smoke Testing", explanation: "Smoke testing checks whether the important basic functions work before detailed testing." },
            { question: "Which testing verifies a defect after it has been fixed?", options: ["Retesting", "Smoke Testing", "Performance Testing", "Beta Testing"], answer: "Retesting", explanation: "Retesting executes a previously failed test case again to verify the fix." },
            { question: "Which testing checks existing features after code changes?", options: ["Regression Testing", "Alpha Testing", "Unit Testing", "Acceptance Testing"], answer: "Regression Testing", explanation: "Regression testing checks whether changes have affected existing functionality." },
            { question: "Which testing checks system speed and responsiveness?", options: ["Security Testing", "Performance Testing", "Functional Testing", "Retesting"], answer: "Performance Testing", explanation: "Performance testing evaluates speed, responsiveness and stability." }
        ]
    },
    {
        title: "Test Scenarios and Test Cases",
        description: "Learn how to write clear test scenarios, test cases, expected results and test data.",
        explanation: [
            { heading: "1. What is a Test Scenario?", content: "A test scenario describes a high-level functionality or situation that needs to be tested." },
            { heading: "2. What is a Test Case?", content: "A test case is a detailed set of conditions, steps, input data and expected results used to verify a feature." },
            { heading: "3. Test Case ID", content: "A unique identifier helps testers track and refer to individual test cases." },
            { heading: "4. Preconditions", content: "Preconditions describe what must be ready before a test case can be executed." },
            { heading: "5. Test Steps", content: "Test steps describe the actions a tester performs to verify a feature." },
            { heading: "6. Expected Result", content: "The expected result describes the correct behavior based on the requirement." },
            { heading: "7. Actual Result", content: "The actual result records what happened when the test was executed." },
            { heading: "8. Test Case Status", content: "A test case can be marked Pass, Fail or Blocked depending on the execution result and conditions." },
            { heading: "9. Test Data", content: "Test data provides the inputs required to execute a test, such as valid and invalid usernames, passwords or email addresses." }
        ],
        syntax: `Test Case Template:

Test Case ID:
Test Scenario:
Preconditions:
Test Data:
Test Steps:
Expected Result:
Actual Result:
Status:`,
        example: `Test Case ID: TC_REG_001

Scenario: Register with valid details

Preconditions:
Registration page is available.

Test Data:
Name: Basha
Email: basha@example.com
Password: Test@123

Steps:
1. Open registration page.
2. Enter name.
3. Enter email.
4. Enter password.
5. Click Register.

Expected Result:
Account should be created successfully.`,
        output: `Test Case ID: TC_REG_001
Scenario: Valid Registration
Expected: Account created
Actual: Account created
Status: PASS`,
        realWorld: "A tester preparing test cases for an online registration form checks valid details, invalid email addresses, missing fields, duplicate accounts and password validation.",
        keyPoints: [
            "A test scenario describes what to test.",
            "A test case describes how to test.",
            "Every test case should have a unique ID.",
            "Preconditions describe the required setup.",
            "Test steps describe the actions.",
            "Expected results describe correct behavior.",
            "Actual results record observed behavior.",
            "Test data supplies inputs.",
            "Pass, Fail and Blocked are common test statuses."
        ],
        practice: [
            { question: "Write a test case to verify a search feature.", code: `Test Case ID: TC_SEARCH_001
Scenario: Search for an existing product

Preconditions:
Shopping website is open.

Test Steps:
1. Click the search box.
2. Enter a product name.
3. Click Search.

Expected Result:
Matching products should be displayed.`, output: `Test Case: TC_SEARCH_001
Expected: Matching products displayed
Status: PASS if the expected result matches actual behavior` },
            { question: "Write three test scenarios for a registration page.", code: `1. Register using valid information.
2. Register using an existing email.
3. Submit the form with mandatory fields empty.`, output: `Three registration test scenarios identified.` }
        ],
        questions: [
            { question: "What does a test scenario describe?", options: ["How to write source code", "What needs to be tested", "How to deploy an application", "How to design a database"], answer: "What needs to be tested", explanation: "A test scenario is a high-level description of a functionality or situation to test." },
            { question: "What is a test case?", options: ["A detailed set of test steps and expected results", "A software license", "A programming framework", "A deployment server"], answer: "A detailed set of test steps and expected results", explanation: "Test cases contain conditions, steps, test data and expected results." },
            { question: "Why is a Test Case ID used?", options: ["To identify and track test cases", "To change application colors", "To install software", "To store passwords"], answer: "To identify and track test cases", explanation: "A unique ID makes it easier to identify and track each test case." },
            { question: "What is an expected result?", options: ["What actually happened", "What should happen", "The developer's name", "The test execution date only"], answer: "What should happen", explanation: "The expected result describes the correct behavior according to requirements." },
            { question: "What does Blocked mean in test execution?", options: ["The test passed", "The test failed", "The test cannot currently be executed because of a blocker", "The application was deleted"], answer: "The test cannot currently be executed because of a blocker", explanation: "A blocked test cannot proceed because a required condition or dependency is unavailable." }
        ]
    },
    {
        title: "Bug Life Cycle",
        description: "Understand how defects are reported, assigned, fixed, retested and closed.",
        explanation: [
            { heading: "1. What is a Bug?", content: "A bug is a defect or error in software that causes an unexpected or incorrect result." },
            { heading: "2. New", content: "The tester identifies a defect and creates a bug report with details and evidence." },
            { heading: "3. Assigned", content: "The reported defect is assigned to a developer or responsible team member." },
            { heading: "4. Open", content: "The developer reviews the defect and begins investigating it." },
            { heading: "5. Fixed", content: "The developer makes a code change to correct the reported issue." },
            { heading: "6. Retest", content: "The tester executes the failed test again to verify whether the defect has been fixed." },
            { heading: "7. Verified and Closed", content: "If the fix works as expected, the tester verifies and closes the defect." },
            { heading: "8. Reopened", content: "If the defect still exists after the fix, the tester reopens it for further investigation." },
            { heading: "9. Severity and Priority", content: "Severity describes the technical impact of a defect. Priority describes how urgently it should be fixed. They are related but not the same." }
        ],
        syntax: `Typical Bug Life Cycle:

New
 ↓
Assigned
 ↓
Open
 ↓
Fixed
 ↓
Retest
 ↓
Verified
 ↓
Closed

If the defect still exists:
Retest → Reopened`,
        example: `Bug ID: BUG_001

Title: Login button does not work.

Steps:
1. Open login page.
2. Enter valid credentials.
3. Click Login.

Expected:
Dashboard should open.

Actual:
Nothing happens.

Status: New

After developer fixes:
Fixed → Retest → Verified → Closed`,
        output: `Bug ID: BUG_001
Initial Status: New
Developer Action: Fixed
Tester Action: Retested
Final Status: Closed (if verified successfully)`,
        realWorld: "In a banking application, if the transfer button fails, a tester reports the defect, the developer fixes it and the tester verifies the transaction again before closing the bug.",
        keyPoints: [
            "A bug is an unexpected software issue.",
            "A bug report describes the defect.",
            "New means a defect has been reported.",
            "Assigned identifies the responsible person.",
            "Fixed means a correction has been made.",
            "Retesting verifies the correction.",
            "Reopened means the issue still exists.",
            "Closed means the defect has been verified and completed.",
            "Severity measures impact; priority measures urgency."
        ],
        practice: [
            { question: "Write a simple bug report for a non-working login button.", code: `Bug ID: BUG_001
Title: Login button not responding

Steps:
1. Open login page.
2. Enter valid credentials.
3. Click Login.

Expected:
Dashboard should open.

Actual:
Nothing happens.

Status: New`, output: `Bug report created with ID BUG_001.` },
            { question: "Identify the next status when a developer fixes a defect.", code: `Current Status: Fixed
Next Activity: Tester executes the failed test case again.
Next Stage: Retest`, output: `Retest` }
        ],
        questions: [
            { question: "What is a bug?", options: ["A new feature", "An unexpected software defect", "A testing tool", "A project document"], answer: "An unexpected software defect", explanation: "A bug is a defect that causes unexpected software behavior." },
            { question: "What usually happens after a defect is reported as New?", options: ["Assigned", "Closed", "Deleted", "Deployed"], answer: "Assigned", explanation: "A newly reported defect is generally assigned to a responsible developer or team member." },
            { question: "What does Fixed mean?", options: ["The defect has been corrected by the developer", "The tester deleted the report", "The application was deployed", "The defect was ignored"], answer: "The defect has been corrected by the developer", explanation: "Fixed means the developer has made a correction. Testing is still needed to verify it." },
            { question: "When should a bug be Reopened?", options: ["When the fix works correctly", "When the defect still exists after retesting", "When a new feature is added", "When the project starts"], answer: "When the defect still exists after retesting", explanation: "A tester reopens a defect when the issue is still present after the fix." },
            { question: "What is the difference between severity and priority?", options: ["They always mean the same thing", "Severity measures impact; priority measures urgency", "Severity measures time; priority measures cost", "Neither relates to defects"], answer: "Severity measures impact; priority measures urgency", explanation: "Severity describes the impact of a defect, while priority describes how urgently it should be fixed." }
        ]
    },
    {
        title: "Test Documentation and Reporting",
        description: "Learn important testing documents, defect reports, test summaries and basic testing metrics.",
        explanation: [
            { heading: "1. What is Test Documentation?", content: "Test documentation records testing plans, requirements, test cases, execution results, defects and testing progress." },
            { heading: "2. Test Plan", content: "A test plan describes the testing scope, objectives, approach, resources, schedule, responsibilities and risks." },
            { heading: "3. Test Scenario Document", content: "This document lists the high-level scenarios that need to be tested." },
            { heading: "4. Test Case Document", content: "A test case document contains detailed test cases, test steps, test data and expected results." },
            { heading: "5. Defect Report", content: "A defect report records the issue, reproduction steps, expected and actual results, severity, priority and supporting evidence." },
            { heading: "6. Test Execution Report", content: "This report summarizes test cases executed and their results, such as passed, failed and blocked." },
            { heading: "7. Test Summary Report", content: "A test summary report describes the overall testing activities, results, outstanding defects and testing status." },
            { heading: "8. Test Metrics", content: "Test metrics provide measurements such as test case pass percentage, failure percentage and defect counts." }
        ],
        syntax: `Basic Test Execution Report:

Total Test Cases: 100
Passed: 80
Failed: 15
Blocked: 5

Pass Percentage:
(Passed / Total) × 100

= (80 / 100) × 100
= 80%`,
        example: `Test Execution Summary

Project: Shopping Application

Total Test Cases: 50
Passed: 40
Failed: 7
Blocked: 3

Pass Percentage: 80%
Failure Percentage: 14%
Blocked Percentage: 6%`,
        output: `Total: 50
Passed: 40
Failed: 7
Blocked: 3
Pass Percentage: 80%
Failure Percentage: 14%
Blocked Percentage: 6%`,
        realWorld: "A QA team shares test execution reports with project managers to explain how many test cases passed, how many failed and which defects need attention before release.",
        keyPoints: [
            "Test documentation records testing activities.",
            "A test plan describes the testing approach.",
            "Test scenarios list what needs testing.",
            "Test cases contain detailed execution steps.",
            "Defect reports describe software issues.",
            "Execution reports show test results.",
            "Summary reports explain overall testing status.",
            "Metrics help measure testing progress."
        ],
        practice: [
            { question: "Calculate the pass percentage for 40 passed test cases out of 50.", code: `Total Test Cases = 50
Passed Test Cases = 40

Pass Percentage =
(Passed / Total) * 100

= (40 / 50) * 100`, output: `Pass Percentage = 80%` },
            { question: "Prepare a test execution summary for 20 test cases: 15 passed, 3 failed and 2 blocked.", code: `Total: 20
Passed: 15
Failed: 3
Blocked: 2

Pass Percentage =
(15 / 20) * 100`, output: `Total: 20
Passed: 15
Failed: 3
Blocked: 2
Pass Percentage: 75%` }
        ],
        questions: [
            { question: "What is the purpose of a test plan?", options: ["To describe the testing approach and scope", "To write application source code", "To design a logo", "To install a database"], answer: "To describe the testing approach and scope", explanation: "A test plan describes the testing objectives, scope, approach, schedule and resources." },
            { question: "Which document contains detailed test steps?", options: ["Test Case Document", "User Manual only", "Deployment Script", "Source Code"], answer: "Test Case Document", explanation: "Test case documents contain test steps, test data and expected results." },
            { question: "Which document records a software defect?", options: ["Test Plan", "Defect Report", "Requirement Document", "Release Notes only"], answer: "Defect Report", explanation: "A defect report records the issue and the details needed to reproduce and investigate it." },
            { question: "What is the pass percentage if 80 out of 100 test cases pass?", options: ["60%", "70%", "80%", "90%"], answer: "80%", explanation: "Pass percentage = (Passed / Total) × 100 = (80 / 100) × 100 = 80%." },
            { question: "What does a test summary report provide?", options: ["Overall testing results and status", "Only application source code", "Only customer passwords", "Only developer salaries"], answer: "Overall testing results and status", explanation: "A test summary report provides an overview of testing activities, results and outstanding issues." }
        ]
    }
];

function SoftwareTestingBeginner() {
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

    // Load saved lesson progress
    useEffect(() => {
        let isMounted = true;

        const fetchProgress = async () => {
            try {
                const token = localStorage.getItem("accessToken");

                if (!token) return;

                const response = await API.get("learning/progress/", {
                    params: {
                        subject: "Software Testing",
                        level: "Beginner"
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
                            /^software-testing-beginner-(\d+)$/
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

    // Save lesson completion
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
                    level: "Beginner",
                    topic_key: `software-testing-beginner-${topicIndex + 1}`,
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

    // Manual completion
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

    // Reset quiz
    const resetLessonQuiz = () => {
        setSelectedAnswers({});
        setQuizSubmitted(false);
        setSavingQuiz(false);
        setQuizSaved(false);
        setQuizSaveError("");
        setAutoCompletionError("");
    };

    // Change lesson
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

    // Calculate score
    const score = topic.questions.filter(
        (item, index) => selectedAnswers[index] === item.answer
    ).length;

    const percentage = Math.round(
        (score / topic.questions.length) * 100
    );

    // Submit quiz and automatically complete passed lesson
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

            // 70% or above automatically completes the lesson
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

    // Retry lesson completion only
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

    // Overall progress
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

                    <h1>Software Testing Beginner Course 🧪</h1>

                    <p>
                        Learn software testing step by step with practical examples.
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

                        <p>Take the Software Testing Beginner assessment.</p>

                        <button
                            onClick={() =>
                                navigate("/learning/software-testing/beginner/quiz")
                            }
                        >
                            Start Beginner Quiz
                        </button>

                        <button
                            onClick={() =>
                                navigate("/learning/software-testing/beginner/editor")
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

                    {/* Knowledge Check */}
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

                    {/* Lesson Navigation */}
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

export default SoftwareTestingBeginner;
