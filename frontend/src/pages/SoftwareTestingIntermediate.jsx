
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const topics = [
    {
        title: "Functional and Non-Functional Testing",
        description: "Understand the differences between functional and non-functional testing with practical examples.",
        explanation: [
            { heading: "1. What is Functional Testing?", content: "Functional testing verifies whether application features work according to the specified requirements." },
            { heading: "2. What is Non-Functional Testing?", content: "Non-functional testing checks quality characteristics such as performance, security, usability and reliability." },
            { heading: "3. Functional Testing Examples", content: "Examples include login validation, registration, searching products, adding items to a cart and completing payments." },
            { heading: "4. Performance Testing", content: "Performance testing checks application speed, responsiveness, stability and behavior under different workloads." },
            { heading: "5. Security Testing", content: "Security testing identifies vulnerabilities and checks whether application data and resources are protected." },
            { heading: "6. Usability Testing", content: "Usability testing checks whether an application is easy to understand and use." },
            { heading: "7. Reliability Testing", content: "Reliability testing checks whether an application performs consistently without failures over a period of time." },
            { heading: "8. Difference Between Functional and Non-Functional Testing", content: "Functional testing checks what the application does. Non-functional testing checks how well the application performs." }
        ],
        syntax: `Functional Testing:
- Login
- Registration
- Search
- Add to Cart
- Payment

Non-Functional Testing:
- Performance
- Security
- Usability
- Reliability`,
        example: `Application: Online Shopping Website

Functional Testing:
1. Verify user login.
2. Verify product search.
3. Verify Add to Cart.
4. Verify payment.

Non-Functional Testing:
1. Check page loading speed.
2. Check application security.
3. Check user experience.
4. Check application stability.`,
        output: `Functional:
Login: PASS
Search: PASS
Add to Cart: PASS
Payment: PASS

Non-Functional:
Performance: Checked
Security: Checked
Usability: Checked`,
        realWorld: "An e-commerce company verifies shopping features through functional testing and checks website speed, security and usability through non-functional testing.",
        keyPoints: [
            "Functional testing verifies application features.",
            "Non-functional testing verifies quality characteristics.",
            "Performance testing checks speed and responsiveness.",
            "Security testing identifies vulnerabilities.",
            "Usability testing checks user experience.",
            "Reliability testing checks consistent operation.",
            "Functional testing checks what the system does.",
            "Non-functional testing checks how well it works."
        ],
        practice: [
            {
                question: "Identify whether each activity is functional or non-functional testing.",
                code: `1. Verify login with valid credentials.
2. Check website loading speed.
3. Verify product search.
4. Check application security.
5. Check whether the website is easy to use.`,
                output: `1. Functional Testing
2. Non-Functional Testing
3. Functional Testing
4. Non-Functional Testing
5. Non-Functional Testing`
            },
            {
                question: "Write test scenarios for an online shopping application.",
                code: `Functional:
1. Verify login.
2. Verify product search.
3. Verify Add to Cart.
4. Verify checkout.

Non-Functional:
1. Check page loading speed.
2. Check security.
3. Check usability.`,
                output: `Functional and non-functional test scenarios prepared.`
            }
        ],
        questions: [
            { question: "What does functional testing verify?", options: ["Application features", "Only server speed", "Only security", "Internet connection"], answer: "Application features", explanation: "Functional testing verifies whether application features work according to requirements." },
            { question: "Which testing checks application speed?", options: ["Functional Testing", "Performance Testing", "Retesting", "Smoke Testing"], answer: "Performance Testing", explanation: "Performance testing checks speed, responsiveness and stability." },
            { question: "Which testing identifies security vulnerabilities?", options: ["Usability Testing", "Security Testing", "Retesting", "Unit Testing"], answer: "Security Testing", explanation: "Security testing identifies weaknesses that may expose application data or resources." },
            { question: "What does usability testing check?", options: ["Source code", "User experience", "Database size", "Developer performance"], answer: "User experience", explanation: "Usability testing checks whether users can understand and use the application easily." },
            { question: "What is the main difference between functional and non-functional testing?", options: ["They are identical", "Functional checks what the system does; non-functional checks how well it works", "Functional checks only security", "Non-functional checks only login"], answer: "Functional checks what the system does; non-functional checks how well it works", explanation: "Functional testing verifies features, while non-functional testing verifies quality characteristics." }
        ]
    },
    {
        title: "Smoke Testing and Sanity Testing",
        description: "Understand when smoke and sanity testing are performed and how they differ.",
        explanation: [
            { heading: "1. What is Smoke Testing?", content: "Smoke testing is a preliminary test performed on a new software build to check whether its critical basic features work." },
            { heading: "2. Purpose of Smoke Testing", content: "Its purpose is to identify major build problems before the testing team spends time on detailed testing." },
            { heading: "3. What is Sanity Testing?", content: "Sanity testing is a focused test performed after a small change or bug fix to check whether the affected functionality works correctly." },
            { heading: "4. When is Smoke Testing Performed?", content: "Smoke testing is generally performed when a new build is delivered to the testing team." },
            { heading: "5. When is Sanity Testing Performed?", content: "Sanity testing is performed after receiving a build containing a specific change or defect fix." },
            { heading: "6. Smoke vs Sanity Testing", content: "Smoke testing checks critical basic functionality across the application. Sanity testing focuses on specific changed functionality." },
            { heading: "7. Example of Smoke Testing", content: "A tester checks whether login, dashboard, search and other important application features open correctly after a new build." },
            { heading: "8. Example of Sanity Testing", content: "After a developer fixes a password-reset issue, the tester checks the password-reset functionality." }
        ],
        syntax: `Smoke Testing:
New Build
   ↓
Check Critical Features
   ↓
Build Stable?
   ↓
Continue Detailed Testing

Sanity Testing:
Bug Fix / Small Change
   ↓
Check Affected Feature
   ↓
Working Correctly?
   ↓
Continue Testing`,
        example: `Example: Banking Application

Smoke Testing:
1. Open application.
2. Verify login.
3. Verify dashboard.
4. Verify account details.
5. Verify basic transactions.

Sanity Testing:
1. Developer fixes money transfer.
2. Open transfer page.
3. Enter transaction details.
4. Submit transaction.
5. Verify the corrected feature.`,
        output: `Smoke Testing:
Login: PASS
Dashboard: PASS
Account Details: PASS

Sanity Testing:
Money Transfer Fix: PASS`,
        realWorld: "When a new banking application build arrives, testers first check critical features through smoke testing. After a transfer-related bug is fixed, they perform sanity testing on the corrected feature.",
        keyPoints: [
            "Smoke testing checks critical basic features.",
            "Smoke testing is performed on a new build.",
            "Sanity testing focuses on specific changes.",
            "Sanity testing is commonly performed after a bug fix.",
            "Smoke testing helps decide whether a build is stable.",
            "Sanity testing checks whether a specific change works.",
            "Both are useful preliminary testing activities."
        ],
        practice: [
            {
                question: "Identify whether the situation requires smoke or sanity testing.",
                code: `1. A new build is received.
2. A password-reset bug is fixed.
3. Test login and dashboard after deployment of a new build.
4. Verify a corrected payment calculation.`,
                output: `1. Smoke Testing
2. Sanity Testing
3. Smoke Testing
4. Sanity Testing`
            },
            {
                question: "Write a simple smoke testing checklist for a shopping website.",
                code: `1. Verify website opens.
2. Verify login works.
3. Verify product listing loads.
4. Verify search works.
5. Verify cart opens.`,
                output: `Basic shopping website features checked.`
            }
        ],
        questions: [
            { question: "What is the main purpose of smoke testing?", options: ["Check critical basic functionality", "Test only database performance", "Write application code", "Test only user interface colors"], answer: "Check critical basic functionality", explanation: "Smoke testing checks whether critical features of a new build work." },
            { question: "When is smoke testing generally performed?", options: ["After every individual test case", "When a new build is received", "Only after project closure", "Only during maintenance"], answer: "When a new build is received", explanation: "Smoke testing is commonly performed on a newly delivered build." },
            { question: "When is sanity testing commonly performed?", options: ["After a specific change or bug fix", "Before requirements are collected", "Only during deployment", "Before software development"], answer: "After a specific change or bug fix", explanation: "Sanity testing checks specific functionality after a small change or fix." },
            { question: "Which testing focuses on specific changed functionality?", options: ["Smoke Testing", "Sanity Testing", "Acceptance Testing", "Unit Testing"], answer: "Sanity Testing", explanation: "Sanity testing focuses on the affected functionality after a change." },
            { question: "Which testing checks whether a new build is stable enough for further testing?", options: ["Smoke Testing", "Retesting", "Usability Testing", "Beta Testing"], answer: "Smoke Testing", explanation: "Smoke testing helps determine whether a build is stable enough for detailed testing." }
        ]
    },
    {
        title: "Regression Testing and Retesting",
        description: "Learn the difference between regression testing and retesting with practical defect-fixing examples.",
        explanation: [
            { heading: "1. What is Regression Testing?", content: "Regression testing checks whether existing application features still work correctly after code changes, updates or bug fixes." },
            { heading: "2. Purpose of Regression Testing", content: "It helps identify unexpected side effects introduced by new changes." },
            { heading: "3. What is Retesting?", content: "Retesting means executing a previously failed test case again to verify whether a reported defect has been fixed." },
            { heading: "4. When is Regression Testing Performed?", content: "It is performed after changes that may affect existing functionality, such as code modifications, enhancements or bug fixes." },
            { heading: "5. When is Retesting Performed?", content: "It is performed after a developer fixes a reported defect." },
            { heading: "6. Regression vs Retesting", content: "Retesting verifies the specific defect fix. Regression testing verifies that other existing features have not been affected." },
            { heading: "7. Regression Test Example", content: "After changing the login feature, testers check login, registration, dashboard and other related existing features." },
            { heading: "8. Retesting Example", content: "If login previously failed with a valid password, the tester executes the same failed test case after the developer fixes it." }
        ],
        syntax: `Bug Identified
      ↓
Developer Fixes Bug
      ↓
Retesting
      ↓
Verify Specific Fix
      ↓
Regression Testing
      ↓
Verify Existing Features`,
        example: `Example: Shopping Application

Bug:
Discount is not calculated correctly.

Retesting:
1. Enter a product.
2. Apply discount coupon.
3. Verify corrected discount.

Regression Testing:
1. Verify product search.
2. Verify Add to Cart.
3. Verify checkout.
4. Verify payment.`,
        output: `Retesting:
Discount Calculation: PASS

Regression Testing:
Product Search: PASS
Add to Cart: PASS
Checkout: PASS
Payment: PASS`,
        realWorld: "When an e-commerce developer fixes a checkout defect, testers retest checkout and perform regression testing on related features such as cart updates and payment processing.",
        keyPoints: [
            "Regression testing checks existing features after changes.",
            "Retesting verifies a specific defect fix.",
            "Retesting uses previously failed test cases.",
            "Regression testing identifies side effects.",
            "Regression testing may cover multiple related modules.",
            "Retesting focuses on the reported issue.",
            "Both help maintain software quality."
        ],
        practice: [
            {
                question: "Identify regression testing or retesting for each situation.",
                code: `1. Verify a fixed login bug.
2. Check registration after login code changes.
3. Execute a previously failed payment test again.
4. Verify existing cart features after a checkout update.`,
                output: `1. Retesting
2. Regression Testing
3. Retesting
4. Regression Testing`
            },
            {
                question: "Write a retesting and regression checklist for a fixed payment bug.",
                code: `Retesting:
1. Open payment page.
2. Enter valid payment details.
3. Complete payment.
4. Verify successful payment.

Regression:
1. Verify cart total.
2. Verify order history.
3. Verify invoice generation.`,
                output: `Payment defect verified and related features checked.`
            }
        ],
        questions: [
            { question: "What is the purpose of regression testing?", options: ["Check existing features after changes", "Only test a new login password", "Delete old test cases", "Create database tables"], answer: "Check existing features after changes", explanation: "Regression testing checks whether code changes have affected existing functionality." },
            { question: "What is retesting?", options: ["Testing an unrelated feature", "Executing a failed test case again after a fix", "Testing only performance", "Skipping failed tests"], answer: "Executing a failed test case again after a fix", explanation: "Retesting verifies whether the reported defect has been corrected." },
            { question: "Which testing checks for unexpected side effects?", options: ["Regression Testing", "Retesting", "Alpha Testing", "Smoke Testing"], answer: "Regression Testing", explanation: "Regression testing identifies problems introduced into existing features by changes." },
            { question: "Which testing focuses on a specific fixed defect?", options: ["Regression Testing", "Retesting", "System Testing", "Beta Testing"], answer: "Retesting", explanation: "Retesting focuses on verifying the specific defect fix." },
            { question: "After fixing a payment bug, which testing checks other existing shopping features?", options: ["Retesting", "Regression Testing", "Only Unit Testing", "Only Smoke Testing"], answer: "Regression Testing", explanation: "Regression testing checks whether other existing features continue to work after the payment fix." }
        ]
    },
    {
        title: "Integration Testing and System Testing",
        description: "Understand how connected modules and complete applications are tested.",
        explanation: [
            { heading: "1. What is Integration Testing?", content: "Integration testing checks whether two or more software modules work correctly together." },
            { heading: "2. Purpose of Integration Testing", content: "It identifies problems in communication, data exchange and interactions between integrated modules." },
            { heading: "3. Top-Down Integration Testing", content: "Top-down integration testing starts with higher-level modules and gradually integrates lower-level modules. Stubs may be used for unavailable modules." },
            { heading: "4. Bottom-Up Integration Testing", content: "Bottom-up integration testing starts with lower-level modules and gradually integrates higher-level modules. Drivers may be used for unavailable calling modules." },
            { heading: "5. What is System Testing?", content: "System testing checks the complete integrated application against its functional and non-functional requirements." },
            { heading: "6. Integration vs System Testing", content: "Integration testing focuses on interactions between modules. System testing focuses on the complete application." },
            { heading: "7. Example of Integration Testing", content: "Testing whether the shopping cart correctly communicates with the payment module." },
            { heading: "8. Example of System Testing", content: "Testing the complete shopping application from user registration through product purchase and order confirmation." }
        ],
        syntax: `Integration Testing:

Module A + Module B
        ↓
Check Communication
        ↓
Verify Data Exchange

System Testing:

Complete Application
        ↓
Execute End-to-End Tests
        ↓
Verify Requirements`,
        example: `Example: Online Shopping Application

Integration Testing:
1. Cart connects to payment module.
2. Payment connects to order module.
3. Order module updates order history.

System Testing:
1. Register user.
2. Login.
3. Search product.
4. Add product to cart.
5. Complete payment.
6. Verify order confirmation.`,
        output: `Integration Testing:
Cart-Payment: PASS
Payment-Order: PASS

System Testing:
Registration: PASS
Login: PASS
Purchase: PASS
Order Confirmation: PASS`,
        realWorld: "In a banking application, integration testing checks communication between account, transaction and notification modules. System testing checks the complete banking application against its requirements.",
        keyPoints: [
            "Integration testing checks interactions between modules.",
            "It identifies communication and data exchange issues.",
            "Top-down testing starts with higher-level modules.",
            "Bottom-up testing starts with lower-level modules.",
            "Stubs can support top-down testing.",
            "Drivers can support bottom-up testing.",
            "System testing checks the complete integrated application.",
            "System testing verifies application requirements."
        ],
        practice: [
            {
                question: "Identify integration testing or system testing.",
                code: `1. Check cart and payment communication.
2. Test the complete shopping application.
3. Check whether payment updates order history.
4. Verify the complete user purchase journey.`,
                output: `1. Integration Testing
2. System Testing
3. Integration Testing
4. System Testing`
            },
            {
                question: "Prepare a simple integration testing checklist for a shopping application.",
                code: `1. Verify cart sends order details to payment.
2. Verify payment sends status to order module.
3. Verify order module updates order history.
4. Verify notification module receives order status.`,
                output: `Four module interactions identified for integration testing.`
            }
        ],
        questions: [
            { question: "What does integration testing verify?", options: ["Communication between modules", "Only individual functions", "Only user interface colors", "Only software installation"], answer: "Communication between modules", explanation: "Integration testing checks whether connected modules communicate and exchange data correctly." },
            { question: "What does system testing check?", options: ["A single function", "The complete integrated application", "Only database queries", "Only source code formatting"], answer: "The complete integrated application", explanation: "System testing verifies the complete integrated application against requirements." },
            { question: "Which approach starts with higher-level modules?", options: ["Bottom-Up", "Top-Down", "Random Testing", "Regression Testing"], answer: "Top-Down", explanation: "Top-down integration testing starts with higher-level modules and integrates lower-level modules gradually." },
            { question: "Which approach may use drivers?", options: ["Top-Down", "Bottom-Up", "System Testing", "Acceptance Testing"], answer: "Bottom-Up", explanation: "Drivers can simulate higher-level calling modules that are not yet available in bottom-up integration testing." },
            { question: "What is the main difference between integration and system testing?", options: ["They are identical", "Integration checks module interactions; system checks the complete application", "Integration checks only security", "System testing checks only individual functions"], answer: "Integration checks module interactions; system checks the complete application", explanation: "Integration testing focuses on connected modules, while system testing evaluates the complete application." }
        ]
    },
    {
        title: "Test Plan and Test Strategy",
        description: "Learn how testing activities are planned, organized and managed in software projects.",
        explanation: [
            { heading: "1. What is a Test Plan?", content: "A test plan is a document that describes the scope, objectives, approach, resources, schedule and activities of testing." },
            { heading: "2. Test Plan Objectives", content: "It helps the team understand what will be tested, how testing will be performed, who is responsible and when testing will happen." },
            { heading: "3. What is a Test Strategy?", content: "A test strategy is a high-level document that describes the overall testing approach, standards, techniques and methods used by a project or organization." },
            { heading: "4. Test Scope", content: "Test scope defines the features and functionalities included in testing and those excluded from testing." },
            { heading: "5. Testing Resources", content: "Resources include testers, test environments, hardware, software and tools needed to perform testing." },
            { heading: "6. Testing Schedule", content: "The schedule defines testing activities, estimated durations, milestones and deadlines." },
            { heading: "7. Entry and Exit Criteria", content: "Entry criteria define conditions that must be satisfied before testing starts. Exit criteria define conditions that should be met before testing is considered complete." },
            { heading: "8. Risks and Responsibilities", content: "The plan identifies possible testing risks and assigns responsibilities to team members." }
        ],
        syntax: `Basic Test Plan:

Project Name:
Testing Objective:
Test Scope:
Testing Approach:
Testing Resources:
Test Environment:
Test Schedule:
Entry Criteria:
Exit Criteria:
Risks:
Responsibilities:`,
        example: `Project: Online Shopping Application

Testing Objective:
Verify shopping functionality.

Test Scope:
Login, Search, Cart and Payment.

Testing Approach:
Manual Functional Testing.

Resources:
2 Software Testers.

Environment:
Test Website and Test Database.

Entry Criteria:
Application build is available.

Exit Criteria:
Critical test cases executed
and major defects resolved.`,
        output: `Test Plan Prepared

Project: Online Shopping Application
Scope: Login, Search, Cart, Payment
Approach: Manual Testing
Resources: 2 Testers
Entry Criteria: Build Available
Exit Criteria: Testing Objectives Met`,
        realWorld: "A QA manager prepares a test plan before a new banking application release to define testing scope, team responsibilities, schedule, environment and release criteria.",
        keyPoints: [
            "A test plan organizes testing activities.",
            "A test strategy defines the overall testing approach.",
            "Test scope defines what is included and excluded.",
            "Resources include people and testing tools.",
            "A testing schedule defines timelines.",
            "Entry criteria define when testing can start.",
            "Exit criteria define when testing can finish.",
            "Risk management identifies possible problems.",
            "Responsibilities clarify team activities."
        ],
        practice: [
            {
                question: "Prepare a simple test plan for a login page.",
                code: `Project: Login Page

Objective:
Verify login functionality.

Scope:
Valid and invalid login.

Approach:
Manual Testing.

Resources:
1 Tester.

Environment:
Test Application.

Entry Criteria:
Login page is available.

Exit Criteria:
All planned login test cases executed.`,
                output: `A basic login page test plan is prepared.`
            },
            {
                question: "Identify entry and exit criteria for testing.",
                code: `Entry Criteria:
1. Application build is available.
2. Test environment is ready.
3. Requirements are reviewed.

Exit Criteria:
1. Planned test cases are executed.
2. Critical defects are resolved.
3. Test summary is prepared.`,
                output: `Entry Criteria: Conditions before testing starts.
Exit Criteria: Conditions before testing is completed.`
            }
        ],
        questions: [
            { question: "What is the purpose of a test plan?", options: ["Organize testing activities", "Write source code", "Design application logos", "Manage employee salaries"], answer: "Organize testing activities", explanation: "A test plan defines the testing scope, objectives, resources, schedule and approach." },
            { question: "What does a test strategy describe?", options: ["Overall testing approach", "Only test data", "Only application colors", "Only developer attendance"], answer: "Overall testing approach", explanation: "A test strategy describes the high-level testing approach, methods and standards." },
            { question: "What does test scope define?", options: ["Features included and excluded from testing", "Only tester salaries", "Only application design", "Only database passwords"], answer: "Features included and excluded from testing", explanation: "Test scope identifies which application features will and will not be tested." },
            { question: "What are entry criteria?", options: ["Conditions required before testing starts", "Conditions after project closure", "Only test results", "Only defect severity"], answer: "Conditions required before testing starts", explanation: "Entry criteria define the conditions that must be satisfied before testing begins." },
            { question: "What are exit criteria?", options: ["Conditions for completing testing", "Conditions for starting development", "Only project costs", "Only test data"], answer: "Conditions for completing testing", explanation: "Exit criteria define the conditions that should be met before testing is considered complete." }
        ]
    },
    {
        title: "Agile Testing and Scrum",
        description: "Understand Agile software development, Scrum roles, ceremonies and the tester's responsibilities.",
        explanation: [
            { heading: "1. What is Agile?", content: "Agile is an iterative and incremental approach to software development in which teams deliver working software in smaller parts and adapt to feedback." },
            { heading: "2. What is Scrum?", content: "Scrum is an Agile framework that helps teams organize and manage work through short development cycles called Sprints." },
            { heading: "3. What is a Sprint?", content: "A Sprint is a fixed-length period during which a Scrum team works to deliver a usable product increment." },
            { heading: "4. Product Owner", content: "The Product Owner is responsible for maximizing product value and managing the Product Backlog." },
            { heading: "5. Scrum Master", content: "The Scrum Master helps the team understand Scrum, supports effective teamwork and helps remove impediments." },
            { heading: "6. Developers", content: "Developers are the people in the Scrum Team who create a usable product increment during each Sprint. Testing is part of their work." },
            { heading: "7. Daily Scrum", content: "The Daily Scrum is a short daily event for Developers to inspect progress toward the Sprint Goal and adapt their plan." },
            { heading: "8. Sprint Review and Retrospective", content: "Sprint Review inspects the Sprint outcome with stakeholders. Sprint Retrospective identifies ways to improve team effectiveness and quality." },
            { heading: "9. Role of a Tester in Agile", content: "A tester collaborates with the team, reviews requirements, prepares test cases, tests features continuously and reports defects during the Sprint." }
        ],
        syntax: `Agile Scrum Process:

Product Backlog
       ↓
Sprint Planning
       ↓
Sprint
       ↓
Development + Testing
       ↓
Daily Scrum
       ↓
Sprint Review
       ↓
Sprint Retrospective
       ↓
Next Sprint`,
        example: `Example: Shopping Application

Sprint Goal:
Implement product search.

Sprint Activities:
1. Review search requirements.
2. Prepare test scenarios.
3. Developer implements search.
4. Tester verifies search.
5. Report and fix defects.
6. Review completed feature.
7. Discuss improvements.`,
        output: `Sprint Result:
Search Feature: Implemented
Testing: Completed
Defects: Reported and reviewed
Sprint Review: Conducted
Retrospective: Improvement actions identified`,
        realWorld: "A software company building an e-commerce application may use Scrum Sprints to deliver features such as login, product search and checkout. Testers work with developers throughout each Sprint.",
        keyPoints: [
            "Agile supports iterative and incremental development.",
            "Scrum is an Agile framework.",
            "A Sprint is a fixed-length development cycle.",
            "Product Owner manages the Product Backlog.",
            "Scrum Master supports the Scrum Team.",
            "Developers create the product increment.",
            "Daily Scrum helps inspect progress.",
            "Sprint Review inspects the Sprint outcome.",
            "Sprint Retrospective identifies improvements.",
            "Testing is performed continuously in Agile."
        ],
        practice: [
            {
                question: "Arrange the main Scrum activities in a logical order.",
                code: `1. Sprint Planning
2. Sprint Work
3. Daily Scrum
4. Sprint Review
5. Sprint Retrospective`,
                output: `Sprint Planning → Sprint Work with Daily Scrum → Sprint Review → Sprint Retrospective`
            },
            {
                question: "Write the responsibilities of a tester in an Agile team.",
                code: `1. Review user stories.
2. Identify acceptance criteria.
3. Prepare test scenarios.
4. Execute test cases.
5. Report defects.
6. Verify bug fixes.
7. Collaborate with developers.`,
                output: `Agile tester responsibilities identified.`
            }
        ],
        questions: [
            { question: "What is Agile?", options: ["An iterative and incremental development approach", "A database", "A programming language", "A testing tool"], answer: "An iterative and incremental development approach", explanation: "Agile delivers software in smaller increments and adapts to feedback." },
            { question: "What is a Sprint?", options: ["A fixed-length period of work", "A defect report", "A programming language", "A database table"], answer: "A fixed-length period of work", explanation: "A Sprint is a fixed-length period during which the Scrum Team works toward a Sprint Goal." },
            { question: "Who is responsible for managing the Product Backlog?", options: ["Scrum Master", "Product Owner", "Customer Support", "Tester only"], answer: "Product Owner", explanation: "The Product Owner is accountable for effective Product Backlog management." },
            { question: "What is the purpose of the Daily Scrum?", options: ["Inspect progress toward the Sprint Goal", "Release the final product", "Prepare employee salaries", "Close all project defects"], answer: "Inspect progress toward the Sprint Goal", explanation: "The Daily Scrum helps Developers inspect progress and adapt their plan." },
            { question: "What is the purpose of a Sprint Retrospective?", options: ["Identify ways to improve team effectiveness", "Create a new programming language", "Delete the Product Backlog", "Replace all developers"], answer: "Identify ways to improve team effectiveness", explanation: "The Sprint Retrospective helps the team plan improvements to quality and effectiveness." }
        ]
    }
];

function SoftwareTestingIntermediate() {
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
                        level: "Intermediate"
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
                            /^software-testing-intermediate-(\d+)$/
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
                    level: "Intermediate",
                    topic_key: `software-testing-intermediate-${topicIndex + 1}`,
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

    // Retry lesson completion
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

                    <h1>Software Testing Intermediate Course 🚀</h1>

                    <p>
                        Improve your testing knowledge with practical examples
                        and real-world QA concepts.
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

                        <p>Take the Software Testing Intermediate assessment.</p>

                        <button
                            onClick={() =>
                                navigate("/learning/software-testing/intermediate/quiz")
                            }
                        >
                            Start Intermediate Quiz
                        </button>

                        <button
                            onClick={() =>
                                navigate("/learning/software-testing/intermediate/editor")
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

export default SoftwareTestingIntermediate;
