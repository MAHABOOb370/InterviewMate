
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const topics = [
    {
        title: "Lifting State Up and Component Communication",
        description: "Learn how to share state between components and manage data flow in React.",
        explanation: [
            { heading: "1. What is Lifting State Up?", content: "Lifting state up means moving shared state from child components to their closest common parent component." },
            { heading: "2. Why Lift State Up?", content: "When multiple components need the same data, keeping that data in a common parent helps them stay synchronized." },
            { heading: "3. Parent to Child Communication", content: "A parent passes data to a child through props." },
            { heading: "4. Child to Parent Communication", content: "A parent can pass a callback function to a child. The child calls that function to send information back to the parent." },
            { heading: "5. Shared State", content: "When two components need the same state, store it in their common parent and pass the required values and functions through props." }
        ],
        syntax: `function Parent() {
    const [message, setMessage] = useState("");

    return (
        <Child
            message={message}
            setMessage={setMessage}
        />
    );
}`,
        example: `import { useState } from "react";

function Child({ message, setMessage }) {
    return (
        <div>
            <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Enter message"
            />
        </div>
    );
}

function App() {
    const [message, setMessage] = useState("");

    return (
        <div>
            <Child
                message={message}
                setMessage={setMessage}
            />
            <h2>{message}</h2>
        </div>
    );
}

export default App;`,
        output: "When you type in the input, the parent component's state updates and the heading displays the same message.",
        realWorld: "In a shopping application, a parent component can manage the cart count and share it with the product list and navigation bar.",
        keyPoints: [
            "Lifting state up means moving state to a common parent.",
            "Props pass data from parent to child.",
            "Callback functions allow child components to communicate with parents.",
            "Shared state helps synchronize components.",
            "Keep state in the closest common parent that needs it."
        ],
        practice: [
            {
                question: "Create a parent component that passes a username to a child component.",
                code: `function User({ name }) {
    return <h2>Welcome {name}</h2>;
}

function App() {
    return <User name="Basha" />;
}

export default App;`,
                output: "Welcome Basha"
            },
            {
                question: "Send a message from a child component to its parent.",
                code: `import { useState } from "react";

function Child({ onSend }) {
    return (
        <button onClick={() => onSend("Hello Parent!")}>
            Send Message
        </button>
    );
}

function App() {
    const [message, setMessage] = useState("");

    return (
        <div>
            <Child onSend={setMessage} />
            <h2>{message}</h2>
        </div>
    );
}

export default App;`,
                output: "Clicking the button displays Hello Parent!"
            }
        ],
        questions: [
            { question: "What does lifting state up mean?", options: ["Moving state to a common parent", "Deleting state", "Moving state to CSS", "Creating a database"], answer: "Moving state to a common parent", explanation: "Lifting state up moves shared state to the closest common parent component." },
            { question: "How can a child communicate information to a parent?", options: ["Using CSS", "Calling a callback passed through props", "Using HTML comments", "Using a database"], answer: "Calling a callback passed through props", explanation: "The parent passes a callback function to the child, and the child calls it." }
        ]
    },
    {
        title: "useRef Hook",
        description: "Learn how to access DOM elements and store values without triggering re-renders.",
        explanation: [
            { heading: "1. What is useRef?", content: "useRef is a React Hook that creates a mutable reference object whose current property can hold a value." },
            { heading: "2. Accessing DOM Elements", content: "You can attach a ref to an HTML element to access that DOM element directly." },
            { heading: "3. The current Property", content: "The stored value is available through the ref object's current property." },
            { heading: "4. useRef and Re-rendering", content: "Changing ref.current does not cause the component to re-render." },
            { heading: "5. Common Uses", content: "useRef can store DOM references, timer IDs and values that need to persist between renders without updating the UI." }
        ],
        syntax: `import { useRef } from "react";

const myRef = useRef(initialValue);

// Access the stored value
myRef.current;`,
        example: `import { useRef } from "react";

function App() {
    const inputRef = useRef(null);

    const focusInput = () => {
        inputRef.current.focus();
    };

    return (
        <div>
            <input
                ref={inputRef}
                placeholder="Enter your name"
            />

            <button onClick={focusInput}>
                Focus Input
            </button>
        </div>
    );
}

export default App;`,
        output: "Clicking Focus Input places the cursor inside the input field.",
        realWorld: "A login page can use useRef to automatically focus the email input when a form opens.",
        keyPoints: [
            "useRef is a React Hook.",
            "It returns an object with a current property.",
            "Refs can access DOM elements.",
            "Changing ref.current does not trigger a re-render.",
            "Refs can store timer IDs and other persistent values.",
            "Import useRef from React."
        ],
        practice: [
            {
                question: "Create an input that receives focus when a button is clicked.",
                code: `import { useRef } from "react";

function App() {
    const inputRef = useRef(null);

    return (
        <div>
            <input ref={inputRef} />

            <button onClick={() => inputRef.current.focus()}>
                Focus
            </button>
        </div>
    );
}

export default App;`,
                output: "Clicking Focus moves the cursor into the input."
            },
            {
                question: "Use useRef to store a value.",
                code: `import { useRef } from "react";

function App() {
    const countRef = useRef(0);

    const increase = () => {
        countRef.current += 1;
        console.log(countRef.current);
    };

    return (
        <button onClick={increase}>
            Increase Ref
        </button>
    );
}

export default App;`,
                output: "Each click increases the stored ref value in the console. It does not automatically update the UI."
            }
        ],
        questions: [
            { question: "Which property stores the value in a useRef object?", options: ["value", "state", "current", "data"], answer: "current", explanation: "The current property stores the value of a ref object." },
            { question: "Does changing ref.current trigger a re-render?", options: ["Always", "No", "Only in forms", "Only in development"], answer: "No", explanation: "Changing a ref does not trigger a React re-render." }
        ]
    },
    {
        title: "useMemo and useCallback Hooks",
        description: "Understand memoization and how to avoid unnecessary calculations and function recreation.",
        explanation: [
            { heading: "1. What is Memoization?", content: "Memoization is a technique that stores the result of a calculation so it can be reused when the dependencies have not changed." },
            { heading: "2. What is useMemo?", content: "useMemo caches the result of a calculation between renders until its dependencies change." },
            { heading: "3. useMemo Syntax", content: "useMemo accepts a calculation function and a dependency array." },
            { heading: "4. What is useCallback?", content: "useCallback caches a function definition between renders until its dependencies change." },
            { heading: "5. Difference Between useMemo and useCallback", content: "useMemo caches a calculated value, while useCallback caches a function." },
            { heading: "6. When to Use Them", content: "Use these Hooks when there is a measured performance benefit. They are not required for every calculation or function." }
        ],
        syntax: `import { useMemo, useCallback } from "react";

const result = useMemo(() => {
    return calculateValue();
}, [dependencies]);

const handleClick = useCallback(() => {
    // Function logic
}, [dependencies]);`,
        example: `import { useState, useMemo } from "react";

function App() {
    const [number, setNumber] = useState(1);
    const [theme, setTheme] = useState(false);

    const square = useMemo(() => {
        console.log("Calculating...");
        return number * number;
    }, [number]);

    return (
        <div>
            <h2>Square: {square}</h2>

            <button onClick={() => setNumber(number + 1)}>
                Increase Number
            </button>

            <button onClick={() => setTheme(!theme)}>
                Change Theme
            </button>

            <p>{theme ? "Dark Theme" : "Light Theme"}</p>
        </div>
    );
}

export default App;`,
        output: "Initially Square: 1. Increasing the number recalculates the square. Changing the theme does not recalculate the square.",
        realWorld: "A product catalogue can use memoization to avoid repeating expensive filtering or sorting calculations when unrelated UI state changes.",
        keyPoints: [
            "Memoization can improve performance.",
            "useMemo caches a calculated value.",
            "useCallback caches a function definition.",
            "Both Hooks accept dependency arrays.",
            "Dependencies determine when cached results are updated.",
            "Use memoization when it provides a practical performance benefit."
        ],
        practice: [
            {
                question: "Use useMemo to calculate the square of a number.",
                code: `import { useState, useMemo } from "react";

function App() {
    const [number, setNumber] = useState(5);

    const square = useMemo(() => {
        return number * number;
    }, [number]);

    return (
        <div>
            <h2>Square: {square}</h2>
            <button onClick={() => setNumber(number + 1)}>
                Increase
            </button>
        </div>
    );
}

export default App;`,
                output: "Initially Square: 25. After clicking Increase: Square: 36."
            },
            {
                question: "Create a function using useCallback.",
                code: `import { useState, useCallback } from "react";

function App() {
    const [count, setCount] = useState(0);

    const increase = useCallback(() => {
        setCount(previous => previous + 1);
    }, []);

    return (
        <div>
            <h2>{count}</h2>
            <button onClick={increase}>Increase</button>
        </div>
    );
}

export default App;`,
                output: "Each click increases the displayed count by one."
            }
        ],
        questions: [
            { question: "What does useMemo cache?", options: ["A function definition", "A calculated value", "A DOM element", "A CSS file"], answer: "A calculated value", explanation: "useMemo caches the result of a calculation." },
            { question: "What does useCallback cache?", options: ["A function definition", "An HTML page", "A database record", "A component's CSS"], answer: "A function definition", explanation: "useCallback caches a function definition between renders." }
        ]
    },
    {
        title: "Context API and useContext",
        description: "Share data across multiple components without passing props through every level.",
        explanation: [
            { heading: "1. What is Context API?", content: "Context provides a way to share values with components throughout a part of the component tree." },
            { heading: "2. Prop Drilling", content: "Prop drilling happens when props are passed through multiple intermediate components that do not need the data themselves." },
            { heading: "3. createContext", content: "createContext creates a context object that can be used to share a value." },
            { heading: "4. Provider", content: "A Context Provider makes its value available to descendant components." },
            { heading: "5. useContext", content: "useContext reads the value of the nearest matching context provider." },
            { heading: "6. When to Use Context", content: "Context is useful for values such as theme, authentication information and language settings that are needed by many components." }
        ],
        syntax: `import { createContext, useContext } from "react";

const MyContext = createContext();

<MyContext.Provider value={someValue}>
    <Child />
</MyContext.Provider>

const value = useContext(MyContext);`,
        example: `import { createContext, useContext } from "react";

const UserContext = createContext();

function Profile() {
    const user = useContext(UserContext);

    return <h2>Welcome {user}</h2>;
}

function App() {
    return (
        <UserContext.Provider value="Basha">
            <Profile />
        </UserContext.Provider>
    );
}

export default App;`,
        output: "Welcome Basha",
        realWorld: "An application can use Context to share the logged-in user's information across the navbar, dashboard and profile components.",
        keyPoints: [
            "Context shares values across a component tree.",
            "Prop drilling means passing props through intermediate components.",
            "createContext creates a context.",
            "A Provider supplies the context value.",
            "useContext reads the nearest provider's value.",
            "Context is useful for shared application data."
        ],
        practice: [
            {
                question: "Create a context that shares a username with a child component.",
                code: `import { createContext, useContext } from "react";

const NameContext = createContext();

function Child() {
    const name = useContext(NameContext);
    return <h2>{name}</h2>;
}

function App() {
    return (
        <NameContext.Provider value="Basha">
            <Child />
        </NameContext.Provider>
    );
}

export default App;`,
                output: "Basha"
            },
            {
                question: "Use Context to display an application theme.",
                code: `import { createContext, useContext } from "react";

const ThemeContext = createContext();

function Dashboard() {
    const theme = useContext(ThemeContext);
    return <h2>Theme: {theme}</h2>;
}

function App() {
    return (
        <ThemeContext.Provider value="Dark">
            <Dashboard />
        </ThemeContext.Provider>
    );
}

export default App;`,
                output: "Theme: Dark"
            }
        ],
        questions: [
            { question: "Which function creates a Context object?", options: ["useState", "createContext", "useEffect", "useRef"], answer: "createContext", explanation: "createContext creates a context object." },
            { question: "Which Hook reads a context value?", options: ["useMemo", "useCallback", "useContext", "useState"], answer: "useContext", explanation: "useContext reads the value from the nearest matching provider." }
        ]
    },
    {
        title: "React Router and Navigation",
        description: "Build multi-page navigation experiences using React Router.",
        explanation: [
            { heading: "1. What is React Router?", content: "React Router is a routing library used to manage navigation between views in React applications." },
            { heading: "2. BrowserRouter", content: "BrowserRouter enables browser-based routing for an application." },
            { heading: "3. Routes and Route", content: "Routes contains Route elements that connect URL paths to React components." },
            { heading: "4. Link", content: "Link creates navigation links without performing a full browser page reload." },
            { heading: "5. useNavigate", content: "useNavigate is a Hook that allows navigation from JavaScript logic, such as after a form submission." },
            { heading: "6. Route Parameters", content: "Dynamic route parameters allow routes to represent different records, such as /students/10." },
            { heading: "7. useParams", content: "useParams reads dynamic parameters from the current route." }
        ],
        syntax: `import {
    Routes,
    Route,
    Link,
    useNavigate
} from "react-router-dom";

<Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
</Routes>`,
        example: `import {
    Routes,
    Route,
    Link
} from "react-router-dom";

function Home() {
    return <h2>Home Page</h2>;
}

function About() {
    return <h2>About Page</h2>;
}

function App() {
    return (
        <div>
            <nav>
                <Link to="/">Home</Link>
                {" | "}
                <Link to="/about">About</Link>
            </nav>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
            </Routes>
        </div>
    );
}

export default App;`,
        output: "Click Home to display Home Page. Click About to display About Page without a full page reload.",
        realWorld: "InterviewMate uses React Router to navigate between login, dashboard, learning courses and quiz pages.",
        keyPoints: [
            "React Router manages application navigation.",
            "BrowserRouter enables browser routing.",
            "Routes groups route definitions.",
            "Route maps a path to a component.",
            "Link provides navigation links.",
            "useNavigate navigates programmatically.",
            "useParams reads route parameters."
        ],
        practice: [
            {
                question: "Create Home and Contact routes.",
                code: `import {
    Routes,
    Route,
    Link
} from "react-router-dom";

function Home() {
    return <h2>Home Page</h2>;
}

function Contact() {
    return <h2>Contact Page</h2>;
}

function App() {
    return (
        <div>
            <Link to="/">Home</Link>
            {" | "}
            <Link to="/contact">Contact</Link>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/contact" element={<Contact />} />
            </Routes>
        </div>
    );
}

export default App;`,
                output: "The Home and Contact links display their respective pages."
            },
            {
                question: "Navigate to a dashboard after a button click.",
                code: `import { useNavigate } from "react-router-dom";

function App() {
    const navigate = useNavigate();

    return (
        <button onClick={() => navigate("/dashboard")}>
            Go to Dashboard
        </button>
    );
}

export default App;`,
                output: "Clicking the button navigates to /dashboard. A matching route must exist."
            }
        ],
        questions: [
            { question: "Which component defines a route in React Router?", options: ["BrowserRouter", "Route", "Link", "Provider"], answer: "Route", explanation: "Route maps a URL path to a React element." },
            { question: "Which Hook performs programmatic navigation?", options: ["useParams", "useState", "useNavigate", "useEffect"], answer: "useNavigate", explanation: "useNavigate allows navigation through JavaScript logic." }
        ]
    },
    {
        title: "API Integration and CRUD Operations",
        description: "Connect React applications to backend APIs and perform CRUD operations.",
        explanation: [
            { heading: "1. What is API Integration?", content: "API integration allows a frontend application to communicate with a backend service and exchange information." },
            { heading: "2. HTTP Methods", content: "GET retrieves data, POST creates data, PUT or PATCH updates data, and DELETE removes data." },
            { heading: "3. Fetch and Axios", content: "fetch() and Axios are commonly used to send HTTP requests from React applications." },
            { heading: "4. CRUD Operations", content: "CRUD stands for Create, Read, Update and Delete. These are the four basic data management operations." },
            { heading: "5. Loading State", content: "A loading state tells the user that an API request is still in progress." },
            { heading: "6. Error Handling", content: "Use try and catch or promise error handlers to handle failed API requests and display useful messages." },
            { heading: "7. Authentication", content: "Protected backend APIs may require an authentication token to identify and authorize the user." }
        ],
        syntax: `// GET
const response = await API.get("students/");

// POST
await API.post("students/", studentData);

// PUT
await API.put("students/1/", updatedData);

// DELETE
await API.delete("students/1/");`,
        example: `import { useState, useEffect } from "react";
import API from "../services/api";

function App() {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchStudents = async () => {
            try {
                const response = await API.get("students/");
                setStudents(response.data);
            } catch (err) {
                setError("Unable to load students");
            } finally {
                setLoading(false);
            }
        };

        fetchStudents();
    }, []);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div>
            <h2>Students</h2>

            {students.map(student => (
                <p key={student.id}>
                    {student.name}
                </p>
            ))}
        </div>
    );
}

export default App;`,
        output: "The page initially displays Loading... After the API responds, it displays the student names. If the request fails, it displays an error message.",
        realWorld: "InterviewMate uses API requests to load learning progress, save quiz results and retrieve course information from Django.",
        keyPoints: [
            "API integration connects frontend and backend.",
            "GET retrieves information.",
            "POST creates information.",
            "PUT and PATCH update information.",
            "DELETE removes information.",
            "Use loading states during requests.",
            "Handle API errors.",
            "Send authentication tokens when required."
        ],
        practice: [
            {
                question: "Fetch student records from a backend API.",
                code: `import { useEffect, useState } from "react";
import API from "../services/api";

function App() {
    const [students, setStudents] = useState([]);

    useEffect(() => {
        API.get("students/")
            .then(response => setStudents(response.data))
            .catch(error => console.error(error));
    }, []);

    return (
        <div>
            {students.map(student => (
                <p key={student.id}>{student.name}</p>
            ))}
        </div>
    );
}

export default App;`,
                output: "Student names returned by the backend API are displayed."
            },
            {
                question: "Create a student record using POST.",
                code: `import API from "../services/api";

function App() {
    const addStudent = async () => {
        try {
            const response = await API.post("students/", {
                name: "Basha",
                email: "basha@example.com"
            });

            console.log(response.data);
        } catch (error) {
            console.error("Unable to create student", error);
        }
    };

    return (
        <button onClick={addStudent}>
            Add Student
        </button>
    );
}

export default App;`,
                output: "Clicking Add Student sends a POST request. The backend must support this endpoint and the supplied fields."
            }
        ],
        questions: [
            { question: "Which HTTP method is commonly used to retrieve data?", options: ["POST", "GET", "DELETE", "PATCH"], answer: "GET", explanation: "GET requests retrieve information from a server." },
            { question: "What does CRUD stand for?", options: ["Create Read Update Delete", "Copy Run Upload Download", "Create Remove Upload Display", "Connect Read Use Data"], answer: "Create Read Update Delete", explanation: "CRUD represents the four basic data management operations." },
            { question: "Which HTTP method is commonly used to create a record?", options: ["GET", "POST", "DELETE", "OPTIONS"], answer: "POST", explanation: "POST is commonly used to create a new resource." }
        ]
    },
    {
        title: "Custom Hooks",
        description: "Create reusable logic using your own React Hooks.",
        explanation: [
            { heading: "1. What is a Custom Hook?", content: "A custom Hook is a JavaScript function that uses React Hooks to share reusable stateful logic between components." },
            { heading: "2. Naming Rules", content: "Custom Hook names must begin with the word use, such as useCounter or useFetch." },
            { heading: "3. Reusing Logic", content: "You can move repeated state and effect logic into a custom Hook and use it in multiple components." },
            { heading: "4. Custom Hook State", content: "Each component calling a custom Hook receives its own Hook state unless the Hook explicitly uses shared external state." },
            { heading: "5. Rules of Hooks", content: "Call Hooks at the top level of React components or custom Hooks. Do not call them inside loops, conditions or nested functions." }
        ],
        syntax: `function useCustomHook() {
    // Reusable Hook logic

    return value;
}`,
        example: `import { useState } from "react";

function useCounter() {
    const [count, setCount] = useState(0);

    const increase = () => {
        setCount(previous => previous + 1);
    };

    const decrease = () => {
        setCount(previous => previous - 1);
    };

    return { count, increase, decrease };
}

function App() {
    const { count, increase, decrease } = useCounter();

    return (
        <div>
            <h2>{count}</h2>

            <button onClick={increase}>Increase</button>
            <button onClick={decrease}>Decrease</button>
        </div>
    );
}

export default App;`,
        output: "The counter starts at 0. Increase adds one and Decrease subtracts one.",
        realWorld: "A project can use custom Hooks to reuse authentication, form handling and data-fetching logic across different pages.",
        keyPoints: [
            "Custom Hooks reuse stateful logic.",
            "Custom Hook names begin with use.",
            "Custom Hooks can call other Hooks.",
            "Each Hook call has its own state.",
            "Follow the Rules of Hooks.",
            "Custom Hooks help organize reusable logic."
        ],
        practice: [
            {
                question: "Create a custom Hook that manages a counter.",
                code: `import { useState } from "react";

function useCounter() {
    const [count, setCount] = useState(0);

    const increase = () => {
        setCount(previous => previous + 1);
    };

    return { count, increase };
}

function App() {
    const { count, increase } = useCounter();

    return (
        <div>
            <h2>{count}</h2>
            <button onClick={increase}>Increase</button>
        </div>
    );
}

export default App;`,
                output: "The custom Hook manages a counter that increases when the button is clicked."
            },
            {
                question: "Create a custom Hook to manage a username.",
                code: `import { useState } from "react";

function useUsername() {
    const [name, setName] = useState("Basha");

    return { name, setName };
}

function App() {
    const { name, setName } = useUsername();

    return (
        <div>
            <h2>{name}</h2>
            <button onClick={() => setName("React Developer")}>
                Change Name
            </button>
        </div>
    );
}

export default App;`,
                output: "Initially Basha. After clicking the button, React Developer is displayed."
            }
        ],
        questions: [
            { question: "What should the name of a custom Hook begin with?", options: ["get", "use", "create", "hook"], answer: "use", explanation: "Custom Hook names must begin with use." },
            { question: "Where should React Hooks normally be called?", options: ["Inside loops", "Inside conditions", "At the top level of components or custom Hooks", "Inside CSS"], answer: "At the top level of components or custom Hooks", explanation: "The Rules of Hooks require Hooks to be called at the top level." }
        ]
    },
    {
        title: "React Performance Optimization",
        description: "Learn techniques to improve rendering performance in React applications.",
        explanation: [
            { heading: "1. What is Performance Optimization?", content: "Performance optimization helps applications remain responsive by reducing unnecessary work." },
            { heading: "2. React.memo", content: "React.memo can skip re-rendering a component when its props have not changed, using a shallow comparison by default." },
            { heading: "3. useMemo", content: "useMemo caches the result of a calculation between renders." },
            { heading: "4. useCallback", content: "useCallback caches a function definition between renders." },
            { heading: "5. Lazy Loading", content: "Lazy loading allows components to be loaded when they are needed instead of loading everything immediately." },
            { heading: "6. React Suspense", content: "Suspense can display fallback content while supported lazy-loaded components are loading." },
            { heading: "7. Avoid Unnecessary Re-renders", content: "Use appropriate state placement, stable keys and memoization where it provides a measurable benefit." }
        ],
        syntax: `import { memo, lazy, Suspense } from "react";

const Child = memo(function Child({ name }) {
    return <h2>{name}</h2>;
});

const Dashboard = lazy(() => import("./Dashboard"));`,
        example: `import { memo, useState } from "react";

const User = memo(function User({ name }) {
    console.log("User component rendered");

    return <h2>User: {name}</h2>;
});

function App() {
    const [count, setCount] = useState(0);

    return (
        <div>
            <User name="Basha" />

            <h2>Count: {count}</h2>

            <button onClick={() => setCount(count + 1)}>
                Increase
            </button>
        </div>
    );
}

export default App;`,
        output: "The counter updates when clicked. React.memo can skip rendering the User component when its props have not changed.",
        realWorld: "Large dashboards can use lazy loading to load individual sections only when users visit them.",
        keyPoints: [
            "Optimization improves application responsiveness.",
            "React.memo can skip some unnecessary component renders.",
            "useMemo caches calculated values.",
            "useCallback caches function definitions.",
            "React.lazy supports component lazy loading.",
            "Suspense displays fallback content while supported content loads.",
            "Avoid premature optimization."
        ],
        practice: [
            {
                question: "Use React.memo to create a memoized component.",
                code: `import { memo, useState } from "react";

const Message = memo(function Message({ text }) {
    return <h2>{text}</h2>;
});

function App() {
    const [count, setCount] = useState(0);

    return (
        <div>
            <Message text="Welcome to React" />

            <p>{count}</p>

            <button onClick={() => setCount(count + 1)}>
                Increase
            </button>
        </div>
    );
}

export default App;`,
                output: "The Message component can skip rendering when its text prop remains unchanged."
            },
            {
                question: "Load a Dashboard component using React.lazy and Suspense.",
                code: `import { lazy, Suspense } from "react";

const Dashboard = lazy(() => import("./Dashboard"));

function App() {
    return (
        <Suspense fallback={<p>Loading Dashboard...</p>}>
            <Dashboard />
        </Suspense>
    );
}

export default App;`,
                output: "Loading Dashboard... is displayed while the lazy-loaded component is loading."
            }
        ],
        questions: [
            { question: "Which React API can memoize a component?", options: ["React.memo", "React.useState", "React.createContext", "React.Fragment"], answer: "React.memo", explanation: "React.memo can skip re-rendering when props have not changed." },
            { question: "Which React feature supports lazy loading components?", options: ["useRef", "React.lazy", "useState", "createContext"], answer: "React.lazy", explanation: "React.lazy allows components to be loaded dynamically." }
        ]
    }
];

