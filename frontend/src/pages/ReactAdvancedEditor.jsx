
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const STARTER_CODE = `function App() {
    const [count, setCount] = React.useState(0);

    const [items, dispatch] = React.useReducer(
        (state, action) => {
            switch (action.type) {
                case "ADD":
                    return [...state, action.payload];
                case "REMOVE":
                    return state.filter((item) => item !== action.payload);
                default:
                    return state;
            }
        },
        []
    );

    const doubledCount = React.useMemo(() => {
        return count * 2;
    }, [count]);

    return (
        <div style={{ padding: "20px", fontFamily: "Arial" }}>
            <h2>React Advanced Editor ⚛️</h2>

            <h3>useReducer Example</h3>
            <button onClick={() => dispatch({
                type: "ADD",
                payload: "React Item " + (items.length + 1)
            })}>
                Add Item
            </button>

            {items.map((item, index) => (
                <p key={index}>
                    {item}
                    <button onClick={() => dispatch({
                        type: "REMOVE",
                        payload: item
                    })}>
                        Remove
                    </button>
                </p>
            ))}

            <hr />

            <h3>useMemo Example</h3>
            <p>Count: {count}</p>
            <p>Doubled Count: {doubledCount}</p>

            <button onClick={() => setCount(count + 1)}>
                Increase Count
            </button>
        </div>
    );
}`;

const EXAMPLES = {
    "useReducer Example": `function App() {
    const [count, dispatch] = React.useReducer(
        (state, action) => {
            if (action === "INCREMENT") return state + 1;
            if (action === "DECREMENT") return state - 1;
            if (action === "RESET") return 0;
            return state;
        },
        0
    );

    return (
        <div style={{ padding: "20px" }}>
            <h2>useReducer Example</h2>
            <h3>Count: {count}</h3>
            <button onClick={() => dispatch("INCREMENT")}>+</button>
            <button onClick={() => dispatch("DECREMENT")}>-</button>
            <button onClick={() => dispatch("RESET")}>Reset</button>
        </div>
    );
}`,

    "React.memo Example": `const Child = React.memo(function Child({ name }) {
    console.log("Child rendered");

    return <h3>Hello, {name}!</h3>;
});

function App() {
    const [count, setCount] = React.useState(0);

    return (
        <div style={{ padding: "20px" }}>
            <h2>React.memo Example</h2>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>
                Increase Count
            </button>
            <Child name="Basha" />
            <p>Open browser console to observe rendering.</p>
        </div>
    );
}`,

    "useTransition Example": `function App() {
    const [text, setText] = React.useState("");
    const [list, setList] = React.useState([]);
    const [isPending, startTransition] = React.useTransition();

    function handleChange(event) {
        const value = event.target.value;
        setText(value);

        startTransition(() => {
            const newList = [];
            for (let i = 0; i < 500; i++) {
                newList.push(value + " - Item " + i);
            }
            setList(newList);
        });
    }

    return (
        <div style={{ padding: "20px" }}>
            <h2>useTransition Example</h2>
            <input value={text} onChange={handleChange}
                placeholder="Type something..." />
            <p>{isPending ? "Updating..." : "Ready"}</p>
            <ul>
                {list.slice(0, 10).map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </div>
    );
}`,

    "useDeferredValue Example": `function App() {
    const [text, setText] = React.useState("");
    const deferredText = React.useDeferredValue(text);

    const results = [];
    for (let i = 0; i < 100; i++) {
        results.push(deferredText + " Result " + i);
    }

    return (
        <div style={{ padding: "20px" }}>
            <h2>useDeferredValue Example</h2>
            <input
                value={text}
                onChange={(event) => setText(event.target.value)}
                placeholder="Search..."
            />
            <h3>Results</h3>
            {results.slice(0, 10).map((item, index) => (
                <p key={index}>{item}</p>
            ))}
        </div>
    );
}`,

    "Custom Hook Example": `function useCounter() {
    const [count, setCount] = React.useState(0);

    const increment = () => setCount(count + 1);
    const decrement = () => setCount(count - 1);
    const reset = () => setCount(0);

    return { count, increment, decrement, reset };
}

function App() {
    const { count, increment, decrement, reset } = useCounter();

    return (
        <div style={{ padding: "20px" }}>
            <h2>Custom Hook Example</h2>
            <h3>Count: {count}</h3>
            <button onClick={increment}>Increment</button>
            <button onClick={decrement}>Decrement</button>
            <button onClick={reset}>Reset</button>
        </div>
    );
}`
};

