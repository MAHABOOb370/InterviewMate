
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const topics = [
    {
        title: "Advanced State Management with useReducer",
        description: "Manage complex component state using reducers and predictable state updates.",
        explanation: [
            { heading: "1. What is useReducer?", content: "useReducer is a React Hook used to manage state through a reducer function. It is useful when state updates involve multiple actions or complex logic." },
            { heading: "2. Reducer Function", content: "A reducer receives the current state and an action, then returns the next state." },
            { heading: "3. Dispatch Function", content: "dispatch sends an action to the reducer to update the state." },
            { heading: "4. Actions", content: "Actions describe what should happen. They commonly contain a type property and optional data." },
            { heading: "5. useReducer vs useState", content: "useState is convenient for simple state. useReducer can make complex state transitions easier to organize and maintain." }
        ],
        syntax: `import { useReducer } from "react";

function reducer(state, action) {
    switch (action.type) {
        case "increment":
            return { count: state.count + 1 };

        case "decrement":
            return { count: state.count - 1 };

        default:
            return state;
    }
}

const [state, dispatch] = useReducer(reducer, {
    count: 0
});`,
        example: `import { useReducer } from "react";

function reducer(state, action) {
    switch (action.type) {
        case "increment":
            return { count: state.count + 1 };

        case "decrement":
            return { count: state.count - 1 };

        case "reset":
            return { count: 0 };

        default:
            return state;
    }
}

function App() {
    const [state, dispatch] = useReducer(reducer, {
        count: 0
    });

    return (
        <div>
            <h1>Advanced Counter</h1>
            <h2>Count: {state.count}</h2>

            <button onClick={() => dispatch({ type: "increment" })}>
                Increase
            </button>

            <button onClick={() => dispatch({ type: "decrement" })}>
                Decrease
            </button>

            <button onClick={() => dispatch({ type: "reset" })}>
                Reset
            </button>
        </div>
    );
}

export default App;`,
        output: "The counter starts at 0. Increase and Decrease update the count. Reset returns it to 0.",
        realWorld: "A shopping cart can use useReducer to manage adding products, removing products, changing quantities and clearing the cart.",
        keyPoints: [
            "useReducer manages state through a reducer function.",
            "A reducer receives state and action.",
            "dispatch sends actions to the reducer.",
            "Reducers should be pure functions.",
            "Return a new state instead of directly mutating the existing state.",
            "useReducer is useful for complex state logic."
        ],
        practice: [
            {
                question: "Create a counter using useReducer with increase and reset actions.",
                code: `import { useReducer } from "react";

function reducer(state, action) {
    if (action.type === "increase") {
        return state + 1;
    }

    if (action.type === "reset") {
        return 0;
    }

    return state;
}

function App() {
    const [count, dispatch] = useReducer(reducer, 0);

    return (
        <div>
            <h2>{count}</h2>

            <button onClick={() => dispatch({ type: "increase" })}>
                Increase
            </button>

            <button onClick={() => dispatch({ type: "reset" })}>
                Reset
            </button>
        </div>
    );
}

export default App;`,
                output: "The counter increases when Increase is clicked and returns to 0 when Reset is clicked."
            }
        ],
        questions: [
            { question: "What are the two main arguments received by a reducer?", options: ["Props and state", "State and action", "HTML and CSS", "Name and value"], answer: "State and action", explanation: "A reducer receives the current state and an action, then returns the next state." },
            { question: "Which function sends an action to a reducer?", options: ["useEffect", "dispatch", "useMemo", "render"], answer: "dispatch", explanation: "dispatch sends an action that tells the reducer how to update state." }
        ]
    },
    {
        title: "Concurrent Rendering and useTransition",
        description: "Understand React transitions and how to keep interfaces responsive during expensive updates.",
        explanation: [
            { heading: "1. What is Concurrent Rendering?", content: "React can prepare and prioritize rendering work so that urgent user interactions remain responsive." },
            { heading: "2. Urgent Updates", content: "Typing into an input or clicking a button usually needs an immediate response." },
            { heading: "3. Non-Urgent Updates", content: "Some updates, such as displaying a large filtered list, can be treated as non-urgent." },
            { heading: "4. useTransition", content: "useTransition marks state updates as transitions so React can prioritize more urgent work." },
            { heading: "5. isPending", content: "useTransition returns an isPending value that indicates whether a transition is currently pending." },
            { heading: "6. startTransition", content: "startTransition wraps the state update that should be treated as non-urgent." }
        ],
        syntax: `import { useState, useTransition } from "react";

const [isPending, startTransition] = useTransition();

startTransition(() => {
    setValue(newValue);
});`,
        example: `import { useState, useTransition } from "react";

function App() {
    const [input, setInput] = useState("");
    const [search, setSearch] = useState("");
    const [isPending, startTransition] = useTransition();

    const handleChange = (e) => {
        const value = e.target.value;

        setInput(value);

        startTransition(() => {
            setSearch(value);
        });
    };

    return (
        <div>
            <h1>useTransition Example</h1>

            <input
                value={input}
                onChange={handleChange}
                placeholder="Search..."
            />

            {isPending && <p>Updating results...</p>}

            <h2>Search: {search}</h2>
        </div>
    );
}

export default App;`,
        output: "Typing updates the input immediately. The search update is marked as a transition and may be interrupted by urgent work.",
        realWorld: "A large dashboard can use transitions to keep search inputs responsive while updating expensive result sections.",
        keyPoints: [
            "React can prioritize rendering work.",
            "Urgent updates should remain responsive.",
            "useTransition marks updates as non-urgent.",
            "startTransition wraps a transition update.",
            "isPending indicates a pending transition.",
            "Transitions do not make expensive calculations automatically faster."
        ],
        practice: [
            {
                question: "Use useTransition to mark a state update as non-urgent.",
                code: `import { useState, useTransition } from "react";

function App() {
    const [text, setText] = useState("");
    const [result, setResult] = useState("");
    const [isPending, startTransition] = useTransition();

    const updateText = (e) => {
        const value = e.target.value;

        setText(value);

        startTransition(() => {
            setResult(value);
        });
    };

    return (
        <div>
            <input value={text} onChange={updateText} />

            {isPending && <p>Updating...</p>}

            <h2>{result}</h2>
        </div>
    );
}

export default App;`,
                output: "The input responds immediately while the result update is handled as a transition."
            }
        ],
        questions: [
            { question: "Which Hook marks updates as transitions?", options: ["useRef", "useTransition", "useContext", "useId"], answer: "useTransition", explanation: "useTransition allows React state updates to be marked as non-urgent transitions." },
            { question: "What does isPending indicate?", options: ["A component is deleted", "A transition is pending", "An API is installed", "A route is missing"], answer: "A transition is pending", explanation: "isPending indicates whether a transition started with startTransition is pending." }
        ]
    },
    {
        title: "useDeferredValue and Responsive Interfaces",
        description: "Learn how to defer non-urgent UI updates when working with expensive rendering.",
        explanation: [
            { heading: "1. What is useDeferredValue?", content: "useDeferredValue is a React Hook that lets a part of the UI lag behind a rapidly changing value." },
            { heading: "2. Deferred Values", content: "React can first update urgent parts of the interface and then update the part using the deferred value." },
            { heading: "3. Syntax", content: "Pass a value to useDeferredValue and use the returned deferred value in the part of the UI that can update later." },
            { heading: "4. Difference from useTransition", content: "useTransition marks a state update as non-urgent. useDeferredValue defers a value that is already changing." },
            { heading: "5. When to Use It", content: "It can help keep an input responsive when rendering a large or expensive result list." }
        ],
        syntax: `import { useState, useDeferredValue } from "react";

const [query, setQuery] = useState("");

const deferredQuery = useDeferredValue(query);`,
        example: `import { useState, useDeferredValue } from "react";

const items = [
    "React",
    "JavaScript",
    "Python",
    "Django",
    "SQL",
    "HTML",
    "CSS"
];

function App() {
    const [query, setQuery] = useState("");

    const deferredQuery = useDeferredValue(query);

    const filteredItems = items.filter(item =>
        item.toLowerCase().includes(
            deferredQuery.toLowerCase()
        )
    );

    return (
        <div>
            <h1>Deferred Search</h1>

            <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search technologies"
            />

            {filteredItems.map(item => (
                <p key={item}>{item}</p>
            ))}
        </div>
    );
}

export default App;`,
        output: "The input updates immediately. The filtered results use the deferred search value.",
        realWorld: "A large product search page can defer rendering of filtered results to help maintain a responsive search input.",
        keyPoints: [
            "useDeferredValue defers a changing value.",
            "It helps prioritize urgent UI updates.",
            "The returned value may temporarily be older than the latest value.",
            "It is useful for expensive rendering.",
            "It does not debounce network requests.",
            "useTransition and useDeferredValue solve related but different problems."
        ],
        practice: [
            {
                question: "Use useDeferredValue with a search input.",
                code: `import { useState, useDeferredValue } from "react";

function App() {
    const [search, setSearch] = useState("");
    const deferredSearch = useDeferredValue(search);

    const names = ["Basha", "Ravi", "Kiran", "John"];

    const filtered = names.filter(name =>
        name.toLowerCase().includes(
            deferredSearch.toLowerCase()
        )
    );

    return (
        <div>
            <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search names"
            />

            {filtered.map(name => (
                <p key={name}>{name}</p>
            ))}
        </div>
    );
}

export default App;`,
                output: "The list displays names matching the deferred search value."
            }
        ],
        questions: [
            { question: "What does useDeferredValue return?", options: ["A deferred version of a value", "A new component", "An API response", "A route"], answer: "A deferred version of a value", explanation: "useDeferredValue returns a version of a value that can lag behind the latest value." },
            { question: "Does useDeferredValue automatically debounce API requests?", options: ["Yes", "No", "Only with CSS", "Only with useRef"], answer: "No", explanation: "useDeferredValue defers UI updates; it is not a network request debouncing tool." }
        ]
    },
    {
        title: "Code Splitting, Lazy Loading and Suspense",
        description: "Reduce initial loading work by loading components when they are needed.",
        explanation: [
            { heading: "1. What is Code Splitting?", content: "Code splitting divides application code into smaller chunks that can be loaded separately." },
            { heading: "2. React.lazy", content: "React.lazy lets you define a component that is loaded dynamically when it is first rendered." },
            { heading: "3. Suspense", content: "Suspense displays fallback content while supported lazy-loaded content is loading." },
            { heading: "4. Dynamic Import", content: "Dynamic import() loads a JavaScript module asynchronously." },
            { heading: "5. Benefits", content: "Lazy loading can reduce the amount of JavaScript needed for the initial page, especially in larger applications." },
            { heading: "6. Error Handling", content: "A lazy-loaded module can fail to load. Use an Error Boundary to handle rendering errors." }
        ],
        syntax: `import { lazy, Suspense } from "react";

const Dashboard = lazy(() => import("./Dashboard"));

function App() {
    return (
        <Suspense fallback={<p>Loading...</p>}>
            <Dashboard />
        </Suspense>
    );
}`,
        example: `import { lazy, Suspense } from "react";

const Profile = lazy(() => import("./Profile"));

function App() {
    return (
        <div>
            <h1>My Application</h1>

            <Suspense fallback={<h2>Loading Profile...</h2>}>
                <Profile />
            </Suspense>
        </div>
    );
}

export default App;`,
        output: "Loading Profile... is displayed while the Profile component's module is being loaded.",
        realWorld: "InterviewMate can lazy-load large course pages, reports and dashboard sections when users navigate to them.",
        keyPoints: [
            "Code splitting separates application code into chunks.",
            "React.lazy loads a component dynamically.",
            "Suspense displays fallback content.",
            "Dynamic import() loads modules asynchronously.",
            "Lazy-loaded components should be wrapped in Suspense.",
            "Use error handling for failed module loading."
        ],
        practice: [
            {
                question: "Create a lazy-loaded Dashboard component.",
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
                output: "The fallback appears while Dashboard is loading. The Dashboard component is shown after loading."
            }
        ],
        questions: [
            { question: "Which React API supports lazy component loading?", options: ["React.lazy", "React.memo", "useRef", "createContext"], answer: "React.lazy", explanation: "React.lazy allows a component to be loaded dynamically." },
            { question: "What does Suspense display while supported content loads?", options: ["A database", "Fallback content", "A new route", "A CSS file"], answer: "Fallback content", explanation: "Suspense displays its fallback until the supported content is ready." }
        ]
    },
    {
        title: "Error Boundaries and Error Handling",
        description: "Handle rendering errors gracefully and prevent an entire interface from breaking.",
        explanation: [
            { heading: "1. What is an Error Boundary?", content: "An Error Boundary is a React component that catches rendering errors in its descendant component tree and displays fallback UI." },
            { heading: "2. Class Components", content: "React Error Boundaries are implemented using class component lifecycle methods such as getDerivedStateFromError or componentDidCatch." },
            { heading: "3. Fallback UI", content: "Fallback UI provides a useful message when a section of the application cannot render." },
            { heading: "4. componentDidCatch", content: "componentDidCatch can be used to log error details for debugging." },
            { heading: "5. Limitations", content: "Error Boundaries do not catch errors in event handlers, asynchronous callbacks or errors thrown inside the boundary itself." },
            { heading: "6. Application Structure", content: "You can place Error Boundaries around individual pages or important sections of an application." }
        ],
        syntax: `class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);

        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    render() {
        if (this.state.hasError) {
            return <h2>Something went wrong.</h2>;
        }

        return this.props.children;
    }
}`,
        example: `class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            hasError: false
        };
    }

    static getDerivedStateFromError(error) {
        return {
            hasError: true
        };
    }

    componentDidCatch(error, info) {
        console.error("Component error:", error, info);
    }

    render() {
        if (this.state.hasError) {
            return <h2>Something went wrong!</h2>;
        }

        return this.props.children;
    }
}

function Profile() {
    return <h2>User Profile</h2>;
}

function App() {
    return (
        <ErrorBoundary>
            <Profile />
        </ErrorBoundary>
    );
}

export default App;`,
        output: "The Profile component displays User Profile. If a descendant throws a rendering error, the boundary displays its fallback message.",
        realWorld: "An interview platform can use Error Boundaries around the quiz, editor and dashboard so an error in one section does not take down the entire interface.",
        keyPoints: [
            "Error Boundaries catch errors in descendant rendering.",
            "They are implemented using class components.",
            "getDerivedStateFromError updates fallback state.",
            "componentDidCatch can log error information.",
            "Fallback UI helps users recover gracefully.",
            "Event handler and asynchronous errors need separate handling."
        ],
        practice: [
            {
                question: "Create a basic Error Boundary with fallback UI.",
                code: `class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    render() {
        if (this.state.hasError) {
            return <h2>Something went wrong!</h2>;
        }

        return this.props.children;
    }
}

function App() {
    return (
        <ErrorBoundary>
            <h2>Application Content</h2>
        </ErrorBoundary>
    );
}

export default App;`,
                output: "Application Content is displayed normally. The boundary can show its fallback if a descendant throws during rendering."
            }
        ],
        questions: [
            { question: "Which lifecycle method updates Error Boundary state after an error?", options: ["componentDidMount", "getDerivedStateFromError", "componentWillUnmount", "useEffect"], answer: "getDerivedStateFromError", explanation: "getDerivedStateFromError lets an Error Boundary render fallback UI." },
            { question: "Do Error Boundaries catch errors in event handlers?", options: ["Always", "No", "Only in forms", "Only in development"], answer: "No", explanation: "Event handler errors need their own error handling." }
        ]
    },
    {
        title: "Portals, forwardRef and useImperativeHandle",
        description: "Explore advanced component integration and controlled access to child component methods.",
        explanation: [
            { heading: "1. What are React Portals?", content: "Portals let you render children into a DOM node outside the normal DOM hierarchy of the parent component." },
            { heading: "2. createPortal", content: "createPortal from react-dom creates a portal into a specified DOM container." },
            { heading: "3. forwardRef", content: "forwardRef lets a component receive a ref from its parent and pass it to a child element or component." },
            { heading: "4. useImperativeHandle", content: "useImperativeHandle lets a component customize the value exposed through a ref." },
            { heading: "5. Practical Uses", content: "Portals are useful for modals and tooltips. Refs can expose carefully selected imperative actions such as focusing an input." }
        ],
        syntax: `import { createPortal } from "react-dom";

// Render content into another DOM node
createPortal(
    <h2>Portal Content</h2>,
    document.getElementById("modal-root")
);`,
        example: `import { useRef, useImperativeHandle, forwardRef } from "react";

const CustomInput = forwardRef(function CustomInput(props, ref) {
    const inputRef = useRef(null);

    useImperativeHandle(ref, () => ({
        focus() {
            inputRef.current.focus();
        }
    }));

    return <input ref={inputRef} placeholder="Enter name" />;
});

function App() {
    const customInputRef = useRef(null);

    return (
        <div>
            <h1>Custom Ref Example</h1>

            <CustomInput ref={customInputRef} />

            <button onClick={() => customInputRef.current.focus()}>
                Focus Input
            </button>
        </div>
    );
}

export default App;`,
        output: "Clicking Focus Input calls the custom focus method exposed by CustomInput and focuses its input element.",
        realWorld: "A reusable modal can use a portal to appear above the main page. A custom input can expose a focus method to its parent.",
        keyPoints: [
            "Portals render content into another DOM node.",
            "createPortal comes from react-dom.",
            "Portals are useful for modals and tooltips.",
            "forwardRef passes refs into child components.",
            "useImperativeHandle customizes the exposed ref value.",
            "Expose only the imperative methods a parent actually needs."
        ],
        practice: [
            {
                question: "Create a child input that exposes a focus method to its parent.",
                code: `import {
    useRef,
    useImperativeHandle,
    forwardRef
} from "react";

const CustomInput = forwardRef(function CustomInput(props, ref) {
    const inputRef = useRef(null);

    useImperativeHandle(ref, () => ({
        focus: () => inputRef.current.focus()
    }));

    return <input ref={inputRef} />;
});

function App() {
    const inputRef = useRef(null);

    return (
        <div>
            <CustomInput ref={inputRef} />

            <button onClick={() => inputRef.current.focus()}>
                Focus
            </button>
        </div>
    );
}

export default App;`,
                output: "The parent calls the focus method exposed by the child component."
            }
        ],
        questions: [
            { question: "Which API renders content into another DOM node?", options: ["createPortal", "useState", "useMemo", "createContext"], answer: "createPortal", explanation: "createPortal renders React content into a different DOM container." },
            { question: "What is the purpose of useImperativeHandle?", options: ["Fetch API data", "Customize the value exposed through a ref", "Create CSS", "Navigate routes"], answer: "Customize the value exposed through a ref", explanation: "useImperativeHandle controls which methods or values are exposed through a ref." }
        ]
    },
    {
        title: "Advanced React Patterns and Component Composition",
        description: "Build flexible reusable components using composition and compound component patterns.",
        explanation: [
            { heading: "1. Component Composition", content: "Composition means building larger components by combining smaller components." },
            { heading: "2. children Prop", content: "The children prop allows a component to render content supplied between its opening and closing tags." },
            { heading: "3. Compound Components", content: "Compound components work together to provide a coordinated interface while keeping their implementation flexible." },
            { heading: "4. Reusable Components", content: "Reusable components help maintain consistent behavior and appearance across an application." },
            { heading: "5. Separation of Concerns", content: "A good component design separates responsibilities and keeps individual components easier to understand and maintain." }
        ],
        syntax: `function Card({ title, children }) {
    return (
        <div>
            <h2>{title}</h2>
            {children}
        </div>
    );
}

<Card title="Profile">
    <p>Welcome!</p>
</Card>`,
        example: `function Card({ title, children }) {
    return (
        <div style={{
            border: "1px solid #999",
            padding: "20px",
            borderRadius: "10px"
        }}>
            <h2>{title}</h2>

            {children}
        </div>
    );
}

function App() {
    return (
        <div>
            <h1>Component Composition</h1>

            <Card title="Student Profile">
                <p>Name: Basha</p>
                <p>Course: React Advanced</p>
            </Card>

            <Card title="Learning Status">
                <p>Progress: In Progress</p>
            </Card>
        </div>
    );
}

export default App;`,
        output: "Two reusable cards display different content using the same Card component.",
        realWorld: "InterviewMate can use reusable cards for lessons, quizzes, reports and dashboard statistics.",
        keyPoints: [
            "Composition combines smaller components.",
            "The children prop passes nested content.",
            "Compound components work together as a coordinated group.",
            "Reusable components reduce duplicated code.",
            "Keep component responsibilities clear.",
            "Choose composition when it makes components more flexible."
        ],
        practice: [
            {
                question: "Create a reusable Card component that accepts children.",
                code: `function Card({ title, children }) {
    return (
        <div>
            <h2>{title}</h2>
            {children}
        </div>
    );
}

function App() {
    return (
        <Card title="React Developer">
            <p>Learning Advanced React</p>
        </Card>
    );
}

export default App;`,
                output: "React Developer is displayed as the title, followed by Learning Advanced React."
            }
        ],
        questions: [
            { question: "Which prop contains nested content inside a component?", options: ["children", "className", "key", "ref"], answer: "children", explanation: "The children prop contains content nested between a component's tags." },
            { question: "What is component composition?", options: ["Combining components to build interfaces", "Deleting components", "Writing only CSS", "Creating database tables"], answer: "Combining components to build interfaces", explanation: "Composition builds larger interfaces from smaller reusable components." }
        ]
    },
    {
        title: "React Profiling and Performance Analysis",
        description: "Measure component rendering performance and identify unnecessary work.",
        explanation: [
            { heading: "1. What is Profiling?", content: "Profiling measures application performance to help identify slow rendering and expensive updates." },
            { heading: "2. React Developer Tools", content: "React Developer Tools provides component inspection and profiling features for React applications." },
            { heading: "3. Profiler Component", content: "The React Profiler component can collect information about rendering performance in a part of the component tree." },
            { heading: "4. onRender Callback", content: "The Profiler onRender callback receives information about a render, including timing details." },
            { heading: "5. Performance Optimization", content: "Measure first, identify the actual bottleneck, and then apply an appropriate optimization." },
            { heading: "6. Avoid Premature Optimization", content: "Do not add memoization everywhere without a reason. Unnecessary optimization can make code harder to maintain." }
        ],
        syntax: `import { Profiler } from "react";

function onRender(
    id,
    phase,
    actualDuration
) {
    console.log(id, phase, actualDuration);
}

<Profiler id="Dashboard" onRender={onRender}>
    <Dashboard />
</Profiler>`,
        example: `import { Profiler, useState } from "react";

function Dashboard() {
    const [count, setCount] = useState(0);

    return (
        <div>
            <h2>Dashboard</h2>
            <p>Count: {count}</p>

            <button onClick={() => setCount(count + 1)}>
                Increase
            </button>
        </div>
    );
}

function onRender(id, phase, actualDuration) {
    console.log("Component:", id);
    console.log("Phase:", phase);
    console.log("Render time:", actualDuration);
}

function App() {
    return (
        <Profiler id="Dashboard" onRender={onRender}>
            <Dashboard />
        </Profiler>
    );
}

export default App;`,
        output: "The Dashboard displays its counter. Profiler reports rendering information through the onRender callback in the console.",
        realWorld: "A large learning dashboard can be profiled to identify components that take too long to render before applying optimizations.",
        keyPoints: [
            "Profiling measures rendering performance.",
            "React Developer Tools includes a Profiler.",
            "React provides a Profiler component.",
            "onRender receives rendering timing information.",
            "Measure before optimizing.",
            "Avoid unnecessary memoization."
        ],
        practice: [
            {
                question: "Wrap a component with React Profiler and log its render duration.",
                code: `import { Profiler } from "react";

function onRender(id, phase, actualDuration) {
    console.log("Component:", id);
    console.log("Phase:", phase);
    console.log("Duration:", actualDuration);
}

function Dashboard() {
    return <h2>Dashboard Content</h2>;
}

function App() {
    return (
        <Profiler id="Dashboard" onRender={onRender}>
            <Dashboard />
        </Profiler>
    );
}

export default App;`,
                output: "The Dashboard renders and profiling details are reported through the browser console."
            }
        ],
        questions: [
            { question: "Which React component collects rendering performance information?", options: ["Profiler", "Fragment", "StrictMode", "Suspense"], answer: "Profiler", explanation: "React Profiler collects timing information about rendering in a component tree." },
            { question: "What should you do before optimizing performance?", options: ["Delete components", "Measure and identify bottlenecks", "Add useMemo everywhere", "Remove all state"], answer: "Measure and identify bottlenecks", explanation: "Profiling helps identify actual performance problems before making changes." }
        ]
    }
];

function ReactAdvanced() {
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

    // Load saved Advanced lesson progress
    useEffect(() => {
        let isMounted = true;

        const fetchProgress = async () => {
            try {
                const token = localStorage.getItem("accessToken");

                if (!token) return;

                const response = await API.get("learning/progress/", {
                    params: {
                        subject: "React",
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
                            /^react-advanced-(\d+)$/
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
                    "Error loading Advanced progress:",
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
                    level: "Advanced",
                    topic_key: `react-advanced-${topicIndex + 1}`,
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
                "Error saving Advanced progress:",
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
                "Error saving Advanced quiz:",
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

                    <h1>React Advanced Course ⚛️</h1>

                    <p>
                        Master advanced React concepts with practical examples and real-world applications.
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

                        <p>Take the React Advanced assessment.</p>

                        <button
                            onClick={() =>
                                navigate("/learning/react/advanced/quiz")
                            }
                        >
                            Start Advanced Quiz
                        </button>

                        <button
                            onClick={() =>
                                navigate("/learning/react/advanced/editor")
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

export default ReactAdvanced;