function ReactIntermediate() {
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

    // Load saved Intermediate lesson progress
    useEffect(() => {
        let isMounted = true;

        const fetchProgress = async () => {
            try {
                const token = localStorage.getItem("accessToken");

                if (!token) return;

                const response = await API.get("learning/progress/", {
                    params: {
                        subject: "React",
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
                            /^react-intermediate-(\d+)$/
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
                    "Error loading Intermediate progress:",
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
                    level: "Intermediate",
                    topic_key: `react-intermediate-${topicIndex + 1}`,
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
                "Error saving Intermediate progress:",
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

    // Submit knowledge check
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
                "Error saving Intermediate quiz:",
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

                <button onClick={() => navigate("/learning/react")}>
                    Back to React Course
                </button>
            </nav>

            <div className="beginner-header">
                <div>
                    <span className="beginner-tag">
                        REACT LEARNING PATH
                    </span>

                    <h1>React Intermediate Course ⚛️</h1>

                    <p>
                        Improve your React skills with practical intermediate concepts.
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

                        <p>Take the React Intermediate assessment.</p>

                        <button
                            onClick={() =>
                                navigate("/learning/react/intermediate/quiz")
                            }
                        >
                            Start Intermediate Quiz
                        </button>

                        <button
                            onClick={() =>
                                navigate("/learning/react/intermediate/editor")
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

export default ReactIntermediate;