function ReactAdvancedEditor() {
    const navigate = useNavigate();

    const [code, setCode] = useState(STARTER_CODE);
    const [preview, setPreview] = useState("");
    const [status, setStatus] = useState("ready");
    const [error, setError] = useState("");

    const createPreviewDocument = (source) => {
        return `
            <!DOCTYPE html>
            <html>
            <head>
                <meta charset="UTF-8" />
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        padding: 15px;
                    }
                    button {
                        padding: 8px 12px;
                        margin: 5px;
                        cursor: pointer;
                    }
                    input {
                        padding: 8px;
                        margin: 5px;
                    }
                </style>
            </head>
            <body>
                <div id="root"></div>

                <script>
                    function loadScript(url) {
                        return new Promise((resolve, reject) => {
                            const script = document.createElement("script");
                            script.src = url;
                            script.onload = resolve;
                            script.onerror = () => reject(
                                new Error("Unable to load: " + url)
                            );
                            document.head.appendChild(script);
                        });
                    }

                    async function runReact() {
                        try {
                            await loadScript(
                                "https://cdn.jsdelivr.net/npm/react@18.3.1/umd/react.development.js"
                            );

                            await loadScript(
                                "https://cdn.jsdelivr.net/npm/react-dom@18.3.1/umd/react-dom.development.js"
                            );

                            await loadScript(
                                "https://cdn.jsdelivr.net/npm/@babel/standalone@7.26.10/babel.min.js"
                            );

                            const source = ${JSON.stringify(source)};

                            const transformed = Babel.transform(source, {
                                presets: ["react"]
                            }).code;

                            const App = new Function(
                                "React",
                                transformed + "\\nreturn App;"
                            )(React);

                            const root = ReactDOM.createRoot(
                                document.getElementById("root")
                            );

                            root.render(React.createElement(App));

                        } catch (error) {
                            document.getElementById("root").innerHTML =
                                "<h3 style='color:red'>Preview Error</h3><pre>" +
                                error.message +
                                "</pre>";
                        }
                    }

                    runReact();
                </script>
            </body>
            </html>
        `;
    };

    const handleRun = () => {
        setStatus("loading");
        setError("");
        setPreview(createPreviewDocument(code));
        setStatus("ready");
    };

    const handleReset = () => {
        setCode(STARTER_CODE);
        setError("");
        setPreview(createPreviewDocument(STARTER_CODE));
        setStatus("ready");
    };

    const loadExample = (exampleName) => {
        const exampleCode = EXAMPLES[exampleName];
        setCode(exampleCode);
        setError("");
        setPreview(createPreviewDocument(exampleCode));
        setStatus("ready");
    };

    return (
        <div className="editor-container">
            <nav className="editor-navbar">
                <button onClick={() => navigate("/learning/react/advanced")}>
                    ← Back to Lessons
                </button>
                <h2>InterviewMate</h2>
            </nav>

            <div className="editor-content">
                <div className="editor-heading">
                    <h1>React Advanced Code Editor ⚛️</h1>
                    <p>
                        Practice advanced React Hooks, performance optimization
                        and advanced component patterns with live preview.
                    </p>
                </div>

                <div className="runtime-status">
                    {status === "ready"
                        ? "React Editor Ready"
                        : "Loading Preview..."}
                </div>

                <div className="editor-workspace">
                    <div className="editor-panel">
                        <div className="editor-toolbar">
                            <h3>React Code</h3>

                            <button onClick={handleRun} className="run-button">
                                Run Code ▶
                            </button>

                            <button onClick={handleReset}>
                                Reset Code
                            </button>
                        </div>

                        <textarea
                            className="python-textarea"
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            spellCheck="false"
                        />
                    </div>

                    <div className="editor-panel">
                        <div className="editor-toolbar">
                            <h3>Live Preview</h3>
                        </div>

                        <div className="output-panel">
                            {preview ? (
                                <iframe
                                    title="React Live Preview"
                                    srcDoc={preview}
                                    sandbox="allow-scripts"
                                    style={{
                                        width: "100%",
                                        height: "450px",
                                        border: "none",
                                        background: "white"
                                    }}
                                />
                            ) : (
                                <p>React Live Preview</p>
                            )}
                        </div>
                    </div>
                </div>

                <div className="editor-tips">
                    <h3>Practice Examples 💡</h3>
                    <p>
                        Select an example to load its React code into the editor.
                    </p>

                    <div>
                        {Object.keys(EXAMPLES).map((example) => (
                            <button
                                key={example}
                                onClick={() => loadExample(example)}
                            >
                                {example}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ReactAdvancedEditor;
