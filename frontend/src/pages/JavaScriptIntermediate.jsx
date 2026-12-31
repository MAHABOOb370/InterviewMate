
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const topics = [
    {
        title: "Advanced Functions and Arrow Functions",
        description: "Understand function expressions, arrow functions, callbacks, default parameters, and higher-order functions.",
        explanation: [
            {
                heading: "1. Function Expressions",
                content: "A function expression stores a function inside a variable. Unlike a function declaration, it is not available before its initialization."
            },
            {
                heading: "2. Arrow Functions",
                content: "Arrow functions provide shorter function syntax using the => symbol. They are commonly used for callbacks and array methods. Arrow functions do not have their own this value."
            },
            {
                heading: "3. Default Parameters",
                content: "Default parameters provide a value when an argument is missing or undefined."
            },
            {
                heading: "4. Callback Functions",
                content: "A callback is a function passed as an argument to another function. The receiving function can execute it when needed."
            },
            {
                heading: "5. Higher-Order Functions",
                content: "A higher-order function accepts another function as an argument or returns a function. Array methods such as map(), filter(), and reduce() are common examples."
            },
            {
                heading: "6. Anonymous Functions",
                content: "An anonymous function is a function without a name. It is often used as a callback or assigned to a variable."
            }
        ],
        syntax: `// Function expression
const greet = function(name) {
    return "Hello " + name;
};

// Arrow function
const add = (a, b) => a + b;

// Default parameter
function welcome(name = "Guest") {
    return "Welcome " + name;
}

// Callback function
function calculate(a, b, callback) {
    return callback(a, b);
}

const result = calculate(10, 5, (x, y) => x + y);

console.log(result);`,
        example: `<!DOCTYPE html>
<html>
<body>
    <h2>Advanced Functions</h2>
    <p id="result"></p>

    <script>
        const calculateTotal = (price, quantity = 1) => {
            return price * quantity;
        };

        function displayResult(total, callback) {
            document.getElementById("result").textContent =
                callback(total);
        }

        displayResult(
            calculateTotal(500, 3),
            total => "Total Price: ₹" + total
        );
    </script>
</body>
</html>`,
        output: "Total Price: ₹1500",
        realWorld: "Advanced functions are used in shopping cart calculations, form validation, event handling, reusable application logic, and API data processing.",
        keyPoints: [
            "Function expressions assign functions to variables.",
            "Arrow functions use the => symbol.",
            "Arrow functions do not have their own this.",
            "Default parameters provide fallback values.",
            "Callbacks are functions passed to other functions.",
            "Higher-order functions accept or return functions.",
            "Anonymous functions do not have a function name."
        ],
        practice: [
            {
                question: "Create an arrow function that calculates the square of a number.",
                code: `const square = number => number * number;

console.log(square(6));`,
                output: "36"
            },
            {
                question: "Create a function with a default parameter for a username.",
                code: `function greet(name = "Guest") {
    return "Hello " + name;
}

console.log(greet());
console.log(greet("Basha"));`,
                output: `Hello Guest
Hello Basha`
            }
        ],
        questions: [
            {
                question: "Which symbol is used to create an arrow function?",
                options: ["->", "=>", "::", "**"],
                answer: 1,
                explanation: "Arrow functions use the => symbol."
            },
            {
                question: "What is a callback function?",
                options: [
                    "A function passed as an argument to another function",
                    "A function that cannot return values",
                    "A function used only for loops",
                    "A variable declaration"
                ],
                answer: 0,
                explanation: "A callback is a function passed to another function to be executed by it."
            },
            {
                question: "What happens when an argument is undefined and a default parameter exists?",
                options: [
                    "The program stops",
                    "The default value is used",
                    "The function is deleted",
                    "The value becomes null"
                ],
                answer: 1,
                explanation: "A default parameter is used when the corresponding argument is missing or undefined."
            }
        ]
    },
    {
        title: "Array Methods: map, filter and reduce",
        description: "Transform, filter, and calculate array data using powerful built-in JavaScript methods.",
        explanation: [
            {
                heading: "1. What are Array Methods?",
                content: "Array methods are built-in functions that help you work with collections of data without manually writing every loop."
            },
            {
                heading: "2. map() Method",
                content: "map() creates a new array by applying a callback function to every element of the original array. The original array is not changed by map()."
            },
            {
                heading: "3. filter() Method",
                content: "filter() creates a new array containing only the elements that satisfy a condition."
            },
            {
                heading: "4. reduce() Method",
                content: "reduce() processes array elements and combines them into a single accumulated result, such as a total or an object."
            },
            {
                heading: "5. forEach() Method",
                content: "forEach() executes a callback for each array element. It is useful for performing an action on each item, but it does not return a new transformed array."
            },
            {
                heading: "6. find() and some()",
                content: "find() returns the first element that matches a condition. some() checks whether at least one element satisfies a condition and returns true or false."
            }
        ],
        syntax: `const numbers = [10, 20, 30, 40, 50];

// map()
const doubled = numbers.map(num => num * 2);

// filter()
const greaterThanTwenty = numbers.filter(
    num => num > 20
);

// reduce()
const total = numbers.reduce(
    (sum, num) => sum + num,
    0
);

// find()
const found = numbers.find(num => num > 25);

// some()
const hasLargeNumber = numbers.some(num => num > 40);

console.log(doubled);
console.log(greaterThanTwenty);
console.log(total);
console.log(found);
console.log(hasLargeNumber);`,
        example: `<!DOCTYPE html>
<html>
<body>
    <h2>Product Price Calculator</h2>
    <p id="result"></p>

    <script>
        const prices = [500, 1000, 1500, 2000];

        const discountedPrices = prices.map(
            price => price * 0.9
        );

        const expensiveProducts = prices.filter(
            price => price >= 1000
        );

        const total = prices.reduce(
            (sum, price) => sum + price,
            0
        );

        document.getElementById("result").textContent =
            "Discounted: " + discountedPrices.join(", ") +
            " | Expensive Products: " + expensiveProducts.join(", ") +
            " | Total: ₹" + total;
    </script>
</body>
</html>`,
        output: "Discounted: 450, 900, 1350, 1800 | Expensive Products: 1000, 1500, 2000 | Total: ₹5000",
        realWorld: "Array methods are used to filter products, calculate shopping cart totals, display student marks, transform API responses, and search records.",
        keyPoints: [
            "map() transforms every array element into a new array.",
            "filter() selects elements that satisfy a condition.",
            "reduce() combines array elements into one result.",
            "forEach() executes an action for each element.",
            "find() returns the first matching element.",
            "some() checks whether at least one element matches.",
            "map(), filter(), and reduce() do not directly mutate the original array."
        ],
        practice: [
            {
                question: "Use map() to multiply every number by 3.",
                code: `const numbers = [2, 4, 6, 8];

const result = numbers.map(
    number => number * 3
);

console.log(result);`,
                output: "[6, 12, 18, 24]"
            },
            {
                question: "Use filter() to select marks greater than or equal to 60.",
                code: `const marks = [45, 80, 55, 90, 65];

const passed = marks.filter(
    mark => mark >= 60
);

console.log(passed);`,
                output: "[80, 90, 65]"
            }
        ],
        questions: [
            {
                question: "Which method creates a new array by transforming every element?",
                options: ["filter()", "map()", "reduce()", "find()"],
                answer: 1,
                explanation: "map() applies a callback to every element and returns a new array."
            },
            {
                question: "Which method selects elements that satisfy a condition?",
                options: ["filter()", "map()", "forEach()", "push()"],
                answer: 0,
                explanation: "filter() returns a new array containing elements that pass the condition."
            },
            {
                question: "Which method is commonly used to calculate the total of an array?",
                options: ["find()", "some()", "reduce()", "shift()"],
                answer: 2,
                explanation: "reduce() combines array elements into one accumulated result."
            }
        ]
    },
    {
        title: "JavaScript Objects and Destructuring",
        description: "Work with complex objects, nested properties, object methods, spread syntax, and destructuring.",
        explanation: [
            {
                heading: "1. Advanced JavaScript Objects",
                content: "Objects store related data as key-value pairs. They can contain properties, methods, arrays, and even other nested objects."
            },
            {
                heading: "2. Object Methods",
                content: "An object method is a function stored as a property of an object. Methods allow objects to perform actions using their data."
            },
            {
                heading: "3. Nested Objects",
                content: "An object can contain another object as a property. Nested objects are useful for representing structured information such as employee details and addresses."
            },
            {
                heading: "4. Object Destructuring",
                content: "Destructuring extracts properties from an object into separate variables using a convenient syntax."
            },
            {
                heading: "5. Array Destructuring",
                content: "Array destructuring extracts array values into individual variables based on their positions."
            },
            {
                heading: "6. Spread with Objects",
                content: "The spread syntax (...) copies enumerable properties into a new object. It is useful for creating updated copies without changing the original object."
            }
        ],
        syntax: `// Object
const student = {
    name: "Basha",
    age: 22,
    course: "JavaScript",

    greet() {
        return "Hello " + this.name;
    }
};

// Object destructuring
const { name, age } = student;

// Array destructuring
const colors = ["Red", "Green", "Blue"];
const [first, second] = colors;

// Spread operator
const updatedStudent = {
    ...student,
    age: 23
};

console.log(name);
console.log(first);
console.log(updatedStudent);`,
        example: `<!DOCTYPE html>
<html>
<body>
    <h2>Employee Details</h2>
    <p id="result"></p>

    <script>
        const employee = {
            name: "Basha",
            role: "Developer",
            address: {
                city: "Bengaluru",
                country: "India"
            }
        };

        const {
            name,
            role,
            address: { city, country }
        } = employee;

        const output =
            "Name: " + name +
            " | Role: " + role +
            " | City: " + city +
            " | Country: " + country;

        document.getElementById("result").textContent = output;
    </script>
</body>
</html>`,
        output: "Name: Basha | Role: Developer | City: Bengaluru | Country: India",
        realWorld: "Objects and destructuring are used in React props, API responses, user profiles, employee records, and application configuration.",
        keyPoints: [
            "Objects store information using key-value pairs.",
            "Object methods are functions stored inside objects.",
            "Nested objects represent structured information.",
            "Object destructuring extracts properties into variables.",
            "Array destructuring extracts values by position.",
            "The spread syntax (...) copies properties into another object.",
            "Spread copies are shallow, so nested objects may still be shared."
        ],
        practice: [
            {
                question: "Use object destructuring to extract a student's name and age.",
                code: `const student = {
    name: "Basha",
    age: 22,
    course: "JavaScript"
};

const { name, age } = student;

console.log(name);
console.log(age);`,
                output: `Basha
22`
            },
            {
                question: "Create a new object using the spread operator and update the age.",
                code: `const student = {
    name: "Basha",
    age: 22
};

const updatedStudent = {
    ...student,
    age: 23
};

console.log(updatedStudent);`,
                output: "{ name: 'Basha', age: 23 }"
            }
        ],
        questions: [
            {
                question: "Which syntax extracts properties from an object?",
                options: ["Object mapping", "Destructuring", "Filtering", "Looping"],
                answer: 1,
                explanation: "Destructuring extracts object properties into variables."
            },
            {
                question: "Which symbol is used for spread syntax?",
                options: ["&&", "...", "===", "=>"],
                answer: 1,
                explanation: "Three dots (...) represent spread syntax."
            },
            {
                question: "What is a method inside an object?",
                options: [
                    "A property that stores a function",
                    "A CSS selector",
                    "A database table",
                    "An HTML element"
                ],
                answer: 0,
                explanation: "An object method is a function stored as an object property."
            }
        ]
    },
    {
        title: "DOM Manipulation and Events",
        description: "Select HTML elements, update webpage content, change styles, and respond to user events.",
        explanation: [
            {
                heading: "1. What is the DOM?",
                content: "DOM stands for Document Object Model. It represents an HTML document as a tree of objects that JavaScript can access and modify."
            },
            {
                heading: "2. Selecting Elements",
                content: "getElementById() selects an element by its ID. querySelector() selects the first element matching a CSS selector, while querySelectorAll() selects all matching elements."
            },
            {
                heading: "3. Changing Content",
                content: "textContent changes an element's text. innerHTML reads or updates HTML markup, so avoid inserting untrusted content with innerHTML."
            },
            {
                heading: "4. Changing CSS Styles",
                content: "JavaScript can update an element's style property or use classList methods such as add(), remove(), and toggle()."
            },
            {
                heading: "5. Event Handling",
                content: "Events represent actions such as clicks, keyboard input, form submission, and mouse movement. addEventListener() registers a function to respond to an event."
            },
            {
                heading: "6. Event Object",
                content: "The event object provides information about an event. For example, event.target identifies the element that triggered the event."
            }
        ],
        syntax: `// Select an element
const heading = document.getElementById("title");

// Update text
heading.textContent = "Welcome!";

// Select using CSS selector
const button = document.querySelector("button");

// Add event listener
button.addEventListener("click", function() {
    heading.textContent = "Button Clicked!";
});

// Add and remove CSS classes
heading.classList.add("active");
heading.classList.remove("active");
heading.classList.toggle("highlight");`,
        example: `<!DOCTYPE html>
<html>
<head>
    <title>DOM Events</title>
    <style>
        .active {
            color: green;
            font-weight: bold;
        }
    </style>
</head>
<body>
    <h2 id="title">Welcome</h2>

    <button id="changeButton">Change Message</button>

    <script>
        const title = document.getElementById("title");
        const button = document.getElementById("changeButton");

        button.addEventListener("click", function() {
            title.textContent = "JavaScript DOM is Working!";
            title.classList.add("active");
        });
    </script>
</body>
</html>`,
        output: "Initially, the heading displays Welcome. After clicking the button, it displays JavaScript DOM is Working! in green bold text.",
        realWorld: "DOM manipulation and events power dropdown menus, interactive forms, popup messages, tabs, search boxes, and dynamic dashboards.",
        keyPoints: [
            "DOM stands for Document Object Model.",
            "getElementById() selects an element by ID.",
            "querySelector() selects the first matching element.",
            "textContent updates text content.",
            "classList manages CSS classes.",
            "addEventListener() registers event handlers.",
            "Common events include click, input, change, and submit.",
            "Use event.preventDefault() to prevent a browser's default action when needed."
        ],
        practice: [
            {
                question: "Select a paragraph by ID and change its text when a button is clicked.",
                code: `const paragraph = document.getElementById("message");

const button = document.getElementById("btn");

button.addEventListener("click", () => {
    paragraph.textContent = "Message Updated!";
});`,
                output: "Clicking the button changes the paragraph to Message Updated!"
            },
            {
                question: "Add a CSS class to an HTML element using JavaScript.",
                code: `const heading = document.getElementById("title");

heading.classList.add("highlight");`,
                output: "The highlight class is added to the heading element."
            }
        ],
        questions: [
            {
                question: "What does DOM stand for?",
                options: [
                    "Data Object Management",
                    "Document Object Model",
                    "Digital Output Method",
                    "Document Oriented Module"
                ],
                answer: 1,
                explanation: "DOM stands for Document Object Model."
            },
            {
                question: "Which method registers an event handler?",
                options: ["addEventListener()", "getElementById()", "map()", "reduce()"],
                answer: 0,
                explanation: "addEventListener() registers a callback for a specified event."
            },
            {
                question: "Which property updates the text of an element?",
                options: ["classList", "textContent", "styleSheet", "src"],
                answer: 1,
                explanation: "textContent reads or updates the text content of an element."
            }
        ]
    },
    {
        title: "ES6 Features: Spread, Rest and Template Literals",
        description: "Explore modern JavaScript syntax that makes code shorter, cleaner, and easier to maintain.",
        explanation: [
            {
                heading: "1. What is ES6?",
                content: "ES6, also known as ECMAScript 2015, introduced important JavaScript features such as let, const, arrow functions, classes, template literals, and destructuring."
            },
            {
                heading: "2. Template Literals",
                content: "Template literals use backticks. They allow variables and expressions to be inserted into strings using ${}."
            },
            {
                heading: "3. Spread Operator",
                content: "The spread operator expands iterable values or object properties. It can be used to copy arrays, combine arrays, and create new objects."
            },
            {
                heading: "4. Rest Parameters",
                content: "Rest parameters collect multiple function arguments into a single array. They use the same ... syntax as spread, but their purpose is different."
            },
            {
                heading: "5. Default Parameters",
                content: "Default parameters provide fallback values for function parameters when an argument is missing or undefined."
            },
            {
                heading: "6. Enhanced Object Literals",
                content: "Modern JavaScript allows shorter object property and method syntax, making object creation cleaner."
            }
        ],
        syntax: `// Template literals
const name = "Basha";
const message = \`Hello, \${name}!\`;

// Spread operator
const first = [1, 2, 3];
const second = [...first, 4, 5];

// Rest parameters
function total(...numbers) {
    return numbers.reduce(
        (sum, number) => sum + number,
        0
    );
}

// Enhanced object literals
const age = 22;

const student = {
    name,
    age,
    greet() {
        return "Hello!";
    }
};

console.log(message);
console.log(second);
console.log(total(10, 20, 30));`,
        example: `<!DOCTYPE html>
<html>
<body>
    <h2>Modern JavaScript Features</h2>
    <p id="result"></p>

    <script>
        const name = "Basha";

        const marks = [80, 90, 85];

        const updatedMarks = [...marks, 95];

        function calculateTotal(...values) {
            return values.reduce(
                (sum, value) => sum + value,
                0
            );
        }

        const message = \`Student: \${name}\`;

        document.getElementById("result").textContent =
            message +
            " | Marks: " + updatedMarks.join(", ") +
            " | Total: " + calculateTotal(...updatedMarks);
    </script>
</body>
</html>`,
        output: "Student: Basha | Marks: 80, 90, 85, 95 | Total: 350",
        realWorld: "ES6 features are used in React components, API data handling, dynamic messages, function arguments, and modern frontend applications.",
        keyPoints: [
            "ES6 introduced many modern JavaScript features.",
            "Template literals use backticks.",
            "${} inserts expressions into template literals.",
            "Spread syntax expands arrays and object properties.",
            "Rest parameters collect multiple arguments into an array.",
            "Spread and rest use the same ... syntax but have different purposes.",
            "Default parameters provide fallback values.",
            "Enhanced object literals simplify object definitions."
        ],
        practice: [
            {
                question: "Use a template literal to display a person's name and age.",
                code: `const name = "Basha";
const age = 22;

const message = \`My name is \${name} and I am \${age} years old.\`;

console.log(message);`,
                output: "My name is Basha and I am 22 years old."
            },
            {
                question: "Use rest parameters to calculate the sum of numbers.",
                code: `function addNumbers(...numbers) {
    return numbers.reduce(
        (sum, number) => sum + number,
        0
    );
}

console.log(addNumbers(10, 20, 30, 40));`,
                output: "100"
            }
        ],
        questions: [
            {
                question: "Which characters are used for template literals?",
                options: ["Single quotes", "Double quotes", "Backticks", "Parentheses"],
                answer: 2,
                explanation: "Template literals use backticks (`) and support embedded expressions."
            },
            {
                question: "What does a rest parameter do?",
                options: [
                    "Expands an array",
                    "Collects multiple arguments into an array",
                    "Deletes an object",
                    "Stops a function"
                ],
                answer: 1,
                explanation: "Rest parameters collect remaining function arguments into an array."
            },
            {
                question: "Which syntax is used to expand an array into another array?",
                options: ["&&", "...", "===", "??"],
                answer: 1,
                explanation: "The spread syntax (...) expands iterable values."
            }
        ]
    },
    {
        title: "Promises and Asynchronous JavaScript",
        description: "Understand asynchronous operations, promises, promise states, and chaining.",
        explanation: [
            {
                heading: "1. Synchronous JavaScript",
                content: "Synchronous code executes one statement at a time in sequence. A slow operation can prevent later code in the same execution flow from running until it finishes."
            },
            {
                heading: "2. Asynchronous JavaScript",
                content: "Asynchronous programming allows operations such as network requests and timers to complete without requiring the entire application to wait in a blocking way."
            },
            {
                heading: "3. What is a Promise?",
                content: "A Promise is an object representing the eventual success or failure of an asynchronous operation."
            },
            {
                heading: "4. Promise States",
                content: "A promise starts as pending. It eventually becomes fulfilled when successful or rejected when it fails. A settled promise does not change state again."
            },
            {
                heading: "5. then() and catch()",
                content: "then() handles a fulfilled promise. catch() handles a rejection. Both return promises, allowing operations to be chained."
            },
            {
                heading: "6. finally() and Promise.all()",
                content: "finally() runs after a promise settles, regardless of success or failure. Promise.all() waits for all supplied promises to fulfill, but rejects if one of them rejects."
            }
        ],
        syntax: `// Create a Promise
const myPromise = new Promise((resolve, reject) => {
    const success = true;

    if (success) {
        resolve("Operation Successful");
    } else {
        reject("Operation Failed");
    }
});

// Handle Promise
myPromise
    .then(result => console.log(result))
    .catch(error => console.log(error))
    .finally(() => console.log("Finished"));

// Promise.all()
Promise.all([
    Promise.resolve("Task 1"),
    Promise.resolve("Task 2")
]).then(results => console.log(results));`,
        example: `<!DOCTYPE html>
<html>
<body>
    <h2>Promise Example</h2>
    <p id="result">Loading...</p>

    <script>
        function getStudent() {
            return new Promise((resolve) => {
                setTimeout(() => {
                    resolve("Student data loaded successfully!");
                }, 1000);
            });
        }

        getStudent()
            .then(message => {
                document.getElementById("result").textContent =
                    message;
            })
            .catch(error => {
                document.getElementById("result").textContent =
                    error;
            });
    </script>
</body>
</html>`,
        output: "After approximately one second, the page displays: Student data loaded successfully!",
        realWorld: "Promises are used for API requests, database operations, file processing, authentication requests, and other asynchronous tasks.",
        keyPoints: [
            "Synchronous code executes sequentially.",
            "Asynchronous programming handles operations that finish later.",
            "A Promise represents a future result.",
            "Promise states are pending, fulfilled, and rejected.",
            "resolve() fulfills a promise.",
            "reject() rejects a promise.",
            "then() handles fulfillment and catch() handles rejection.",
            "finally() runs after a promise settles.",
            "Promise.all() waits for all promises to fulfill."
        ],
        practice: [
            {
                question: "Create a Promise that resolves with a success message.",
                code: `const promise = new Promise((resolve) => {
    resolve("Success!");
});

promise.then(result => console.log(result));`,
                output: "Success!"
            },
            {
                question: "Handle a rejected Promise using catch().",
                code: `const promise = Promise.reject("Something went wrong");

promise
    .then(result => console.log(result))
    .catch(error => console.log(error));`,
                output: "Something went wrong"
            }
        ],
        questions: [
            {
                question: "How many main states does a JavaScript Promise have?",
                options: ["One", "Two", "Three", "Four"],
                answer: 2,
                explanation: "A Promise has three states: pending, fulfilled, and rejected."
            },
            {
                question: "Which method handles a rejected Promise?",
                options: ["then()", "catch()", "map()", "forEach()"],
                answer: 1,
                explanation: "catch() handles promise rejection."
            },
            {
                question: "Which method runs after a Promise settles, whether fulfilled or rejected?",
                options: ["finally()", "filter()", "reduce()", "push()"],
                answer: 0,
                explanation: "finally() runs after a promise settles, regardless of its outcome."
            }
        ]
    },
    {
        title: "Async/Await and Fetch API",
        description: "Write cleaner asynchronous code and communicate with APIs using async, await, and fetch.",
        explanation: [
            {
                heading: "1. What is async?",
                content: "The async keyword declares an asynchronous function. An async function always returns a Promise, even when it returns a normal value."
            },
            {
                heading: "2. What is await?",
                content: "The await keyword pauses execution inside an async function until a Promise settles. It can be used to obtain the fulfilled value or throw a rejection."
            },
            {
                heading: "3. What is the Fetch API?",
                content: "fetch() is a browser API used to make network requests. It returns a Promise that resolves to a Response object."
            },
            {
                heading: "4. Handling JSON",
                content: "The response.json() method reads the response body and parses it as JSON. It returns a Promise, so it is commonly used with await."
            },
            {
                heading: "5. Error Handling",
                content: "Use try...catch to handle errors during asynchronous operations. Also check response.ok because fetch() does not reject automatically for HTTP error status codes such as 404."
            },
            {
                heading: "6. GET and POST Requests",
                content: "GET requests retrieve data. POST requests send data to a server. With fetch(), POST requests commonly include a method, headers, and a JSON-stringified body."
            }
        ],
        syntax: `// Async function
async function getMessage() {
    return "Hello";
}

// Await
async function displayMessage() {
    const message = await getMessage();
    console.log(message);
}

// Fetch GET request
async function getUsers() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Request failed");
        }

        const users = await response.json();

        console.log(users);
    } catch (error) {
        console.log(error.message);
    }
}

displayMessage();
getUsers();`,
        example: `<!DOCTYPE html>
<html>
<body>
    <h2>Fetch API Example</h2>
    <button id="loadButton">Load Users</button>
    <p id="result">Click the button to load users.</p>

    <script>
        const button = document.getElementById("loadButton");
        const result = document.getElementById("result");

        async function loadUsers() {
            result.textContent = "Loading users...";

            try {
                const response = await fetch(
                    "https://jsonplaceholder.typicode.com/users"
                );

                if (!response.ok) {
                    throw new Error("Unable to load users");
                }

                const users = await response.json();

                result.textContent =
                    "First User: " + users[0].name;
            } catch (error) {
                result.textContent = error.message;
            }
        }

        button.addEventListener("click", loadUsers);
    </script>
</body>
</html>`,
        output: "After clicking Load Users, the first user's name from the API response is displayed. An error message is displayed if the request fails.",
        realWorld: "Async/await and fetch are used in login systems, product listings, weather applications, dashboards, student management systems, and frontend-backend communication.",
        keyPoints: [
            "async declares an asynchronous function.",
            "An async function always returns a Promise.",
            "await waits for a Promise inside an async function.",
            "fetch() sends network requests.",
            "fetch() returns a Promise containing a Response.",
            "response.json() parses JSON and returns a Promise.",
            "Check response.ok to detect HTTP error responses.",
            "Use try...catch for error handling.",
            "GET retrieves data and POST sends data.",
            "POST JSON requests commonly use Content-Type: application/json."
        ],
        practice: [
            {
                question: "Create an async function that returns a welcome message and display it using await.",
                code: `async function welcome() {
    return "Welcome to JavaScript!";
}

async function display() {
    const message = await welcome();
    console.log(message);
}

display();`,
                output: "Welcome to JavaScript!"
            },
            {
                question: "Write a fetch GET request to retrieve data from an API.",
                code: `async function getPosts() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts"
        );

        if (!response.ok) {
            throw new Error("Request failed");
        }

        const posts = await response.json();

        console.log(posts);
    } catch (error) {
        console.log(error.message);
    }
}

getPosts();`,
                output: "An array of post objects is displayed in the browser console when the request succeeds."
            }
        ],
        questions: [
            {
                question: "Which keyword declares an asynchronous function?",
                options: ["await", "async", "promise", "fetch"],
                answer: 1,
                explanation: "The async keyword declares an asynchronous function."
            },
            {
                question: "What does fetch() return?",
                options: [
                    "An array",
                    "A string",
                    "A Promise",
                    "A boolean"
                ],
                answer: 2,
                explanation: "fetch() returns a Promise that resolves to a Response object."
            },
            {
                question: "Why should we check response.ok after a fetch request?",
                options: [
                    "To convert CSS",
                    "To detect HTTP error status responses",
                    "To create an array",
                    "To stop JavaScript"
                ],
                answer: 1,
                explanation: "fetch() does not automatically reject for HTTP errors such as 404, so response.ok should be checked."
            }
        ]
    }
];

