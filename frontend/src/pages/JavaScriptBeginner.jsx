import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const topics = [
    {
        title: "Introduction to JavaScript",
        description: "Understand JavaScript, how it works, and how to add interactivity to web pages.",
        explanation: [
            { heading: "1. What is JavaScript?", content: "JavaScript is a programming language used to make websites interactive and dynamic. HTML creates the structure, CSS controls the appearance, and JavaScript adds behavior." },
            { heading: "2. Where does JavaScript run?", content: "JavaScript runs in web browsers and other environments. Browsers contain JavaScript engines that execute JavaScript code." },
            { heading: "3. Adding JavaScript to HTML", content: "Use the script element to include JavaScript in an HTML page. You can write JavaScript directly inside the HTML file or link an external JavaScript file." },
            { heading: "4. Internal JavaScript", content: "Internal JavaScript is written between opening and closing script tags in an HTML document." },
            { heading: "5. External JavaScript", content: "External JavaScript is stored in a separate .js file and connected using the src attribute. It makes code easier to organize and reuse." }
        ],
        syntax: `// Display a message
console.log("Hello JavaScript!");

// Display an alert
alert("Welcome!");

// Connect an external file
<script src="script.js" defer></script>`,
        example: `<!DOCTYPE html>
<html>
<head>
    <title>JavaScript Introduction</title>
</head>
<body>
    <h1>Welcome to JavaScript</h1>
    <p id="message">JavaScript makes websites interactive.</p>

    <button onclick="showMessage()">
        Click Me
    </button>

    <script>
        function showMessage() {
            document.getElementById("message").textContent =
                "Hello! JavaScript is working.";
        }
    </script>
</body>
</html>`,
        output: "A heading, paragraph, and button appear. When you click the button, the paragraph changes to 'Hello! JavaScript is working.'",
        realWorld: "JavaScript powers interactive menus, form validation, shopping carts, dashboards, games, and dynamic web applications.",
        keyPoints: [
            "JavaScript adds behavior to web pages.",
            "HTML provides structure and CSS provides styling.",
            "JavaScript can run in web browsers.",
            "console.log() displays information in the console.",
            "Internal JavaScript is written inside script tags.",
            "External JavaScript is stored in .js files.",
            "The defer attribute helps an external script execute after HTML parsing."
        ],
        practice: [
            {
                question: "Display your name in the browser console.",
                code: `console.log("Mulla Mahaboob Basha");`,
                output: "Mulla Mahaboob Basha appears in the browser console."
            },
            {
                question: "Display a welcome message when a button is clicked.",
                code: `function welcome() {
    alert("Welcome to JavaScript!");
}`,
                output: "Calling welcome() displays a browser alert with the welcome message."
            }
        ],
        questions: [
            {
                question: "What is JavaScript mainly used for?",
                options: ["Creating database tables", "Adding interactivity to web pages", "Writing only HTML", "Designing images"],
                answer: 1,
                explanation: "JavaScript adds behavior and interactivity to web pages."
            },
            {
                question: "Which HTML element is used to write JavaScript?",
                options: ["<style>", "<body>", "<script>", "<link>"],
                answer: 2,
                explanation: "The script element is used to include JavaScript in HTML."
            },
            {
                question: "Which method displays a message in the browser console?",
                options: ["console.log()", "document.write()", "alert.log()", "print()"],
                answer: 0,
                explanation: "console.log() writes information to the browser developer console."
            }
        ]
    },
    {
        title: "Variables: var, let and const",
        description: "Learn how to declare, store, update, and use values in JavaScript.",
        explanation: [
            { heading: "1. What are Variables?", content: "Variables are named containers used to store data. For example, a variable can store a student's name, age, or marks." },
            { heading: "2. var", content: "var declares a function-scoped or globally scoped variable. It can be redeclared and reassigned. It is generally avoided in modern JavaScript when let or const is more appropriate." },
            { heading: "3. let", content: "let declares a block-scoped variable. Its value can be reassigned, but it cannot be redeclared in the same scope." },
            { heading: "4. const", content: "const declares a block-scoped binding that cannot be reassigned. It must be initialized when declared. Objects and arrays declared with const can still have their contents changed." },
            { heading: "5. Variable Naming Rules", content: "Variable names can contain letters, digits, underscores, and dollar signs. They cannot start with a digit and are case-sensitive. Use meaningful names such as studentName." }
        ],
        syntax: `var name = "Basha";
name = "Mahaboob";

let age = 22;
age = 23;

const country = "India";

// Meaningful variable names
let studentMarks = 85;
const collegeName = "Engineering College";`,
        example: `<!DOCTYPE html>
<html>
<body>
    <h2>Student Details</h2>
    <p id="result"></p>

    <script>
        let studentName = "Basha";
        let age = 22;
        const course = "JavaScript";

        document.getElementById("result").textContent =
            "Name: " + studentName +
            " | Age: " + age +
            " | Course: " + course;
    </script>
</body>
</html>`,
        output: "Name: Basha | Age: 22 | Course: JavaScript",
        realWorld: "Variables store user details, product prices, login information, application settings, and values received from APIs.",
        keyPoints: [
            "Variables store data.",
            "var is function-scoped.",
            "let is block-scoped and can be reassigned.",
            "const is block-scoped and cannot be reassigned.",
            "const must be initialized when declared.",
            "JavaScript variable names are case-sensitive.",
            "Prefer const by default and use let when reassignment is needed."
        ],
        practice: [
            {
                question: "Create variables for a student's name and age using let.",
                code: `let studentName = "Basha";
let studentAge = 22;

console.log(studentName);
console.log(studentAge);`,
                output: "Basha and 22 appear in the console."
            },
            {
                question: "Create a constant for your country and display it.",
                code: `const country = "India";

console.log(country);`,
                output: "India appears in the console."
            }
        ],
        questions: [
            {
                question: "Which keyword declares a block-scoped variable that can be reassigned?",
                options: ["const", "let", "static", "final"],
                answer: 1,
                explanation: "let creates a block-scoped variable whose value can be reassigned."
            },
            {
                question: "Which keyword prevents reassignment of a variable binding?",
                options: ["var", "let", "const", "value"],
                answer: 2,
                explanation: "const prevents reassignment of the declared binding."
            },
            {
                question: "Which variable name is valid in JavaScript?",
                options: ["2name", "student-name", "studentName", "let"],
                answer: 2,
                explanation: "studentName is a valid identifier. Identifiers cannot start with a digit or contain a hyphen."
            }
        ]
    },
    {
        title: "Data Types and Operators",
        description: "Understand JavaScript data types and perform calculations and comparisons.",
        explanation: [
            { heading: "1. What are Data Types?", content: "Data types describe the kind of value stored in a variable. JavaScript has primitive types and the object type." },
            { heading: "2. Primitive Data Types", content: "Common primitive types are string, number, boolean, undefined, null, bigint, and symbol." },
            { heading: "3. Arithmetic Operators", content: "Arithmetic operators perform calculations. Examples include +, -, *, /, %, and **." },
            { heading: "4. Comparison Operators", content: "Comparison operators compare values and return true or false. Examples include ===, !==, >, <, >=, and <=." },
            { heading: "5. Logical Operators", content: "Logical AND (&&), OR (||), and NOT (!) combine or reverse boolean conditions." },
            { heading: "6. Type Checking", content: "The typeof operator helps identify the type of a value. For example, typeof 'Hello' returns 'string'." }
        ],
        syntax: `let name = "Basha";       // string
let age = 22;              // number
let isStudent = true;      // boolean
let result;                // undefined
let selectedValue = null;  // null

// Arithmetic
let total = 10 + 5;
let remainder = 10 % 3;

// Comparison
console.log(10 === 10);

// Logical
console.log(10 > 5 && 5 > 2);

// Type checking
console.log(typeof name);`,
        example: `<!DOCTYPE html>
<html>
<body>
    <h2>JavaScript Operators</h2>
    <p id="result"></p>

    <script>
        let firstNumber = 20;
        let secondNumber = 10;

        let addition = firstNumber + secondNumber;
        let multiplication = firstNumber * secondNumber;
        let comparison = firstNumber > secondNumber;

        document.getElementById("result").textContent =
            "Addition: " + addition +
            " | Multiplication: " + multiplication +
            " | Is first number greater? " + comparison;
    </script>
</body>
</html>`,
        output: "Addition: 30 | Multiplication: 200 | Is first number greater? true",
        realWorld: "Data types and operators are used in shopping calculations, marks calculations, salary applications, eligibility checks, and form validation.",
        keyPoints: [
            "String stores text.",
            "Number stores integers and decimal numbers.",
            "Boolean stores true or false.",
            "undefined means a value has not been assigned.",
            "null represents an intentional absence of value.",
            "=== compares values without type coercion.",
            "&& means AND, || means OR, and ! means NOT.",
            "typeof helps identify a value's type."
        ],
        practice: [
            {
                question: "Calculate the total price of two products.",
                code: `let productOne = 500;
let productTwo = 300;

let total = productOne + productTwo;

console.log("Total: " + total);`,
                output: "Total: 800"
            },
            {
                question: "Check whether a person is at least 18 years old.",
                code: `let age = 22;

let eligible = age >= 18;

console.log(eligible);`,
                output: "true"
            }
        ],
        questions: [
            {
                question: "Which data type stores true or false?",
                options: ["String", "Number", "Boolean", "Object"],
                answer: 2,
                explanation: "Boolean represents either true or false."
            },
            {
                question: "Which operator checks strict equality?",
                options: ["=", "==", "===", "!="],
                answer: 2,
                explanation: "=== compares both value and type without type coercion."
            },
            {
                question: "What is the result of 10 % 3?",
                options: ["3", "1", "0", "10"],
                answer: 1,
                explanation: "The remainder operator % returns the remainder. 10 divided by 3 leaves 1."
            }
        ]
    },
    {
        title: "Conditional Statements",
        description: "Make decisions in JavaScript using if, else, else if, and switch.",
        explanation: [
            { heading: "1. What are Conditional Statements?", content: "Conditional statements execute different blocks of code depending on whether a condition is true or false." },
            { heading: "2. if Statement", content: "The if statement executes its block only when its condition evaluates to true." },
            { heading: "3. if...else Statement", content: "The else block executes when the if condition is false." },
            { heading: "4. else if Statement", content: "else if checks additional conditions when earlier conditions are false. It is useful for grading systems and eligibility checks." },
            { heading: "5. switch Statement", content: "switch selects one block from several possible cases based on an expression. Use break to prevent execution from continuing into the next case when appropriate." },
            { heading: "6. Ternary Operator", content: "The ternary operator provides a short way to choose between two expressions using condition ? value1 : value2." }
        ],
        syntax: `let age = 22;

if (age >= 18) {
    console.log("Eligible");
} else {
    console.log("Not eligible");
}

// else if
let marks = 85;

if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 70) {
    console.log("Grade B");
} else {
    console.log("Grade C");
}

// Ternary
let result = age >= 18 ? "Adult" : "Minor";`,
        example: `<!DOCTYPE html>
<html>
<body>
    <h2>Student Grade Calculator</h2>

    <p id="result"></p>

    <script>
        let marks = 85;
        let grade;

        if (marks >= 90) {
            grade = "A";
        } else if (marks >= 75) {
            grade = "B";
        } else if (marks >= 50) {
            grade = "C";
        } else {
            grade = "Fail";
        }

        document.getElementById("result").textContent =
            "Marks: " + marks + " | Grade: " + grade;
    </script>
</body>
</html>`,
        output: "Marks: 85 | Grade: B",
        realWorld: "Conditional statements are used for login checks, payment status, student grades, discounts, age verification, and user permissions.",
        keyPoints: [
            "if executes code when a condition is true.",
            "else executes when the if condition is false.",
            "else if checks additional conditions.",
            "switch handles multiple possible cases.",
            "break prevents unwanted switch fall-through.",
            "The ternary operator is a short conditional expression.",
            "Use strict comparison operators when appropriate."
        ],
        practice: [
            {
                question: "Check whether a number is positive or negative.",
                code: `let number = 10;

if (number > 0) {
    console.log("Positive");
} else if (number < 0) {
    console.log("Negative");
} else {
    console.log("Zero");
}`,
                output: "Positive"
            },
            {
                question: "Check whether a student passed or failed with 40 marks as the minimum.",
                code: `let marks = 65;

if (marks >= 40) {
    console.log("Pass");
} else {
    console.log("Fail");
}`,
                output: "Pass"
            }
        ],
        questions: [
            {
                question: "Which statement executes code when a condition is true?",
                options: ["if", "for", "while", "function"],
                answer: 0,
                explanation: "The if statement executes its block when the condition evaluates to true."
            },
            {
                question: "Which statement is useful for selecting from multiple cases?",
                options: ["return", "switch", "break only", "const"],
                answer: 1,
                explanation: "switch selects a matching case from several possible cases."
            },
            {
                question: "What is the purpose of the ternary operator?",
                options: ["Repeat code", "Declare variables", "Choose between two expressions based on a condition", "Create arrays"],
                answer: 2,
                explanation: "The ternary operator evaluates a condition and returns one of two expressions."
            }
        ]
    },
    {
        title: "Loops in JavaScript",
        description: "Repeat tasks efficiently using for, while, do...while, and loop control statements.",
        explanation: [
            { heading: "1. What are Loops?", content: "Loops execute a block of code repeatedly while a condition is satisfied or for a specified number of iterations." },
            { heading: "2. for Loop", content: "A for loop has initialization, a condition, and an update expression. It is useful when the number of iterations is known." },
            { heading: "3. while Loop", content: "A while loop checks its condition before every iteration and runs while the condition is true." },
            { heading: "4. do...while Loop", content: "A do...while loop executes its body at least once before checking the condition." },
            { heading: "5. break Statement", content: "break immediately exits the nearest loop or switch statement." },
            { heading: "6. continue Statement", content: "continue skips the remaining statements in the current iteration and moves to the next iteration." }
        ],
        syntax: `// for loop
for (let i = 1; i <= 5; i++) {
    console.log(i);
}

// while loop
let count = 1;

while (count <= 5) {
    console.log(count);
    count++;
}

// do...while
let number = 1;

do {
    console.log(number);
    number++;
} while (number <= 5);`,
        example: `<!DOCTYPE html>
<html>
<body>
    <h2>Multiplication Table</h2>
    <p id="result"></p>

    <script>
        let number = 5;
        let output = "";

        for (let i = 1; i <= 10; i++) {
            output += number + " x " + i +
                " = " + (number * i) + "\\n";
        }

        document.getElementById("result").textContent = output;
    </script>
</body>
</html>`,
        output: `5 x 1 = 5
5 x 2 = 10
5 x 3 = 15
5 x 4 = 20
5 x 5 = 25
5 x 6 = 30
5 x 7 = 35
5 x 8 = 40
5 x 9 = 45
5 x 10 = 50`,
        realWorld: "Loops are used to display product lists, process student records, calculate totals, repeat API data processing, and generate reports.",
        keyPoints: [
            "Loops repeat a block of code.",
            "for is useful when iterations are known.",
            "while checks its condition before execution.",
            "do...while executes at least once.",
            "break exits the nearest loop.",
            "continue skips the current iteration.",
            "Update loop variables carefully to avoid infinite loops."
        ],
        practice: [
            {
                question: "Print numbers from 1 to 10 using a for loop.",
                code: `for (let i = 1; i <= 10; i++) {
    console.log(i);
}`,
                output: "Numbers 1 through 10 appear in the console."
            },
            {
                question: "Calculate the sum of numbers from 1 to 5.",
                code: `let sum = 0;

for (let i = 1; i <= 5; i++) {
    sum += i;
}

console.log("Sum: " + sum);`,
                output: "Sum: 15"
            }
        ],
        questions: [
            {
                question: "Which loop is commonly used when the number of iterations is known?",
                options: ["for", "switch", "if", "function"],
                answer: 0,
                explanation: "A for loop is commonly used when the number of iterations is known."
            },
            {
                question: "Which loop executes at least once?",
                options: ["for", "while", "do...while", "for...in"],
                answer: 2,
                explanation: "do...while checks its condition after executing the loop body."
            },
            {
                question: "Which keyword exits a loop immediately?",
                options: ["continue", "break", "return only", "skip"],
                answer: 1,
                explanation: "break exits the nearest enclosing loop immediately."
            }
        ]
    },
    {
        title: "Functions and Scope",
        description: "Create reusable functions, pass arguments, return values, and understand variable scope.",
        explanation: [
            { heading: "1. What is a Function?", content: "A function is a reusable block of code designed to perform a particular task. It runs when it is called." },
            { heading: "2. Function Declaration", content: "A function declaration uses the function keyword followed by a name, parameters, and a body." },
            { heading: "3. Parameters and Arguments", content: "Parameters are variable names in a function definition. Arguments are the actual values passed when the function is called." },
            { heading: "4. return Statement", content: "return sends a value back to the code that called the function and ends that function's execution." },
            { heading: "5. Arrow Functions", content: "Arrow functions provide a shorter syntax using =>. They are commonly used in callbacks and modern JavaScript." },
            { heading: "6. Variable Scope", content: "Global variables can be accessed from their applicable global scope. Local variables are available only within their function or block scope, depending on how they are declared." }
        ],
        syntax: `// Function declaration
function greet(name) {
    return "Hello " + name;
}

console.log(greet("Basha"));

// Arrow function
const add = (a, b) => {
    return a + b;
};

console.log(add(10, 20));

// Block scope
if (true) {
    let message = "Hello";
    console.log(message);
}`,
        example: `<!DOCTYPE html>
<html>
<body>
    <h2>Simple Calculator</h2>
    <p id="result"></p>

    <script>
        function addNumbers(a, b) {
            return a + b;
        }

        function multiplyNumbers(a, b) {
            return a * b;
        }

        let addition = addNumbers(10, 20);
        let multiplication = multiplyNumbers(10, 20);

        document.getElementById("result").textContent =
            "Addition: " + addition +
            " | Multiplication: " + multiplication;
    </script>
</body>
</html>`,
        output: "Addition: 30 | Multiplication: 200",
        realWorld: "Functions are used for login operations, calculations, form validation, reusable UI behavior, and processing data from APIs.",
        keyPoints: [
            "Functions make code reusable.",
            "Use function to declare a function.",
            "Parameters receive values and arguments supply them.",
            "return sends a value back from a function.",
            "Arrow functions use => syntax.",
            "let and const are block-scoped.",
            "var is function-scoped.",
            "Local variables are not automatically accessible outside their scope."
        ],
        practice: [
            {
                question: "Create a function that adds two numbers.",
                code: `function add(a, b) {
    return a + b;
}

console.log(add(10, 20));`,
                output: "30"
            },
            {
                question: "Create an arrow function that squares a number.",
                code: `const square = number => number * number;

console.log(square(5));`,
                output: "25"
            }
        ],
        questions: [
            {
                question: "Which keyword sends a value back from a function?",
                options: ["break", "return", "continue", "const"],
                answer: 1,
                explanation: "return sends a value back to the function caller."
            },
            {
                question: "Which symbol is used in arrow function syntax?",
                options: ["->", "=>", "::", "**"],
                answer: 1,
                explanation: "Arrow functions use the => syntax."
            },
            {
                question: "Which declaration is block-scoped?",
                options: ["var", "let", "Both var and let have function scope", "Neither"],
                answer: 1,
                explanation: "let is block-scoped, while var is function-scoped."
            }
        ]
    },
    {
        title: "Arrays and Objects",
        description: "Store collections of data and organize related information using arrays and objects.",
        explanation: [
            { heading: "1. What is an Array?", content: "An array stores multiple values in a single variable. Array elements are accessed using zero-based indexes." },
            { heading: "2. Creating Arrays", content: "Use square brackets [] to create an array. For example, let fruits = ['Apple', 'Mango', 'Orange']." },
            { heading: "3. Array Methods", content: "push() adds an element to the end, pop() removes the last element, unshift() adds an element at the beginning, and shift() removes the first element." },
            { heading: "4. What is an Object?", content: "An object stores related information as key-value pairs. It is useful for representing entities such as students, books, and products." },
            { heading: "5. Accessing Object Properties", content: "Use dot notation, such as student.name, or bracket notation, such as student['name'], to access object properties." },
            { heading: "6. Looping Through Arrays", content: "The for...of loop can iterate over array values. The forEach() method can also execute a callback for each array element." }
        ],
        syntax: `// Array
let fruits = ["Apple", "Mango", "Orange"];

console.log(fruits[0]);

fruits.push("Banana");
fruits.pop();

// Object
let student = {
    name: "Basha",
    age: 22,
    course: "JavaScript"
};

console.log(student.name);
console.log(student["course"]);

// Loop through an array
for (let fruit of fruits) {
    console.log(fruit);
}`,
        example: `<!DOCTYPE html>
<html>
<body>
    <h2>Student Information</h2>
    <p id="result"></p>

    <script>
        let student = {
            name: "Basha",
            age: 22,
            course: "JavaScript",
            skills: ["HTML", "CSS", "JavaScript"]
        };

        let output = "Name: " + student.name +
            "\\nAge: " + student.age +
            "\\nCourse: " + student.course +
            "\\nSkills: " + student.skills.join(", ");

        document.getElementById("result").textContent = output;
    </script>
</body>
</html>`,
        output: `Name: Basha
Age: 22
Course: JavaScript
Skills: HTML, CSS, JavaScript`,
        realWorld: "Arrays and objects are used in ecommerce product lists, student management systems, shopping carts, user profiles, and API responses.",
        keyPoints: [
            "Arrays store multiple values.",
            "Array indexes start at zero.",
            "push() adds an element at the end.",
            "pop() removes the last element.",
            "Objects store key-value pairs.",
            "Dot notation and bracket notation access object properties.",
            "for...of iterates over iterable values.",
            "Objects can contain arrays and other objects."
        ],
        practice: [
            {
                question: "Create an array of three programming languages and add one more.",
                code: `let languages = ["Python", "Java", "JavaScript"];

languages.push("React");

console.log(languages);`,
                output: `["Python", "Java", "JavaScript", "React"]`
            },
            {
                question: "Create a student object and display the student's name.",
                code: `let student = {
    name: "Basha",
    age: 22,
    course: "JavaScript"
};

console.log(student.name);`,
                output: "Basha"
            }
        ],
        questions: [
            {
                question: "What is the first index of a JavaScript array?",
                options: ["1", "-1", "0", "2"],
                answer: 2,
                explanation: "JavaScript arrays use zero-based indexing, so the first element is at index 0."
            },
            {
                question: "Which method adds an element to the end of an array?",
                options: ["pop()", "push()", "shift()", "slice()"],
                answer: 1,
                explanation: "push() adds one or more elements to the end of an array."
            },
            {
                question: "How do you access the name property of a student object?",
                options: ["student->name", "student.name", "student:name", "student/name"],
                answer: 1,
                explanation: "Dot notation accesses an object property using objectName.propertyName."
            }
        ]
    }
];

