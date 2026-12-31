
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const topics = [
    {
        title: "Closures and Lexical Scope",
        description: "Understand how functions remember variables and how lexical scope works in JavaScript.",
        explanation: [
            {
                heading: "1. What is Lexical Scope?",
                content: "Lexical scope means a function can access variables based on where the function is written in the source code. Inner functions can access variables from their outer functions."
            },
            {
                heading: "2. What is a Closure?",
                content: "A closure is created when an inner function remembers and accesses variables from its outer function, even after the outer function has finished executing."
            },
            {
                heading: "3. Practical Use of Closures",
                content: "Closures are useful for data privacy, maintaining state, callbacks, and creating functions with remembered values."
            },
            {
                heading: "4. Closures and Data Privacy",
                content: "Variables inside a function can be protected from direct outside access. Inner functions can provide controlled access to those variables."
            }
        ],
        syntax: `function outerFunction() {
    let message = "Hello";

    function innerFunction() {
        console.log(message);
    }

    return innerFunction;
}

const result = outerFunction();
result();`,
        example: `function createCounter() {
    let count = 0;

    return function () {
        count++;
        return count;
    };
}

const counter = createCounter();

console.log(counter());
console.log(counter());
console.log(counter());`,
        output: `1
2
3`,
        realWorld: "Closures are used in counters, private variables, event handlers, and functions that need to remember previous values.",
        keyPoints: [
            "Lexical scope depends on where code is written.",
            "Inner functions can access outer function variables.",
            "Closures remember variables from their outer scope.",
            "Closures can help create private data.",
            "Closures are useful for maintaining state."
        ],
        practice: [
            {
                question: "Create a counter using a closure.",
                code: `function createCounter() {
    let count = 0;

    return function () {
        count++;
        console.log(count);
    };
}

const counter = createCounter();

counter();
counter();
counter();`,
                output: "1, 2, 3"
            },
            {
                question: "Create a function that remembers a user's name.",
                code: `function greeting(name) {
    return function () {
        console.log("Hello " + name);
    };
}

const greet = greeting("Basha");

greet();`,
                output: "Hello Basha"
            }
        ],
        questions: [
            {
                question: "What is a closure?",
                options: [
                    "A function that remembers its outer scope",
                    "A loop inside a function",
                    "A JavaScript object",
                    "A type of variable"
                ],
                answer: 0,
                explanation: "A closure allows a function to remember and access variables from its outer lexical scope."
            },
            {
                question: "Which scope determines variable access in JavaScript?",
                options: [
                    "Global scope only",
                    "Lexical scope",
                    "HTML scope",
                    "CSS scope"
                ],
                answer: 1,
                explanation: "JavaScript uses lexical scoping, which is determined by where functions and blocks are written."
            },
            {
                question: "Which is a common use of closures?",
                options: [
                    "Styling HTML",
                    "Creating database tables",
                    "Maintaining private state",
                    "Writing CSS selectors"
                ],
                answer: 2,
                explanation: "Closures can maintain private state between function calls."
            }
        ]
    },
    {
        title: "Execution Context and Event Loop",
        description: "Learn how JavaScript executes code and handles asynchronous operations.",
        explanation: [
            {
                heading: "1. What is Execution Context?",
                content: "An execution context is the environment in which JavaScript code is evaluated and executed. It contains information about variables, functions, and the current execution."
            },
            {
                heading: "2. Types of Execution Context",
                content: "JavaScript commonly uses a global execution context and function execution contexts. A new function execution context is created when a function is called."
            },
            {
                heading: "3. Call Stack",
                content: "The call stack keeps track of function calls. JavaScript executes synchronous functions using this stack. A function call is added to the stack and removed when it finishes."
            },
            {
                heading: "4. Event Loop",
                content: "The event loop coordinates the call stack and queued asynchronous callbacks. Promise callbacks use the microtask queue, while callbacks such as setTimeout use task queues."
            }
        ],
        syntax: `console.log("Start");

setTimeout(() => {
    console.log("Timer");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise");
});

console.log("End");`,
        example: `console.log("A");

setTimeout(() => {
    console.log("B");
}, 0);

Promise.resolve().then(() => {
    console.log("C");
});

console.log("D");`,
        output: `A
D
C
B`,
        realWorld: "The event loop allows web applications to handle user interactions, timers, and network responses without blocking normal JavaScript execution.",
        keyPoints: [
            "Execution context is where JavaScript code runs.",
            "The call stack manages function execution.",
            "Synchronous code runs before queued callbacks.",
            "Promise callbacks are processed as microtasks.",
            "The event loop coordinates asynchronous execution."
        ],
        practice: [
            {
                question: "Predict the output of this code.",
                code: `console.log("One");

setTimeout(() => {
    console.log("Two");
}, 0);

console.log("Three");`,
                output: `One
Three
Two`
            },
            {
                question: "Understand the order of Promise and timer callbacks.",
                code: `console.log("Start");

setTimeout(() => console.log("Timer"), 0);

Promise.resolve().then(() => {
    console.log("Promise");
});

console.log("Finish");`,
                output: `Start
Finish
Promise
Timer`
            }
        ],
        questions: [
            {
                question: "What does the call stack manage?",
                options: [
                    "CSS styles",
                    "Function execution",
                    "Database records",
                    "HTML elements"
                ],
                answer: 1,
                explanation: "The call stack tracks function calls and their execution."
            },
            {
                question: "Which queue handles Promise callbacks?",
                options: [
                    "Microtask queue",
                    "CSS queue",
                    "HTML queue",
                    "Database queue"
                ],
                answer: 0,
                explanation: "Promise callbacks are scheduled as microtasks."
            },
            {
                question: "Which normally executes first?",
                options: [
                    "setTimeout callback",
                    "Promise callback",
                    "Synchronous code",
                    "All execute simultaneously"
                ],
                answer: 2,
                explanation: "Synchronous code runs first. Queued microtasks and tasks run afterward."
            }
        ]
    },
    {
        title: "Advanced Array Methods and Functional Programming",
        description: "Use modern array methods and functional programming techniques to process data efficiently.",
        explanation: [
            {
                heading: "1. map()",
                content: "map() creates a new array by applying a function to every element of the original array."
            },
            {
                heading: "2. filter()",
                content: "filter() creates a new array containing only the elements that satisfy a given condition."
            },
            {
                heading: "3. reduce()",
                content: "reduce() processes array elements and combines them into a single accumulated result, such as a total or object."
            },
            {
                heading: "4. Functional Programming",
                content: "Functional programming encourages reusable functions, predictable results, and avoiding unnecessary changes to existing data."
            }
        ],
        syntax: `const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.map(n => n * 2);

const even = numbers.filter(n => n % 2 === 0);

const total = numbers.reduce(
    (sum, n) => sum + n,
    0
);`,
        example: `const students = [
    { name: "Ravi", marks: 80 },
    { name: "Priya", marks: 90 },
    { name: "Kiran", marks: 65 }
];

const passedStudents = students.filter(
    student => student.marks >= 70
);

const names = passedStudents.map(
    student => student.name
);

console.log(names);`,
        output: `["Ravi", "Priya"]`,
        realWorld: "These methods are commonly used to filter product lists, calculate shopping cart totals, transform API responses, and display student records.",
        keyPoints: [
            "map() transforms array elements.",
            "filter() selects matching elements.",
            "reduce() combines elements into one result.",
            "These methods return new results instead of directly changing the original array.",
            "Arrow functions are commonly used with array methods."
        ],
        practice: [
            {
                question: "Use map() to calculate the square of every number.",
                code: `const numbers = [2, 3, 4, 5];

const squares = numbers.map(
    number => number * number
);

console.log(squares);`,
                output: "[4, 9, 16, 25]"
            },
            {
                question: "Use filter() and reduce() to find the total of even numbers.",
                code: `const numbers = [10, 15, 20, 25, 30];

const evenNumbers = numbers.filter(
    number => number % 2 === 0
);

const total = evenNumbers.reduce(
    (sum, number) => sum + number,
    0
);

console.log(total);`,
                output: "60"
            }
        ],
        questions: [
            {
                question: "Which method transforms every element into a new array?",
                options: ["filter()", "map()", "reduce()", "find()"],
                answer: 1,
                explanation: "map() applies a callback to every element and returns a new array."
            },
            {
                question: "Which method selects elements based on a condition?",
                options: ["filter()", "map()", "join()", "push()"],
                answer: 0,
                explanation: "filter() returns elements for which the callback condition is true."
            },
            {
                question: "Which method is commonly used to calculate a total?",
                options: ["forEach()", "slice()", "reduce()", "includes()"],
                answer: 2,
                explanation: "reduce() accumulates array values into a single result."
            }
        ]
    },
    {
        title: "Prototypes and Inheritance",
        description: "Understand JavaScript's prototype system and how objects can share properties and methods.",
        explanation: [
            {
                heading: "1. What is a Prototype?",
                content: "Every ordinary JavaScript object has an internal prototype link. This link allows the object to access properties and methods from another object."
            },
            {
                heading: "2. Prototype Chain",
                content: "When JavaScript cannot find a property directly on an object, it checks the object's prototype. This process continues through the prototype chain until the property is found or the chain ends."
            },
            {
                heading: "3. Constructor Functions",
                content: "Constructor functions can create objects using the new keyword. Methods added to the constructor's prototype can be shared by objects created from it."
            },
            {
                heading: "4. Class Inheritance",
                content: "JavaScript classes provide syntax for creating objects and inheritance. The extends keyword creates a subclass, and super() calls the parent constructor."
            }
        ],
        syntax: `class Animal {
    constructor(name) {
        this.name = name;
    }

    speak() {
        console.log(this.name + " makes a sound");
    }
}

class Dog extends Animal {
    speak() {
        console.log(this.name + " barks");
    }
}`,
        example: `class Employee {
    constructor(name) {
        this.name = name;
    }

    introduce() {
        console.log("Employee: " + this.name);
    }
}

class Developer extends Employee {
    constructor(name, skill) {
        super(name);
        this.skill = skill;
    }

    showSkill() {
        console.log(this.skill);
    }
}

const developer = new Developer("Ravi", "JavaScript");

developer.introduce();
developer.showSkill();`,
        output: `Employee: Ravi
JavaScript`,
        realWorld: "Inheritance helps applications share common behavior between related objects, such as employees, managers, customers, and different product types.",
        keyPoints: [
            "Objects can inherit properties through prototypes.",
            "JavaScript uses a prototype chain for property lookup.",
            "Constructor functions can create related objects.",
            "Classes provide syntax for object-oriented programming.",
            "extends creates a subclass.",
            "super() calls the parent constructor."
        ],
        practice: [
            {
                question: "Create a Person class and inherit it using a Student class.",
                code: `class Person {
    constructor(name) {
        this.name = name;
    }

    showName() {
        console.log(this.name);
    }
}

class Student extends Person {
    study() {
        console.log("Student is studying");
    }
}

const student = new Student("Priya");

student.showName();
student.study();`,
                output: `Priya
Student is studying`
            },
            {
                question: "Create a shared method using a constructor prototype.",
                code: `function User(name) {
    this.name = name;
}

User.prototype.greet = function () {
    console.log("Hello " + this.name);
};

const user1 = new User("Basha");

user1.greet();`,
                output: "Hello Basha"
            }
        ],
        questions: [
            {
                question: "What is the purpose of a prototype?",
                options: [
                    "To style web pages",
                    "To enable property and method inheritance",
                    "To create HTML files",
                    "To store CSS"
                ],
                answer: 1,
                explanation: "Prototypes allow objects to access shared properties and methods through the prototype chain."
            },
            {
                question: "Which keyword is used for class inheritance?",
                options: ["extends", "include", "inherits", "prototype"],
                answer: 0,
                explanation: "The extends keyword creates a subclass from another class."
            },
            {
                question: "What does super() do inside a subclass constructor?",
                options: [
                    "Deletes the parent class",
                    "Creates a loop",
                    "Calls the parent constructor",
                    "Changes the prototype name"
                ],
                answer: 2,
                explanation: "super() calls the parent class constructor and initializes inherited properties."
            }
        ]
    },
    {
        title: "Advanced Promises and Async/Await",
        description: "Handle asynchronous operations using Promises, chaining, error handling, and async/await.",
        explanation: [
            {
                heading: "1. Promise States",
                content: "A Promise represents the eventual result of an asynchronous operation. It can be pending, fulfilled, or rejected."
            },
            {
                heading: "2. Promise Chaining",
                content: "then() handles a fulfilled result and can return another value or Promise. catch() handles errors in the chain."
            },
            {
                heading: "3. Async and Await",
                content: "An async function always returns a Promise. The await keyword pauses that async function until the awaited Promise settles."
            },
            {
                heading: "4. Promise.all()",
                content: "Promise.all() waits for all supplied Promises to fulfill. If one rejects, the returned Promise rejects. Other useful methods include Promise.allSettled(), Promise.race(), and Promise.any()."
            }
        ],
        syntax: `async function getData() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Request failed");
        }

        const data = await response.json();

        console.log(data);
    } catch (error) {
        console.log(error.message);
    }
}

getData();`,
        example: `function getUser() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("User data loaded");
        }, 1000);
    });
}

async function displayUser() {
    try {
        const result = await getUser();
        console.log(result);
    } catch (error) {
        console.log(error);
    }
}

displayUser();`,
        output: `User data loaded`,
        realWorld: "Asynchronous JavaScript is used when fetching data from APIs, loading user information, submitting forms, and communicating with servers.",
        keyPoints: [
            "A Promise represents an asynchronous result.",
            "Promise states are pending, fulfilled, and rejected.",
            "then() handles fulfillment.",
            "catch() handles rejection.",
            "async functions return Promises.",
            "await is used inside async functions.",
            "try/catch can handle asynchronous errors."
        ],
        practice: [
            {
                question: "Create a Promise that resolves after one second.",
                code: `const myPromise = new Promise((resolve) => {
    setTimeout(() => {
        resolve("Task completed");
    }, 1000);
});

myPromise.then(result => {
    console.log(result);
});`,
                output: "Task completed"
            },
            {
                question: "Use Promise.all() to process multiple Promises.",
                code: `const first = Promise.resolve("Python");
const second = Promise.resolve("JavaScript");
const third = Promise.resolve("SQL");

Promise.all([first, second, third])
    .then(results => {
        console.log(results);
    })
    .catch(error => {
        console.log(error);
    });`,
                output: `["Python", "JavaScript", "SQL"]`
            }
        ],
        questions: [
            {
                question: "How many main states does a Promise have?",
                options: ["One", "Two", "Three", "Four"],
                answer: 2,
                explanation: "A Promise can be pending, fulfilled, or rejected."
            },
            {
                question: "Which keyword waits for a Promise inside an async function?",
                options: ["wait", "await", "async", "then"],
                answer: 1,
                explanation: "await pauses the execution of the surrounding async function until the Promise settles."
            },
            {
                question: "What happens when one Promise rejects in Promise.all()?",
                options: [
                    "The result always succeeds",
                    "The rejected Promise is ignored",
                    "The returned Promise rejects",
                    "All Promises are converted to strings"
                ],
                answer: 2,
                explanation: "Promise.all() rejects when one of its input Promises rejects."
            }
        ]
    },
    {
        title: "JavaScript Modules and Design Patterns",
        description: "Organize JavaScript applications using modules and reusable software design patterns.",
        explanation: [
            {
                heading: "1. What are JavaScript Modules?",
                content: "Modules allow JavaScript code to be divided into separate files. Each module can export functions, variables, or classes for other modules to use."
            },
            {
                heading: "2. Named and Default Exports",
                content: "Named exports allow multiple values to be exported from a file. A default export provides one main exported value from a module."
            },
            {
                heading: "3. Importing Modules",
                content: "The import keyword allows another module to access exported values. This makes applications easier to organize and maintain."
            },
            {
                heading: "4. Design Patterns",
                content: "Design patterns are reusable approaches to common software design problems. Examples include the Module Pattern, Factory Pattern, and Observer Pattern."
            }
        ],
        syntax: `// math.js

export function add(a, b) {
    return a + b;
}

export default function multiply(a, b) {
    return a * b;
}

// app.js

import multiply, { add } from "./math.js";

console.log(add(10, 20));
console.log(multiply(5, 4));`,
        example: `// userFactory.js

function createUser(name, role) {
    return {
        name,
        role,

        display() {
            console.log(
                this.name + " - " + this.role
            );
        }
    };
}

export default createUser;

// app.js

import createUser from "./userFactory.js";

const user = createUser("Basha", "Developer");

user.display();`,
        output: `Basha - Developer`,
        realWorld: "Modules and design patterns help developers organize large applications, reuse code, and separate responsibilities across files.",
        keyPoints: [
            "Modules organize code into separate files.",
            "export makes values available to other modules.",
            "import uses exported values.",
            "Named exports can export multiple values.",
            "A module can have one default export.",
            "Design patterns provide reusable solutions to common design problems."
        ],
        practice: [
            {
                question: "Create a module that exports an addition function.",
                code: `// calculator.js

export function add(a, b) {
    return a + b;
}

// app.js

import { add } from "./calculator.js";

console.log(add(15, 5));`,
                output: "20"
            },
            {
                question: "Create a factory function for student objects.",
                code: `function createStudent(name, course) {
    return {
        name,
        course,

        display() {
            console.log(this.name + " studies " + this.course);
        }
    };
}

const student = createStudent("Priya", "JavaScript");

student.display();`,
                output: "Priya studies JavaScript"
            }
        ],
        questions: [
            {
                question: "Which keyword exports a value from a JavaScript module?",
                options: ["send", "export", "share", "return"],
                answer: 1,
                explanation: "The export keyword makes functions, variables, or classes available to other modules."
            },
            {
                question: "Which keyword imports exported values?",
                options: ["include", "require", "import", "load"],
                answer: 2,
                explanation: "The import keyword is used to access exported module values."
            },
            {
                question: "What is a design pattern?",
                options: [
                    "A CSS property",
                    "A reusable solution to a common design problem",
                    "A database column",
                    "A JavaScript data type"
                ],
                answer: 1,
                explanation: "Design patterns are reusable approaches to recurring software design problems."
            }
        ]
    }
];

