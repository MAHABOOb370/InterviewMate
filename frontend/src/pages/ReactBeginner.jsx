import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const topics = [
    {
        title: "Introduction to React.js",
        description: "Understand React, its features, components and how to create your first React application.",
        explanation: [
            { heading: "1. What is React?", content: "React is a JavaScript library used to build user interfaces. It is commonly used to develop interactive and reusable frontend applications." },
            { heading: "2. History of React", content: "React was developed by Facebook, now Meta. It was initially released as an open-source library in 2013." },
            { heading: "3. Features of React", content: "React supports reusable components, JSX, one-way data flow, state management and efficient UI updates." },
            { heading: "4. What is a Single Page Application?", content: "A Single Page Application (SPA) updates parts of a webpage without reloading the entire page for every navigation." },
            { heading: "5. What is a Component?", content: "A component is a reusable piece of UI. React applications are built by combining multiple components." },
            { heading: "6. What is JSX?", content: "JSX is a JavaScript syntax extension that allows developers to write HTML-like markup inside JavaScript code." },
            { heading: "7. Virtual DOM", content: "React uses a lightweight representation of the UI called the Virtual DOM to calculate and apply necessary updates to the actual DOM." },
            { heading: "8. Installing React", content: "You can create a React application using Vite. Run npm create vite@latest, choose React, install dependencies and start the development server." },
            { heading: "9. React Applications", content: "React is used for dashboards, shopping websites, social applications, admin panels and many other interactive interfaces." }
        ],
        syntax: `function App() {
    return <h1>Hello React!</h1>;
}

export default App;`,
        example: `function App() {
    return (
        <div>
            <h1>Welcome to React</h1>
            <p>I am learning React.js</p>
        </div>
    );
}

export default App;`,
        output: `Welcome to React
I am learning React.js`,
        realWorld: "Shopping websites use React components to display products, shopping carts, navigation bars and user account sections.",
        keyPoints: [
            "React is a JavaScript library.",
            "React was developed by Facebook (Meta).",
            "React was released in 2013.",
            "React builds reusable UI components.",
            "JSX allows HTML-like syntax in JavaScript.",
            "React supports Single Page Applications.",
            "React uses a Virtual DOM.",
            "React applications are component-based."
        ],
        practice: [
            { question: "Create a component that displays your name.", code: `function App() {
    return <h1>My name is Basha</h1>;
}

export default App;`, output: "My name is Basha" },
            { question: "Display a heading and paragraph in React.", code: `function App() {
    return (
        <div>
            <h1>My Portfolio</h1>
            <p>Python Full Stack Developer</p>
        </div>
    );
}

export default App;`, output: `My Portfolio
Python Full Stack Developer` }
        ],
        questions: [
            { question: "What is React?", options: ["Programming language", "JavaScript library", "Database", "Operating system"], answer: "JavaScript library", explanation: "React is a JavaScript library used to build user interfaces." },
            { question: "Who developed React?", options: ["Google", "Microsoft", "Facebook", "Amazon"], answer: "Facebook", explanation: "React was developed by Facebook, now Meta." },
            { question: "In which year was React first released?", options: ["2009", "2013", "2016", "2020"], answer: "2013", explanation: "React was initially released in 2013." },
            { question: "What is JSX?", options: ["Database language", "HTML-like syntax in JavaScript", "CSS framework", "Backend framework"], answer: "HTML-like syntax in JavaScript", explanation: "JSX allows developers to write HTML-like markup inside JavaScript." },
            { question: "What is the basic building block of React?", options: ["Database", "Component", "Server", "Table"], answer: "Component", explanation: "React applications are built using reusable components." }
        ]
    },
    {
        title: "Components and JSX",
        description: "Learn how to create functional components and write JSX.",
        explanation: [
            { heading: "1. What are Components?", content: "Components are independent and reusable parts of a React user interface." },
            { heading: "2. Functional Components", content: "A functional component is a JavaScript function that returns React elements." },
            { heading: "3. Component Naming", content: "React component names should begin with an uppercase letter, such as Header, Footer or Student." },
            { heading: "4. JSX Rules", content: "JSX uses className instead of class, expressions inside curly braces and properly closed elements." },
            { heading: "5. Returning Multiple Elements", content: "A component must return one parent element. You can use a div or React Fragment to group multiple elements." },
            { heading: "6. Embedding JavaScript", content: "Use curly braces {} inside JSX to display JavaScript expressions." }
        ],
        syntax: `function ComponentName() {
    return (
        <div>
            <h1>Welcome</h1>
        </div>
    );
}`,
        example: `function Student() {
    const name = "Basha";
    const course = "React";

    return (
        <div>
            <h2>{name}</h2>
            <p>Learning {course}</p>
        </div>
    );
}

export default Student;`,
        output: `Basha
Learning React`,
        realWorld: "A dashboard can contain reusable Header, Sidebar, StudentCard and Footer components.",
        keyPoints: [
            "Components are reusable UI blocks.",
            "Functional components are JavaScript functions.",
            "Component names start with uppercase letters.",
            "JSX uses className instead of class.",
            "Use curly braces for JavaScript expressions.",
            "Components return React elements.",
            "Use fragments to group elements without an extra DOM element."
        ],
        practice: [
            { question: "Create a Header component.", code: `function Header() {
    return <h1>InterviewMate</h1>;
}

export default Header;`, output: "InterviewMate" },
            { question: "Create a component that displays a calculation.", code: `function App() {
    const a = 10;
    const b = 20;

    return <h2>Total: {a + b}</h2>;
}

export default App;`, output: "Total: 30" }
        ],
        questions: [
            { question: "How should React component names begin?", options: ["Lowercase letter", "Uppercase letter", "Number", "Special character"], answer: "Uppercase letter", explanation: "React component names must begin with an uppercase letter." },
            { question: "Which attribute is used instead of class in JSX?", options: ["class", "className", "cssClass", "styleClass"], answer: "className", explanation: "JSX uses className to assign CSS classes." },
            { question: "How do you display a JavaScript variable in JSX?", options: ["()", "[]", "{}", "<>"], answer: "{}", explanation: "Curly braces allow JavaScript expressions inside JSX." }
        ]
    },
    {
        title: "Props in React",
        description: "Understand how to pass data from parent components to child components.",
        explanation: [
            { heading: "1. What are Props?", content: "Props are inputs passed from one component to another. They allow components to receive and display dynamic information." },
            { heading: "2. Passing Props", content: "A parent component passes props to a child component using attributes in JSX." },
            { heading: "3. Receiving Props", content: "A functional component can receive props through its function parameter." },
            { heading: "4. Destructuring Props", content: "Destructuring allows you to extract individual properties from the props object." },
            { heading: "5. Props are Read-Only", content: "A component should not directly modify the props it receives. The parent component controls the passed values." }
        ],
        syntax: `function Student(props) {
    return <h2>{props.name}</h2>;
}

<Student name="Basha" />`,
        example: `function Student({ name, course }) {
    return (
        <div>
            <h2>{name}</h2>
            <p>{course}</p>
        </div>
    );
}

function App() {
    return (
        <Student
            name="Basha"
            course="React.js"
        />
    );
}

export default App;`,
        output: `Basha
React.js`,
        realWorld: "An e-commerce application passes product names, prices and images from a product list to reusable ProductCard components.",
        keyPoints: [
            "Props pass data between components.",
            "Props flow from parent to child.",
            "Props are read-only.",
            "Props can contain strings, numbers, arrays and objects.",
            "Destructuring makes props easier to access.",
            "Props make components reusable."
        ],
        practice: [
            { question: "Create a component that receives a student name through props.", code: `function Student({ name }) {
    return <h2>Student: {name}</h2>;
}

function App() {
    return <Student name="Basha" />;
}

export default App;`, output: "Student: Basha" },
            { question: "Pass two values to a Product component.", code: `function Product({ name, price }) {
    return (
        <p>{name} - Rs. {price}</p>
    );
}

function App() {
    return <Product name="Laptop" price={45000} />;
}

export default App;`, output: "Laptop - Rs. 45000" }
        ],
        questions: [
            { question: "What are props in React?", options: ["CSS properties", "Data passed between components", "Database records", "HTML tags"], answer: "Data passed between components", explanation: "Props pass data from parent components to child components." },
            { question: "Can a child component directly modify its props?", options: ["Yes", "No", "Only strings", "Only numbers"], answer: "No", explanation: "Props are read-only and should not be modified by the receiving component." },
            { question: "Which direction do props normally flow?", options: ["Child to parent", "Parent to child", "Both directions automatically", "Database to component"], answer: "Parent to child", explanation: "React uses one-way data flow for props." }
        ]
    },
    {
        title: "State and useState Hook",
        description: "Learn how to manage changing data inside React components.",
        explanation: [
            { heading: "1. What is State?", content: "State is data managed inside a component. When state changes, React schedules an update to render the component again." },
            { heading: "2. What is useState?", content: "useState is a React Hook that allows functional components to store and update state." },
            { heading: "3. useState Syntax", content: "useState returns an array containing the current state value and a setter function." },
            { heading: "4. Updating State", content: "Call the setter function to request a state update. Do not directly modify the existing state value." },
            { heading: "5. State and Re-rendering", content: "When state changes, React re-renders the component so the UI can reflect the new value." },
            { heading: "6. Previous State", content: "When the next value depends on the previous value, use a functional update such as setCount(previous => previous + 1)." }
        ],
        syntax: `import { useState } from "react";

const [value, setValue] = useState(initialValue);`,
        example: `import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <div>
            <h2>Count: {count}</h2>

            <button
                onClick={() => setCount(previous => previous + 1)}
            >
                Increase
            </button>
        </div>
    );
}

export default Counter;`,
        output: `Initial value: 0
After one click: 1
After two clicks: 2`,
        realWorld: "A shopping cart uses state to update the number of items when users add or remove products.",
        keyPoints: [
            "State stores changing component data.",
            "useState is a React Hook.",
            "Import useState from react.",
            "The setter function updates state.",
            "State updates cause re-rendering.",
            "Never directly modify state.",
            "Use functional updates when the next value depends on the previous value."
        ],
        practice: [
            { question: "Create a counter with an increase button.", code: `import { useState } from "react";

function App() {
    const [count, setCount] = useState(0);

    return (
        <div>
            <h2>{count}</h2>
            <button onClick={() => setCount(count + 1)}>
                Increase
            </button>
        </div>
    );
}

export default App;`, output: "The count increases by 1 each time the button is clicked." },
            { question: "Create a button that changes a name.", code: `import { useState } from "react";

function App() {
    const [name, setName] = useState("Basha");

    return (
        <div>
            <h2>{name}</h2>
            <button onClick={() => setName("React Developer")}>
                Change Name
            </button>
        </div>
    );
}

export default App;`, output: "Initially Basha; after clicking React Developer." }
        ],
        questions: [
            { question: "Which Hook manages state in a functional component?", options: ["useEffect", "useState", "useNavigate", "useRef"], answer: "useState", explanation: "useState manages state inside functional components." },
            { question: "What does useState return?", options: ["Object", "String", "Array", "Boolean"], answer: "Array", explanation: "It returns an array containing the current state and setter function." },
            { question: "What happens when state is updated?", options: ["Component is deleted", "React schedules a re-render", "Browser closes", "Database is restarted"], answer: "React schedules a re-render", explanation: "React re-renders the component to reflect the updated state." }
        ]
    },
    {
        title: "Event Handling in React",
        description: "Handle user actions such as clicks, typing and form submissions.",
        explanation: [
            { heading: "1. What is Event Handling?", content: "Event handling allows React applications to respond to user interactions." },
            { heading: "2. onClick Event", content: "The onClick event handler runs a function when a user clicks an element." },
            { heading: "3. onChange Event", content: "The onChange event is commonly used to detect changes in input fields." },
            { heading: "4. onSubmit Event", content: "The onSubmit event handles form submission. Calling preventDefault() prevents the browser's default form submission behavior." },
            { heading: "5. Passing Functions", content: "Pass a function reference to an event handler. For example, onClick={handleClick} instead of calling handleClick immediately." }
        ],
        syntax: `<button onClick={handleClick}>
    Click Me
</button>`,
        example: `function App() {
    const handleClick = () => {
        alert("Button clicked!");
    };

    return (
        <button onClick={handleClick}>
            Click Me
        </button>
    );
}

export default App;`,
        output: `When the user clicks the button:
Button clicked!`,
        realWorld: "Login pages use click and submit events to validate user input and start authentication requests.",
        keyPoints: [
            "React event names use camelCase.",
            "onClick handles clicks.",
            "onChange handles input changes.",
            "onSubmit handles form submission.",
            "Use preventDefault() when appropriate.",
            "Pass a function reference to an event handler."
        ],
        practice: [
            { question: "Create a button that displays an alert.", code: `function App() {
    const handleClick = () => {
        alert("Welcome to React!");
    };

    return (
        <button onClick={handleClick}>
            Click Me
        </button>
    );
}

export default App;`, output: "Clicking the button displays Welcome to React!" },
            { question: "Display the text entered by a user.", code: `import { useState } from "react";

function App() {
    const [name, setName] = useState("");

    return (
        <div>
            <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter name"
            />
            <p>Hello {name}</p>
        </div>
    );
}

export default App;`, output: "The paragraph displays the entered name." }
        ],
        questions: [
            { question: "Which event handles button clicks in React?", options: ["onclick", "onClick", "clickEvent", "onButton"], answer: "onClick", explanation: "React uses camelCase event names such as onClick." },
            { question: "Which event is commonly used to detect input changes?", options: ["onSubmit", "onClick", "onChange", "onLoad"], answer: "onChange", explanation: "onChange handles changes to input values." },
            { question: "Which method prevents the default browser form submission?", options: ["stop()", "preventDefault()", "cancelEvent()", "blockSubmit()"], answer: "preventDefault()", explanation: "preventDefault() prevents the browser's default action." }
        ]
    },
    {
        title: "Conditional Rendering",
        description: "Display different UI elements based on conditions.",
        explanation: [
            { heading: "1. What is Conditional Rendering?", content: "Conditional rendering displays different components or elements depending on a condition." },
            { heading: "2. if and else", content: "You can use normal JavaScript if and else statements to decide what a component returns." },
            { heading: "3. Ternary Operator", content: "The ternary operator condition ? value1 : value2 is useful for choosing between two JSX expressions." },
            { heading: "4. Logical AND", content: "The && operator conditionally displays an element when the expression on its left is truthy." },
            { heading: "5. Rendering Lists", content: "You can use map() to transform an array into a list of React elements." },
            { heading: "6. Keys", content: "A key helps React identify items in a rendered list. Use a stable unique identifier when available." }
        ],
        syntax: `{condition ? (
    <h2>Welcome</h2>
) : (
    <h2>Please Login</h2>
)}`,
        example: `function App() {
    const isLoggedIn = true;

    return (
        <div>
            {isLoggedIn ? (
                <h2>Welcome User!</h2>
            ) : (
                <h2>Please Login</h2>
            )}
        </div>
    );
}

export default App;`,
        output: "Welcome User!",
        realWorld: "An application displays a Login button to visitors and a Dashboard link to authenticated users.",
        keyPoints: [
            "Conditional rendering displays UI based on conditions.",
            "Use if and else for JavaScript logic.",
            "Use the ternary operator for two alternatives.",
            "Use && for conditional display.",
            "map() renders arrays into elements.",
            "List elements should have stable keys."
        ],
        practice: [
            { question: "Display Welcome if the user is logged in.", code: `function App() {
    const isLoggedIn = true;

    return (
        <div>
            {isLoggedIn && <h2>Welcome!</h2>}
        </div>
    );
}

export default App;`, output: "Welcome!" },
            { question: "Display a list of three subjects.", code: `function App() {
    const subjects = ["Python", "React", "SQL"];

    return (
        <ul>
            {subjects.map((subject) => (
                <li key={subject}>{subject}</li>
            ))}
        </ul>
    );
}

export default App;`, output: `Python
React
SQL` }
        ],
        questions: [
            { question: "Which operator is commonly used for conditional rendering between two values?", options: ["Ternary operator", "Assignment operator", "Modulus operator", "Spread operator"], answer: "Ternary operator", explanation: "The ternary operator selects one of two expressions based on a condition." },
            { question: "Which JavaScript method is commonly used to render an array?", options: ["filter()", "map()", "push()", "join()"], answer: "map()", explanation: "map() creates a new array of elements from the original array." },
            { question: "Why are keys used when rendering lists?", options: ["To add CSS", "To help React identify list items", "To create state", "To submit forms"], answer: "To help React identify list items", explanation: "Keys help React track list elements between renders." }
        ]
    },
    {
        title: "Forms and Controlled Components",
        description: "Build forms and manage input values using React state.",
        explanation: [
            { heading: "1. Forms in React", content: "Forms collect information from users, such as names, email addresses and passwords." },
            { heading: "2. Controlled Components", content: "A controlled input receives its value from React state and updates that state through an event handler." },
            { heading: "3. Handling Input", content: "Use the onChange event to update state whenever a user types into an input field." },
            { heading: "4. Handling Form Submission", content: "Use onSubmit to handle form submissions and prevent unwanted browser page reloads." },
            { heading: "5. Multiple Inputs", content: "You can manage multiple input fields using separate state variables or one state object." },
            { heading: "6. Basic Validation", content: "Check input values before processing a form. For example, verify that required fields are not empty." }
        ],
        syntax: `const [name, setName] = useState("");

<input
    value={name}
    onChange={(e) => setName(e.target.value)}
/>`,
        example: `import { useState } from "react";

function App() {
    const [email, setEmail] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Email: " + email);
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email"
            />

            <button type="submit">Submit</button>
        </form>
    );
}

export default App;`,
        output: `Enter email: basha@example.com
After clicking Submit:
Email: basha@example.com`,
        realWorld: "Registration forms use controlled inputs to collect names, email addresses and passwords before sending data to a backend API.",
        keyPoints: [
            "React forms collect user information.",
            "Controlled inputs use React state.",
            "value connects an input to state.",
            "onChange updates input state.",
            "onSubmit handles form submission.",
            "preventDefault() prevents default form navigation.",
            "Validate user input before submitting."
        ],
        practice: [
            { question: "Create a form that accepts a user's name.", code: `import { useState } from "react";

function App() {
    const [name, setName] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Hello " + name);
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter name"
            />
            <button type="submit">Submit</button>
        </form>
    );
}

export default App;`, output: "Submitting the form displays a greeting using the entered name." }
        ],
        questions: [
            { question: "What is a controlled component?", options: ["An input controlled by React state", "An input controlled only by CSS", "A database table", "A static HTML page"], answer: "An input controlled by React state", explanation: "A controlled component gets its input value from React state." },
            { question: "Which event handles form submission?", options: ["onClick", "onChange", "onSubmit", "onLoad"], answer: "onSubmit", explanation: "onSubmit handles form submission in React." },
            { question: "Which method prevents the default form submission behavior?", options: ["preventDefault()", "submit()", "stop()", "reset()"], answer: "preventDefault()", explanation: "preventDefault() prevents the browser's default form action." }
        ]
    },
    {
        title: "useEffect Hook and API Introduction",
        description: "Understand side effects, the useEffect Hook and fetching data from APIs.",
        explanation: [
            { heading: "1. What is useEffect?", content: "useEffect is a React Hook used to synchronize a component with external systems, such as browser APIs, subscriptions and network requests." },
            { heading: "2. Importing useEffect", content: "Import useEffect from React before using it inside a functional component." },
            { heading: "3. Effect without Dependencies", content: "An effect without a dependency array runs after every committed render. Use this carefully to avoid unnecessary work." },
            { heading: "4. Empty Dependency Array", content: "An empty dependency array means the effect does not re-run because of changes to reactive dependencies. It runs after the initial mount, with additional development behavior possible in Strict Mode." },
            { heading: "5. Dependency Array", content: "When dependencies are provided, React re-runs the effect when one of those dependencies changes." },
            { heading: "6. Cleanup Function", content: "An effect can return a cleanup function to remove subscriptions, clear timers or abort ongoing work." },
            { heading: "7. API Introduction", content: "An API allows frontend applications to communicate with backend services and exchange data." },
            { heading: "8. Fetching API Data", content: "You can use fetch() inside an effect to request data from an API and update component state with the response." }
        ],
        syntax: `useEffect(() => {
    // Side effect logic

    return () => {
        // Cleanup logic
    };
}, [dependencies]);`,
        example: `import { useEffect, useState } from "react";

function App() {
    const [message, setMessage] = useState("Loading...");

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts/1")
            .then(response => {
                if (!response.ok) {
                    throw new Error("Request failed");
                }
                return response.json();
            })
            .then(data => setMessage(data.title))
            .catch(() => setMessage("Unable to load data"));
    }, []);

    return <h2>{message}</h2>;
}

export default App;`,
        output: `The component initially displays:
Loading...

After the API response:
A post title returned by the API`,
        realWorld: "A dashboard uses APIs to fetch student details, book records or user information when a page loads.",
        keyPoints: [
            "useEffect handles side effects.",
            "Import useEffect from React.",
            "An empty dependency array avoids re-running due to dependency changes.",
            "Dependencies control when an effect re-runs.",
            "Effects can return cleanup functions.",
            "fetch() makes HTTP requests.",
            "API responses can be converted into JSON.",
            "Handle loading and error states."
        ],
        practice: [
            { question: "Display a message when a component loads using useEffect.", code: `import { useEffect } from "react";

function App() {
    useEffect(() => {
        console.log("Component loaded");
    }, []);

    return <h2>React useEffect</h2>;
}

export default App;`, output: "The console displays Component loaded after the component mounts." },
            { question: "Fetch one post from a public API and display its title.", code: `import { useEffect, useState } from "react";

function App() {
    const [title, setTitle] = useState("Loading...");

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts/1")
            .then(response => response.json())
            .then(data => setTitle(data.title))
            .catch(() => setTitle("Error loading data"));
    }, []);

    return <h2>{title}</h2>;
}

export default App;`, output: "The title returned by the API is displayed after the request completes." }
        ],
        questions: [
            { question: "Which Hook is used to handle side effects?", options: ["useState", "useEffect", "useMemo", "useRef"], answer: "useEffect", explanation: "useEffect synchronizes components with external systems." },
            { question: "What does an empty dependency array indicate?", options: ["Run after every render", "No reactive dependencies to watch", "Delete component state", "Disable rendering"], answer: "No reactive dependencies to watch", explanation: "An empty dependency array means the effect does not re-run because of dependency changes." },
            { question: "Which function is commonly used to make browser HTTP requests?", options: ["fetch()", "print()", "map()", "useState()"], answer: "fetch()", explanation: "fetch() makes HTTP requests from the browser." },
            { question: "What is the purpose of an effect cleanup function?", options: ["Add CSS", "Clean up subscriptions or other resources", "Create components", "Change props"], answer: "Clean up subscriptions or other resources", explanation: "Cleanup prevents resources such as subscriptions and timers from being left active unnecessarily." }
        ]
    }
];

function ReactBeginner() {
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
                        subject: "React",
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
                            /^react-beginner-(\d+)$/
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
                    subject: "React",
                    level: "Beginner",
                    topic_key: `react-beginner-${topicIndex + 1}`,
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
                    subject: "React",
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

                <button onClick={() => navigate("/learning/react")}>
                    Back to React Course
                </button>
            </nav>

            <div className="beginner-header">
                <div>
                    <span className="beginner-tag">
                        REACT LEARNING PATH
                    </span>

                    <h1>React Beginner Course ⚛️</h1>

                    <p>
                        Learn React step by step with practical examples.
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

                        <p>Take the React Beginner assessment.</p>

                        <button
                            onClick={() =>
                                navigate("/learning/react/beginner/quiz")
                            }
                        >
                            Start Beginner Quiz
                        </button>

                        <button
                            onClick={() =>
                                navigate("/learning/react/beginner/editor")
                            }
                        >
                            Open React Code Editor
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
                        <h2>💻 Practical Code Example</h2>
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

export default ReactBeginner;