function JavaScriptIntermediate() {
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
                            /^javascript-intermediate-(\d+)$/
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
                    "Error loading JavaScript Intermediate progress:",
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
                    level: "Intermediate",
                    topic_key: `javascript-intermediate-${topicIndex + 1}`,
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
                "Error saving JavaScript Intermediate progress:",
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
                "Error saving JavaScript Intermediate quiz:",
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
                <p>Loading your JavaScript Intermediate course...</p>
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

                    <h1>JavaScript Intermediate Course</h1>

                    <p>
                        Improve your JavaScript skills with array methods,
                        objects, DOM manipulation, ES6, promises, and
                        asynchronous programming.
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
                            Take the JavaScript Intermediate assessment.
                        </p>

                        <button
                            onClick={() =>
                                navigate("/learning/javascript/intermediate/quiz")
                            }
                        >
                            Start Intermediate Quiz
                        </button>

                        <button
                            onClick={() =>
                                navigate("/learning/javascript/intermediate/editor")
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
                                                    name={`javascript-intermediate-${activeTopic}-${index}`}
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
                            <h2>🎉 JavaScript Intermediate Course Completed!</h2>

                            <p>
                                Congratulations! You have completed all seven
                                JavaScript Intermediate lessons.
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

export default JavaScriptIntermediate;