function JavaScriptAdvanced() {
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

    // Load saved JavaScript Advanced progress.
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
                        level: "Advanced"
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
                            /^javascript-advanced-(\d+)$/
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
                    "Error loading JavaScript Advanced progress:",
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
                    subject: "JavaScript",
                    level: "Advanced",
                    topic_key: `javascript-advanced-${topicIndex + 1}`,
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
                "Error saving JavaScript Advanced progress:",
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
                    subject: "JavaScript",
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
                "Error saving JavaScript Advanced quiz:",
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
                <p>Loading your JavaScript course...</p>
            </div>
        );
    }

    return (
        <div className="beginner-container">

            {/* Navbar */}
            <nav className="beginner-navbar">
                <h2>InterviewMate</h2>

                <button onClick={() => navigate("/learning/javascript")}>
                    Back to JavaScript Course
                </button>
            </nav>

            {/* Course Header */}
            <header className="beginner-header">
                <div>
                    <span className="beginner-tag">
                        JAVASCRIPT LEARNING PATH
                    </span>

                    <h1>JavaScript Advanced Course</h1>

                    <p>
                        Master advanced JavaScript concepts including closures,
                        event loop, functional programming, prototypes,
                        asynchronous programming, and modules.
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
                            Take the JavaScript Advanced assessment.
                        </p>

                        <button
                            onClick={() =>
                                navigate("/learning/javascript/advanced/quiz")
                            }
                        >
                            Start Advanced Quiz
                        </button>

                        <button
                            onClick={() =>
                                navigate("/learning/javascript/advanced/editor")
                            }
                        >
                            Open JavaScript Editor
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

                    {/* JavaScript Syntax */}
                    <div className="lesson-section">
                        <h2>📝 JavaScript Syntax</h2>

                        <pre>
                            <code>{topic.syntax}</code>
                        </pre>
                    </div>

                    {/* Practical Example */}
                    <div className="lesson-section">
                        <h2>💻 Practical JavaScript Example</h2>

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
                                                    name={`javascript-advanced-question-${activeTopic}-${index}`}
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
                            <h2>🎉 JavaScript Advanced Course Completed!</h2>

                            <p>
                                Congratulations! You have completed all {topics.length} JavaScript Advanced lessons.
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

export default JavaScriptAdvanced;