function JavaScriptBeginner() {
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
            const token = localStorage.getItem("accessToken");

            if (!token) {
                navigate("/login");
                return;
            }

            try {
                const response = await API.get("learning/progress/", {
                    params: {
                        subject: "JavaScript",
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
                            /^javascript-beginner-(\d+)$/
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
                    "Error loading JavaScript Beginner progress:",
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
    }, [navigate]);

    const saveLessonCompletion = async (topicIndex = activeTopic) => {
        if (completedTopics.includes(topicIndex)) return true;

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
                    subject: "JavaScript",
                    level: "Beginner",
                    topic_key: `javascript-beginner-${topicIndex + 1}`,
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
                "Error saving JavaScript Beginner progress:",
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

    const markCompleted = async () => {
        if (
            completedTopics.includes(activeTopic) ||
            savingProgress ||
            savingQuiz ||
            loadingProgress
        ) return;

        await saveLessonCompletion(activeTopic);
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

    const score = topic.questions.filter(
        (question, index) => selectedAnswers[index] === question.answer
    ).length;

    const percentage = Math.round(
        (score / topic.questions.length) * 100
    );

    const saveQuizResult = async () => {
        if (savingQuiz || quizSaved) return;

        const token = localStorage.getItem("accessToken");

        if (!token) {
            setQuizSaveError("Please login to save your quiz result.");
            return;
        }

        try {
            setSavingQuiz(true);
            setQuizSaveError("");

            await API.post(
                "learning/quizzes/",
                {
                    subject: "JavaScript",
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
                "Error saving JavaScript Beginner quiz:",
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

    const submitQuiz = async () => {
        if (
            Object.keys(selectedAnswers).length !== topic.questions.length ||
            savingQuiz ||
            quizSubmitted
        ) return;

        setQuizSubmitted(true);
        await saveQuizResult();
    };

    const retryQuizSave = async () => {
        if (savingQuiz || quizSaved) return;
        await saveQuizResult();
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

    if (loadingProgress) {
        return (
            <div className="beginner-container">
                <p>Loading your JavaScript Beginner course...</p>
            </div>
        );
    }

    return (
        <div className="beginner-container">
            <nav className="beginner-navbar">
                <h2>InterviewMate</h2>

                <button onClick={() => navigate("/learning/javascript")}>
                    Back to JavaScript Course
                </button>
            </nav>

            <header className="beginner-header">
                <div>
                    <span className="beginner-tag">
                        JAVASCRIPT LEARNING PATH
                    </span>

                    <h1>JavaScript Beginner Course</h1>

                    <p>
                        Learn JavaScript fundamentals, variables, data types,
                        conditions, loops, functions, arrays, and objects.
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

                        <p>
                            Take the JavaScript Beginner assessment.
                        </p>

                        <button
                            onClick={() =>
                                navigate("/learning/javascript/beginner/quiz")
                            }
                        >
                            Start Beginner Quiz
                        </button>

                        <button
                            onClick={() =>
                                navigate("/learning/javascript/beginner/editor")
                            }
                        >
                            Open JavaScript Editor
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
                        <h2>📝 JavaScript Syntax</h2>
                        <pre><code>{topic.syntax}</code></pre>
                    </div>

                    <div className="lesson-section">
                        <h2>💻 Practical Example</h2>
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
                                                    name={`javascript-beginner-${activeTopic}-${index}`}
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
                                            disabled={savingQuiz || quizSaved}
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
                            <h2>🎉 JavaScript Beginner Course Completed!</h2>

                            <p>
                                Congratulations! You have completed all seven
                                JavaScript Beginner lessons.
                            </p>

                            <button
                                className="complete-btn"
                                onClick={() => navigate("/learning/javascript")}
                            >
                                Back to JavaScript Course
                            </button>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}

export default JavaScriptBeginner;