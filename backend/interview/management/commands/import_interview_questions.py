
from django.core.management.base import BaseCommand
from interview.models import InterviewQuestionBank


QUESTIONS = [
    # ========================================================
    # PYTHON (10)
    # ========================================================
    ("Python", "Beginner", "Variables",
     "What are variables in Python, and how do you use them?",
     ["variable", "value", "assignment", "data type"],
     "Variables are names used to store references to values. Python uses assignment to bind values to variables and determines their types dynamically."),

    ("Python", "Beginner", "Data Types",
     "Explain the commonly used built-in data types in Python.",
     ["int", "float", "string", "list", "tuple", "dictionary", "boolean"],
     "Python provides integers, floating-point numbers, strings, lists, tuples, dictionaries, and Boolean values. Each type represents and stores different kinds of data."),

    ("Python", "Beginner", "Collections",
     "What is the difference between a list and a tuple?",
     ["mutable", "immutable", "ordered", "index", "list", "tuple"],
     "Both lists and tuples are ordered collections. Lists are mutable, while tuples are immutable. Both support indexing and can contain different data types."),

    ("Python", "Beginner", "Functions",
     "What is a function in Python, and why is it useful?",
     ["def", "function", "parameter", "return", "reusability"],
     "A function is a reusable block of code defined using def. It can accept parameters and return a result. Functions improve code organization and reusability."),

    ("Python", "Intermediate", "OOP",
     "Explain inheritance in Python with a practical use case.",
     ["inheritance", "parent class", "child class", "reuse", "override"],
     "Inheritance allows a child class to reuse attributes and methods of a parent class. A child can override inherited methods to provide specialized behavior."),

    ("Python", "Intermediate", "Exception Handling",
     "How does exception handling work in Python?",
     ["try", "except", "finally", "exception", "error"],
     "Python uses try to execute risky code, except to handle exceptions, and finally to execute cleanup code whether an exception occurs or not."),

    ("Python", "Intermediate", "Comprehensions",
     "What are list comprehensions, and when would you use them?",
     ["list comprehension", "iteration", "condition", "expression", "list"],
     "List comprehensions provide a concise way to create lists by applying an expression to each item in an iterable, optionally filtering items with a condition."),

    ("Python", "Advanced", "Decorators",
     "What are decorators in Python, and how do they work?",
     ["decorator", "function", "wrapper", "closure", "@"],
     "A decorator is a callable that wraps another function or class to extend its behavior. It commonly uses a nested wrapper function and is applied with the @ syntax."),

    ("Python", "Advanced", "Generators",
     "Explain generators and how yield differs from return.",
     ["generator", "yield", "return", "iterator", "lazy evaluation"],
     "A generator produces values lazily using yield. Unlike return, yield pauses execution and preserves the generator state so iteration can resume later."),

    ("Python", "Advanced", "Memory Management",
     "How does memory management work in Python?",
     ["memory management", "reference counting", "garbage collection", "objects", "memory"],
     "Python manages object memory automatically. Reference counting tracks references to objects, and garbage collection helps identify and clean up reference cycles."),

    # ========================================================
    # JAVA (10)
    # ========================================================
    ("Java", "Beginner", "Java Basics",
     "What are the main features of Java?",
     ["object oriented", "platform independent", "JVM", "portable", "security"],
     "Java is object-oriented, platform-independent through bytecode and the JVM, portable, and provides built-in memory management and security features."),

    ("Java", "Beginner", "Data Types",
     "Explain primitive data types in Java.",
     ["int", "float", "double", "char", "boolean", "primitive"],
     "Java has eight primitive types: byte, short, int, long, float, double, char, and boolean. They represent basic values rather than object references."),

    ("Java", "Beginner", "OOP",
     "What is a class and an object in Java?",
     ["class", "object", "blueprint", "instance", "method"],
     "A class is a blueprint defining fields and methods. An object is an instance of a class with its own state and access to class behavior."),

    ("Java", "Beginner", "Strings",
     "Why are strings immutable in Java?",
     ["immutable", "string pool", "security", "thread safety", "object"],
     "Java strings are immutable, meaning their values cannot change after creation. Immutability supports string pooling, security, and safe sharing between threads."),

    ("Java", "Intermediate", "Inheritance",
     "How does inheritance work in Java?",
     ["extends", "parent class", "child class", "reuse", "override"],
     "A Java class inherits from another class using extends. The child class can reuse accessible parent members and override methods to specialize behavior."),

    ("Java", "Intermediate", "Interfaces",
     "What is an interface, and why is it used in Java?",
     ["interface", "implements", "contract", "abstraction", "methods"],
     "An interface defines a contract that implementing classes follow. It supports abstraction and allows classes to implement multiple interfaces."),

    ("Java", "Intermediate", "Collections",
     "Compare ArrayList and LinkedList in Java.",
     ["ArrayList", "LinkedList", "dynamic array", "nodes", "access"],
     "ArrayList uses a dynamic array and provides fast indexed access. LinkedList uses linked nodes and can support efficient insertion or removal when the position is already known."),

    ("Java", "Advanced", "Multithreading",
     "What is multithreading, and how can it improve application performance?",
     ["thread", "concurrency", "parallelism", "shared resources", "synchronization"],
     "Multithreading allows multiple threads to execute concurrently. It can improve responsiveness and throughput, but shared resources may require synchronization."),

    ("Java", "Advanced", "JVM",
     "Explain the main responsibilities of the JVM.",
     ["JVM", "bytecode", "class loading", "execution", "garbage collection"],
     "The JVM loads Java classes, verifies bytecode, executes it using interpretation or JIT compilation, and manages runtime memory and garbage collection."),

    ("Java", "Advanced", "Exception Design",
     "Compare checked and unchecked exceptions in Java.",
     ["checked exception", "unchecked exception", "compile time", "runtime", "exception"],
     "Checked exceptions must be caught or declared by the compiler. Unchecked exceptions extend RuntimeException and generally represent programming errors detected at runtime."),

    # ========================================================
    # SQL (10)
    # ========================================================
    ("SQL", "Beginner", "SQL Basics",
     "What is SQL, and what is it used for?",
     ["structured query language", "database", "query", "data", "relational"],
     "SQL stands for Structured Query Language. It is used to define, retrieve, insert, update, and delete data in relational databases."),

    ("SQL", "Beginner", "SELECT",
     "How do you retrieve specific columns from a database table?",
     ["select", "from", "columns", "table", "query"],
     "The SELECT statement retrieves specified columns from a table. For example, SELECT name FROM students retrieves the name column."),

    ("SQL", "Beginner", "WHERE",
     "What is the purpose of the WHERE clause?",
     ["where", "condition", "filter", "rows", "select"],
     "The WHERE clause filters rows based on a condition. It can be used with SELECT, UPDATE, and DELETE statements."),

    ("SQL", "Beginner", "Constraints",
     "What is a primary key in SQL?",
     ["primary key", "unique", "not null", "identify", "row"],
     "A primary key uniquely identifies each row in a table. It cannot contain NULL values, and its values must be unique."),

    ("SQL", "Intermediate", "Joins",
     "Explain the difference between INNER JOIN and LEFT JOIN.",
     ["inner join", "left join", "matching rows", "all left rows", "null"],
     "INNER JOIN returns rows with matching values in both tables. LEFT JOIN returns all rows from the left table and matching right-side data, using NULL when no match exists."),

    ("SQL", "Intermediate", "Grouping",
     "What is the difference between WHERE and HAVING?",
     ["where", "having", "group by", "aggregate", "filter"],
     "WHERE filters individual rows before grouping. HAVING filters groups after GROUP BY and is commonly used with aggregate conditions."),

    ("SQL", "Intermediate", "Normalization",
     "What is database normalization, and why is it important?",
     ["normalization", "redundancy", "data integrity", "1NF", "2NF", "3NF"],
     "Normalization organizes relational tables to reduce redundancy and improve data integrity. Common normal forms include 1NF, 2NF, and 3NF."),

    ("SQL", "Advanced", "Indexes",
     "How do database indexes improve query performance?",
     ["index", "search", "lookup", "query performance", "storage"],
     "Indexes create data structures that help databases locate rows more efficiently. They consume storage and can add overhead to insert, update, and delete operations."),

    ("SQL", "Advanced", "Transactions",
     "Explain the ACID properties of database transactions.",
     ["atomicity", "consistency", "isolation", "durability", "transaction"],
     "ACID means Atomicity, Consistency, Isolation, and Durability. These properties help transactions maintain reliable and correct database state."),

    ("SQL", "Advanced", "Query Optimization",
     "What steps would you take to optimize a slow SQL query?",
     ["execution plan", "index", "joins", "filter", "query optimization"],
     "Query optimization begins with examining the execution plan. Useful improvements include appropriate indexes, efficient joins, selective filters, and retrieving only required columns."),

    # ========================================================
    # HTML & CSS (10)
    # ========================================================
    ("HTML & CSS", "Beginner", "HTML Structure",
     "What is HTML, and what is its role in web development?",
     ["hypertext markup language", "structure", "elements", "web page", "browser"],
     "HTML stands for HyperText Markup Language. It defines the structure and content of web pages using elements interpreted by browsers."),

    ("HTML & CSS", "Beginner", "Semantic HTML",
     "What are semantic HTML elements? Give examples.",
     ["semantic", "header", "footer", "article", "meaning"],
     "Semantic HTML elements describe the meaning of content. Examples include header, nav, main, article, section, and footer."),

    ("HTML & CSS", "Beginner", "CSS",
     "What is CSS, and how does it style an HTML page?",
     ["cascading style sheets", "style", "selector", "property", "value"],
     "CSS stands for Cascading Style Sheets. It styles HTML elements through selectors and declarations containing properties and values."),

    ("HTML & CSS", "Beginner", "Box Model",
     "Explain the CSS box model.",
     ["content", "padding", "border", "margin", "box model"],
     "The CSS box model consists of content, padding, border, and margin. These layers determine the space occupied by an element."),

    ("HTML & CSS", "Intermediate", "Flexbox",
     "How does CSS Flexbox help create responsive layouts?",
     ["flex container", "flex items", "justify content", "align items", "direction"],
     "Flexbox is a one-dimensional layout system. A flex container arranges flex items along a main axis and cross axis using properties such as justify-content and align-items."),

    ("HTML & CSS", "Intermediate", "Grid",
     "When would you choose CSS Grid instead of Flexbox?",
     ["grid", "two dimensional", "rows", "columns", "layout"],
     "CSS Grid is useful for two-dimensional layouts involving rows and columns. Flexbox is generally better suited to one-dimensional arrangements."),

    ("HTML & CSS", "Intermediate", "Responsive Design",
     "How do media queries support responsive web design?",
     ["media query", "breakpoint", "viewport", "screen size", "responsive"],
     "Media queries apply CSS rules according to device or viewport characteristics. Breakpoints help layouts adapt to different screen sizes."),

    ("HTML & CSS", "Advanced", "Specificity",
     "How does CSS specificity determine which style is applied?",
     ["specificity", "selector", "id", "class", "cascade"],
     "CSS specificity determines which competing selector has greater priority. IDs generally outrank classes, which outrank element selectors, while cascade rules also consider origin and importance."),

    ("HTML & CSS", "Advanced", "Accessibility",
     "How would you improve accessibility in an HTML form?",
     ["label", "input", "keyboard", "aria", "accessibility"],
     "Accessible forms use associated labels, meaningful instructions, keyboard navigation, appropriate input types, and ARIA attributes when native HTML semantics are insufficient."),

    ("HTML & CSS", "Advanced", "Performance",
     "What techniques can improve the performance of a web page?",
     ["minification", "compression", "caching", "lazy loading", "image optimization"],
     "Web performance can improve through minification, compression, caching, lazy loading, optimized images, and reducing unnecessary network requests."),

    # ========================================================
    # JAVASCRIPT (10)
    # ========================================================
    ("JavaScript", "Beginner", "Variables",
     "Explain var, let, and const in JavaScript.",
     ["var", "let", "const", "scope", "reassignment"],
     "var is function-scoped, while let and const are block-scoped. let allows reassignment, whereas const prevents reassignment of the binding."),

    ("JavaScript", "Beginner", "Data Types",
     "What are the main data types in JavaScript?",
     ["string", "number", "boolean", "undefined", "null", "object"],
     "JavaScript includes primitive types such as string, number, bigint, boolean, undefined, symbol, and null, as well as objects."),

    ("JavaScript", "Beginner", "Functions",
     "What is a function in JavaScript?",
     ["function", "parameter", "argument", "return", "reusable"],
     "A JavaScript function is a reusable block of code. It can accept parameters, perform operations, and return a value."),

    ("JavaScript", "Beginner", "Arrays",
     "How do you work with arrays in JavaScript?",
     ["array", "index", "push", "pop", "iteration"],
     "Arrays store ordered collections of values. Elements can be accessed by index, modified with methods such as push and pop, and processed using iteration."),

    ("JavaScript", "Intermediate", "Closures",
     "What is a closure in JavaScript, and where is it useful?",
     ["closure", "lexical scope", "function", "outer variable", "encapsulation"],
     "A closure occurs when a function retains access to variables from its lexical scope even after the outer function has finished executing. It supports encapsulation and callbacks."),

    ("JavaScript", "Intermediate", "Promises",
     "Explain promises and their three main states.",
     ["promise", "pending", "fulfilled", "rejected", "then", "catch"],
     "A promise represents an asynchronous operation. Its states are pending, fulfilled, and rejected. then handles fulfillment, while catch handles rejection."),

    ("JavaScript", "Intermediate", "Async Programming",
     "How do async and await simplify asynchronous JavaScript?",
     ["async", "await", "promise", "asynchronous", "try catch"],
     "An async function returns a promise. Await pauses execution within that function until a promise settles, and try-catch can handle errors."),

    ("JavaScript", "Advanced", "Event Loop",
     "Explain how the JavaScript event loop works.",
     ["call stack", "event loop", "callback queue", "microtask", "asynchronous"],
     "The event loop coordinates the call stack with task queues. After the stack becomes empty, microtasks are processed before the next task is taken."),

    ("JavaScript", "Advanced", "Prototypes",
     "How does prototypal inheritance work in JavaScript?",
     ["prototype", "inheritance", "object", "prototype chain", "property"],
     "JavaScript objects can inherit properties and methods through prototypes. Property lookup follows the prototype chain until a property is found or the chain ends."),

    ("JavaScript", "Advanced", "Memory",
     "What causes memory leaks in JavaScript, and how can they be prevented?",
     ["memory leak", "event listener", "reference", "cleanup", "garbage collection"],
     "Memory leaks occur when unused objects remain reachable. Common causes include forgotten event listeners, retained references, and unmanaged timers. Cleanup removes unnecessary references."),

    # ========================================================
    # DJANGO (10)
    # ========================================================
    ("Django", "Beginner", "Django Basics",
     "What is Django, and why is it used?",
     ["python", "web framework", "rapid development", "security", "web application"],
     "Django is a Python web framework used to build web applications quickly. It provides an ORM, URL routing, templates, authentication, and security features."),

    ("Django", "Beginner", "MVT",
     "Explain the MVT architecture in Django.",
     ["model", "view", "template", "data", "presentation"],
     "Django follows Model-View-Template architecture. Models handle data, views process requests and responses, and templates render the presentation."),

    ("Django", "Beginner", "Models",
     "What is a Django model?",
     ["model", "database", "field", "ORM", "table"],
     "A Django model is a Python class representing database data. Model fields define stored attributes, and Django ORM maps models to database tables."),

    ("Django", "Beginner", "URLs",
     "What is URL routing in Django?",
     ["urls.py", "path", "view", "route", "request"],
     "Django URL routing maps incoming URL patterns to view functions or classes using path or re_path in URL configuration."),

    ("Django", "Intermediate", "ORM",
     "How does Django ORM simplify database operations?",
     ["ORM", "queryset", "model", "database", "SQL"],
     "Django ORM lets developers interact with database records using Python objects and QuerySets rather than writing every SQL statement manually."),

    ("Django", "Intermediate", "Middleware",
     "What is middleware in Django?",
     ["middleware", "request", "response", "process", "security"],
     "Middleware is a framework of hooks that processes requests and responses globally. It can implement authentication, security, logging, and other cross-cutting behavior."),

    ("Django", "Intermediate", "Authentication",
     "How does authentication work in Django?",
     ["authentication", "user", "password", "session", "permission"],
     "Django provides user authentication, password hashing, sessions, and permission systems. Authentication identifies users, while authorization determines their allowed actions."),

    ("Django", "Advanced", "REST API",
     "How would you build a REST API using Django REST Framework?",
     ["serializer", "APIView", "HTTP methods", "JSON", "authentication"],
     "Django REST Framework provides serializers, API views or viewsets, routers, authentication, and permissions to build APIs that exchange data such as JSON over HTTP."),

    ("Django", "Advanced", "Optimization",
     "How can you optimize slow database queries in Django?",
     ["select_related", "prefetch_related", "queryset", "index", "N+1"],
     "Django query optimization includes select_related for single-valued relationships, prefetch_related for collections, database indexes, and avoiding N+1 queries."),

    ("Django", "Advanced", "Deployment",
     "What should you consider when deploying a Django application?",
     ["DEBUG", "environment variables", "ALLOWED_HOSTS", "HTTPS", "static files"],
     "Production deployment requires DEBUG=False, secure environment variables, correct ALLOWED_HOSTS, HTTPS, static file handling, database configuration, and a production server."),

    # ========================================================
    # REACT (10)
    # ========================================================
    ("React", "Beginner", "React Basics",
     "What is React, and what problems does it solve?",
     ["JavaScript library", "components", "UI", "reusable", "declarative"],
     "React is a JavaScript library for building user interfaces. It uses reusable components and a declarative approach to manage UI updates."),

    ("React", "Beginner", "JSX",
     "What is JSX in React?",
     ["JSX", "JavaScript", "HTML-like syntax", "elements", "transpilation"],
     "JSX is a JavaScript syntax extension that resembles HTML. Build tools transform JSX into JavaScript expressions that create React elements."),

    ("React", "Beginner", "Components",
     "What are components in React?",
     ["component", "reusable", "props", "state", "UI"],
     "React components are reusable units of UI. They can receive data through props and manage internal state when needed."),

    ("React", "Beginner", "Props",
     "What are props in React, and how are they passed?",
     ["props", "parent", "child", "read only", "data"],
     "Props are read-only inputs passed from parent components to child components. They allow components to receive and display dynamic data."),

    ("React", "Intermediate", "State",
     "How does useState work in React?",
     ["useState", "hook", "state", "setter", "rerender"],
     "useState is a React Hook that adds state to a function component. Its setter schedules an update and causes React to render with the new state."),

    ("React", "Intermediate", "useEffect",
     "What is useEffect used for in React?",
     ["useEffect", "side effect", "dependency array", "cleanup", "render"],
     "useEffect synchronizes a component with external systems. Its dependency array controls when it runs, and its cleanup function handles subscriptions or resources."),

    ("React", "Intermediate", "Rendering",
     "Why are keys important when rendering lists in React?",
     ["key", "unique", "list", "reconciliation", "identity"],
     "Keys give list elements stable identities during reconciliation. They help React determine which items changed, moved, or were removed."),

    ("React", "Advanced", "Performance",
     "How can you prevent unnecessary renders in React?",
     ["memo", "useMemo", "useCallback", "props", "performance"],
     "React performance can improve with memo, useMemo, and useCallback when appropriate. Stable props and good component structure help avoid unnecessary work."),

    ("React", "Advanced", "Context",
     "When would you use Context API instead of passing props through many components?",
     ["context", "provider", "consumer", "prop drilling", "shared state"],
     "Context shares values across a component tree without manually passing props at every level. A Provider supplies the value to consumers."),

    ("React", "Advanced", "Architecture",
     "How would you structure a large React application?",
     ["components", "pages", "services", "custom hooks", "separation of concerns"],
     "A large React application benefits from organized components, pages, services, custom hooks, routing, and separation of concerns. Shared logic should be reusable and maintainable."),

    # ========================================================
    # SOFTWARE TESTING (10)
    # ========================================================
    ("Software Testing", "Beginner", "Testing Basics",
     "What is software testing, and why is it important?",
     ["software testing", "defects", "quality", "requirements", "reliability"],
     "Software testing evaluates whether an application meets requirements and identifies defects. It improves quality, reliability, and confidence before release."),

    ("Software Testing", "Beginner", "Testing Levels",
     "Explain unit testing, integration testing, and system testing.",
     ["unit testing", "integration testing", "system testing", "component", "system"],
     "Unit testing checks individual components, integration testing checks interactions between components, and system testing evaluates the complete application."),

    ("Software Testing", "Beginner", "Test Cases",
     "What is a test case, and what information should it contain?",
     ["test case", "preconditions", "steps", "expected result", "actual result"],
     "A test case describes a condition to verify. It typically includes preconditions, test steps, input data, expected results, and actual results."),

    ("Software Testing", "Beginner", "Bug Lifecycle",
     "Explain the typical defect or bug life cycle.",
     ["new", "assigned", "open", "fixed", "retest", "closed"],
     "A defect may move through states such as new, assigned, open, fixed, retest, verified, and closed. Exact workflows depend on the testing team."),

    ("Software Testing", "Intermediate", "Regression",
     "What is regression testing, and when should it be performed?",
     ["regression testing", "existing functionality", "code changes", "defects", "retest"],
     "Regression testing verifies that existing functionality still works after code changes, bug fixes, or enhancements."),

    ("Software Testing", "Intermediate", "Smoke Testing",
     "What is smoke testing, and how is it different from sanity testing?",
     ["smoke testing", "sanity testing", "build", "basic functionality", "focused"],
     "Smoke testing checks whether a build's major functions work sufficiently for further testing. Sanity testing is a narrower check of specific changed functionality."),

    ("Software Testing", "Intermediate", "Test Design",
     "Explain boundary value analysis and equivalence partitioning.",
     ["boundary value analysis", "equivalence partitioning", "input", "boundaries", "test data"],
     "Equivalence partitioning divides inputs into groups expected to behave similarly. Boundary value analysis tests values at and around input boundaries."),

    ("Software Testing", "Advanced", "Test Strategy",
     "How would you create a test strategy for a new application?",
     ["scope", "risk", "test levels", "resources", "environment", "coverage"],
     "A test strategy defines scope, risks, test levels, techniques, environments, resources, schedule, and coverage criteria for validating an application."),

    ("Software Testing", "Advanced", "Risk Based Testing",
     "How does risk-based testing help prioritize test execution?",
     ["risk", "impact", "probability", "priority", "coverage"],
     "Risk-based testing prioritizes testing based on the probability and impact of failures. High-risk features receive more attention and coverage."),

    ("Software Testing", "Advanced", "Test Metrics",
     "Which metrics help evaluate the effectiveness of a testing process?",
     ["defect density", "test coverage", "pass rate", "defect leakage", "execution"],
     "Testing metrics may include test coverage, pass rate, defect density, defect leakage, and execution progress. Metrics should be interpreted in context."),

    # ========================================================
    # MANUAL TESTING (10)
    # ========================================================
    ("Manual Testing", "Beginner", "Manual Testing Basics",
     "What is manual testing?",
     ["manual testing", "human", "test cases", "without automation", "defects"],
     "Manual testing is the process of executing test cases by a human without automated test scripts to identify defects and verify expected behavior."),

    ("Manual Testing", "Beginner", "Test Scenarios",
     "What is a test scenario? Give an example.",
     ["test scenario", "high level", "functionality", "test case", "example"],
     "A test scenario is a high-level description of functionality to validate. For a login page, one scenario is verifying successful login with valid credentials."),

    ("Manual Testing", "Beginner", "Positive Testing",
     "What is positive testing?",
     ["positive testing", "valid input", "expected behavior", "requirements", "test"],
     "Positive testing verifies that an application works correctly with valid inputs and expected user actions."),

    ("Manual Testing", "Beginner", "Negative Testing",
     "What is negative testing?",
     ["negative testing", "invalid input", "error handling", "validation", "unexpected"],
     "Negative testing checks how an application handles invalid inputs, unexpected actions, and error conditions."),

    ("Manual Testing", "Intermediate", "Exploratory Testing",
     "What is exploratory testing, and when is it useful?",
     ["exploratory testing", "learning", "design", "execution", "investigation"],
     "Exploratory testing combines learning, test design, and execution. It is useful when requirements are incomplete or testers need to investigate unexpected behavior."),

    ("Manual Testing", "Intermediate", "Severity and Priority",
     "Explain the difference between severity and priority of a defect.",
     ["severity", "priority", "impact", "urgency", "business"],
     "Severity describes the technical impact of a defect. Priority describes how urgently it should be fixed based on business needs."),

    ("Manual Testing", "Intermediate", "Bug Reporting",
     "What details should a good bug report contain?",
     ["title", "steps", "environment", "expected result", "actual result", "evidence"],
     "A good bug report includes a clear title, environment, reproduction steps, expected and actual results, severity, and supporting evidence."),

    ("Manual Testing", "Advanced", "Test Planning",
     "How would you plan manual testing when the release deadline is short?",
     ["risk", "priority", "critical paths", "regression", "scope"],
     "Under time constraints, prioritize high-risk features, critical user paths, important regression areas, and business-critical scenarios while documenting limitations."),

    ("Manual Testing", "Advanced", "Production Defects",
     "How would you investigate a defect reported by a production user?",
     ["reproduce", "logs", "environment", "steps", "root cause"],
     "Investigate by collecting reproduction steps, environment details, logs, and evidence. Reproduce the issue, identify the root cause, and verify the fix."),

    ("Manual Testing", "Advanced", "Test Closure",
     "What activities are performed during test closure?",
     ["test summary", "coverage", "defects", "lessons learned", "sign off"],
     "Test closure includes preparing a test summary, reviewing coverage and defects, documenting lessons learned, archiving test artifacts, and obtaining sign-off."),

    # ========================================================
    # AUTOMATION TESTING (10)
    # ========================================================
    ("Automation Testing", "Beginner", "Automation Basics",
     "What is automation testing, and what are its benefits?",
     ["automation testing", "scripts", "repeated execution", "regression", "efficiency"],
     "Automation testing uses scripts and tools to execute tests. It improves repeatability and efficiency, especially for regression and repetitive checks."),

    ("Automation Testing", "Beginner", "Selenium",
     "What is Selenium used for?",
     ["Selenium", "browser automation", "web application", "WebDriver", "test"],
     "Selenium is a suite of tools for automating web browsers. Selenium WebDriver controls browser interactions through supported browser drivers."),

    ("Automation Testing", "Beginner", "Locators",
     "What are locators in Selenium?",
     ["locator", "id", "name", "xpath", "css selector"],
     "Locators identify web elements. Selenium supports strategies such as ID, name, class name, CSS selector, and XPath."),

    ("Automation Testing", "Beginner", "Assertions",
     "What is an assertion in automated testing?",
     ["assertion", "expected", "actual", "validation", "failure"],
     "An assertion compares actual behavior with an expected condition. A failed assertion indicates that the test did not meet its expectation."),

    ("Automation Testing", "Intermediate", "Waits",
     "Why are waits important in Selenium automation?",
     ["implicit wait", "explicit wait", "element", "synchronization", "timeout"],
     "Waits synchronize automation with browser behavior. Implicit waits apply globally to element searches, while explicit waits wait for specific conditions."),

    ("Automation Testing", "Intermediate", "Page Object Model",
     "Explain the Page Object Model design pattern.",
     ["Page Object Model", "page class", "locators", "methods", "maintainability"],
     "Page Object Model represents application pages as classes containing locators and interaction methods. It improves maintainability and separates test logic from page details."),

    ("Automation Testing", "Intermediate", "Frameworks",
     "What are the important components of an automation framework?",
     ["test scripts", "test data", "utilities", "reporting", "configuration"],
     "An automation framework may include test scripts, test data management, reusable utilities, configuration, execution management, and reporting."),

    ("Automation Testing", "Advanced", "CI CD",
     "How can automated tests be integrated into a CI/CD pipeline?",
     ["CI/CD", "pipeline", "build", "test execution", "reports"],
     "Automated tests can run in CI/CD pipelines after builds or deployments. Results and reports help teams detect regressions before release."),

    ("Automation Testing", "Advanced", "Flaky Tests",
     "What are flaky tests, and how would you reduce them?",
     ["flaky tests", "timing", "waits", "test isolation", "stability"],
     "Flaky tests produce inconsistent results. Improvements include reliable waits, isolated test data, deterministic assertions, stable environments, and removing shared-state dependencies."),

    ("Automation Testing", "Advanced", "Framework Design",
     "How would you design a maintainable automation framework for a large application?",
     ["modular", "reusable", "Page Object Model", "reporting", "CI/CD", "test data"],
     "A maintainable framework uses modular design, reusable components, Page Object Model where appropriate, controlled test data, reporting, configuration, and CI/CD integration."),

    # ========================================================
    # HR INTERVIEW (10)
    # ========================================================
    ("HR Interview", "Beginner", "Introduction",
     "Tell me about yourself and your professional background.",
     ["education", "skills", "projects", "experience", "career goal"],
     "A strong introduction briefly covers education, relevant skills, projects or experience, and career goals. It should be clear, honest, and relevant to the role."),

    ("HR Interview", "Beginner", "Strengths",
     "What are your key strengths?",
     ["strengths", "example", "skills", "teamwork", "improvement"],
     "A good response identifies relevant strengths and supports them with specific examples. Useful strengths may include problem-solving, communication, teamwork, and adaptability."),

    ("HR Interview", "Beginner", "Weaknesses",
     "What is one weakness you are actively working to improve?",
     ["weakness", "self awareness", "improvement", "action", "progress"],
     "A strong response identifies a genuine manageable weakness, explains the actions being taken, and describes progress without pretending to have no weaknesses."),

    ("HR Interview", "Beginner", "Career Goals",
     "Where do you see yourself in the next five years?",
     ["career goals", "learning", "skills", "growth", "responsibility"],
     "A suitable answer describes realistic professional growth, continuous learning, stronger skills, and gradually taking on greater responsibilities."),

    ("HR Interview", "Intermediate", "Teamwork",
     "Describe how you would handle a disagreement with a teammate.",
     ["listen", "communication", "respect", "solution", "team goal"],
     "A constructive approach involves listening to the teammate, understanding both perspectives, communicating respectfully, and agreeing on a solution aligned with team goals."),

    ("HR Interview", "Intermediate", "Pressure",
     "How do you manage work when multiple deadlines overlap?",
     ["prioritize", "planning", "deadline", "communication", "time management"],
     "Manage overlapping deadlines by prioritizing tasks, estimating effort, planning work, communicating risks early, and tracking progress."),

    ("HR Interview", "Intermediate", "Problem Solving",
     "Tell me how you approach an unfamiliar technical problem.",
     ["understand", "research", "break down", "test", "solution"],
     "A good approach is to understand the problem, break it into smaller parts, research relevant concepts, test possible solutions, and verify the result."),

    ("HR Interview", "Advanced", "Failure",
     "Describe how you would respond to a project failure or missed target.",
     ["responsibility", "analysis", "root cause", "learning", "action plan"],
     "A professional response accepts responsibility, analyzes root causes, communicates transparently, learns from the experience, and develops a corrective action plan."),

    ("HR Interview", "Advanced", "Leadership",
     "How would you motivate a team when a project becomes difficult?",
     ["communication", "goals", "support", "collaboration", "motivation"],
     "Support a team through clear communication, achievable goals, collaboration, recognition, and removing blockers while maintaining realistic expectations."),

    ("HR Interview", "Advanced", "Adaptability",
     "How would you adapt if your responsibilities changed unexpectedly?",
     ["adaptability", "learning", "priorities", "communication", "flexibility"],
     "Adaptability requires understanding new expectations, learning missing skills, adjusting priorities, communicating progress, and remaining flexible."),

    # ========================================================
    # APTITUDE (10)
    # ========================================================
    ("Aptitude", "Beginner", "Percentages",
     "A product costs 500 rupees and receives a 10 percent discount. What is the final price? Explain your calculation.",
     ["500", "10 percent", "50", "discount", "450"],
     "Ten percent of 500 is 50. Subtracting the discount from the original price gives a final price of 450 rupees."),

    ("Aptitude", "Beginner", "Averages",
     "The average of 10, 20, and 30 is what? Explain how you calculate it.",
     ["average", "sum", "60", "divide", "20"],
     "Add the values to get 60, then divide by the number of values, which is 3. The average is 20."),

    ("Aptitude", "Beginner", "Ratios",
     "What does a ratio of 2:3 represent?",
     ["ratio", "comparison", "2", "3", "parts"],
     "A ratio of 2:3 compares two quantities. For every two parts of the first quantity, there are three parts of the second."),

    ("Aptitude", "Beginner", "Number Series",
     "Find the next number in the series 2, 4, 6, 8. Explain the pattern.",
     ["10", "addition", "2", "sequence", "pattern"],
     "The sequence increases by 2 each time. Adding 2 to 8 gives the next number, 10."),

    ("Aptitude", "Intermediate", "Profit and Loss",
     "An item is bought for 800 rupees and sold for 1000 rupees. Calculate the profit percentage.",
     ["cost price", "selling price", "profit", "200", "25 percent"],
     "Profit equals selling price minus cost price, which is 200. Profit percentage is 200 divided by 800 multiplied by 100, giving 25 percent."),

    ("Aptitude", "Intermediate", "Time and Work",
     "If a person completes a job in 10 days, what fraction of the work is completed in one day at a constant rate?",
     ["one tenth", "1/10", "work", "10 days", "rate"],
     "If the entire job takes 10 days at a constant rate, the person completes one tenth of the work per day."),

    ("Aptitude", "Intermediate", "Probability",
     "What is the probability of getting an even number when rolling a fair six-sided die?",
     ["even", "2", "4", "6", "one half"],
     "The even outcomes are 2, 4, and 6. There are three favorable outcomes out of six equally likely outcomes, so the probability is one half."),

    ("Aptitude", "Advanced", "Time Speed Distance",
     "A vehicle travels 120 kilometers in 2 hours. Explain how to calculate its average speed.",
     ["distance", "time", "120", "2 hours", "60 km"],
     "Average speed equals total distance divided by total time. Dividing 120 kilometers by 2 hours gives 60 kilometers per hour."),

    ("Aptitude", "Advanced", "Permutations",
     "What is the number of ways to arrange three distinct objects?",
     ["factorial", "3", "3!", "6", "permutation"],
     "The number of arrangements of three distinct objects is 3 factorial, which equals 3 multiplied by 2 multiplied by 1, or 6."),

    ("Aptitude", "Advanced", "Logical Reasoning",
     "How would you approach solving a logical reasoning puzzle with several conditions?",
     ["conditions", "constraints", "possibilities", "elimination", "verify"],
     "Identify all conditions and constraints, organize the information, evaluate possibilities systematically, eliminate contradictions, and verify the final arrangement."),
]


class Command(BaseCommand):
    help = "Import predefined mock interview questions."

    def handle(self, *args, **options):
        created_count = 0
        updated_count = 0

        for item in QUESTIONS:
            (
                subject,
                difficulty,
                topic,
                question_text,
                keywords,
                reference_answer,
            ) = item

            weights = {
                keyword: 1 for keyword in keywords
            }

            # Give core concepts slightly higher importance.
            if keywords:
                weights[keywords[0]] = 2

            question, created = InterviewQuestionBank.objects.update_or_create(
                subject=subject,
                difficulty=difficulty,
                question_text=question_text,
                defaults={
                    "topic": topic,
                    "expected_keywords": keywords,
                    "keyword_weights": weights,
                    "reference_answer": reference_answer,
                    "is_active": True,
                },
            )

            if created:
                created_count += 1
            else:
                updated_count += 1

        self.stdout.write(
            self.style.SUCCESS(
                f"Import completed. Created: {created_count}, "
                f"Updated: {updated_count}, Total dataset: {len(QUESTIONS)}"
            )
        )
