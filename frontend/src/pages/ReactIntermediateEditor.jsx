
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const STARTER_CODE = `function App() {
    const [count, setCount] = React.useState(0);
    const [name, setName] = React.useState("");

    const inputRef = React.useRef(null);

    const doubledCount = React.useMemo(() => {
        return count * 2;
    }, [count]);

    const increaseCount = React.useCallback(() => {
        setCount(previous => previous + 1);
    }, []);

    const focusInput = () => {
        inputRef.current.focus();
    };

    return (
        <div style={{
            padding: "25px",
            fontFamily: "Arial",
            textAlign: "center"
        }}>
            <h1>React Intermediate Playground ⚛️</h1>

            <h2>useState Example</h2>
            <h3>Count: {count}</h3>
            <h3>Doubled Count: {doubledCount}</h3>

            <button onClick={increaseCount}>
                Increase Count
            </button>

            <hr />

            <h2>useRef Example</h2>

            <input
                ref={inputRef}
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <button onClick={focusInput}>
                Focus Input
            </button>

            <h3>Hello, {name || "React Developer"}!</h3>
        </div>
    );
}`;

const PRACTICE_EXAMPLES = [
    {
        name: "useRef Example",
        code: `function App() {
    const inputRef = React.useRef(null);

    const focusInput = () => {
        inputRef.current.focus();
    };

    return (
        <div style={{ padding: "25px", fontFamily: "Arial" }}>
            <h1>useRef Example</h1>

            <input
                ref={inputRef}
                placeholder="Enter something"
            />

            <button onClick={focusInput}>
                Focus Input
            </button>
        </div>
    );
}`
    },
    {
        name: "useMemo Example",
        code: `function App() {
    const [number, setNumber] = React.useState(5);

    const square = React.useMemo(() => {
        return number * number;
    }, [number]);

    return (
        <div style={{ padding: "25px", fontFamily: "Arial" }}>
            <h1>useMemo Example</h1>

            <h2>Number: {number}</h2>
            <h2>Square: {square}</h2>

            <button onClick={() => setNumber(number + 1)}>
                Increase Number
            </button>
        </div>
    );
}`
    },
    {
        name: "useCallback Example",
        code: `function App() {
    const [count, setCount] = React.useState(0);

    const increaseCount = React.useCallback(() => {
        setCount(previous => previous + 1);
    }, []);

    return (
        <div style={{ padding: "25px", fontFamily: "Arial" }}>
            <h1>useCallback Example</h1>

            <h2>Count: {count}</h2>

            <button onClick={increaseCount}>
                Increase Count
            </button>
        </div>
    );
}`
    },
    {
        name: "Context API Example",
        code: `const ThemeContext = React.createContext();

function Child() {
    const theme = React.useContext(ThemeContext);

    return (
        <h2 style={{ color: theme }}>
            Context Value: {theme}
        </h2>
    );
}

function App() {
    return (
        <div style={{ padding: "25px", fontFamily: "Arial" }}>
            <h1>Context API Example</h1>

            <ThemeContext.Provider value="blue">
                <Child />
            </ThemeContext.Provider>
        </div>
    );
}`
    }
];

function createPreviewDocument(source) {
    const safeSource = JSON.stringify(source).replace(/</g, "\\u003c");

    return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <style>
        body {
            margin: 0;
            padding: 15px;
            font-family: Arial, sans-serif;
        }

        button {
            padding: 9px 16px;
            margin: 6px;
            cursor: pointer;
        }

        input {
            padding: 10px;
            margin: 6px;
        }
    </style>
</head>

<body>
    <div id="root"></div>
    <div id="preview-error"
         style="color:red; white-space:pre-wrap; margin-top:10px;">
    </div>

    <script>
        const source = ${safeSource};

        function loadScript(src) {
            return new Promise((resolve, reject) => {
                const script = document.createElement("script");

                script.src = src;

                script.onload = resolve;

                script.onerror = () => {
                    reject(new Error("Failed to load: " + src));
                };

                document.head.appendChild(script);
            });
        }

        async function renderReactApp() {
            const errorBox = document.getElementById("preview-error");

            try {
                // Load React first
                await loadScript(
                    "https://cdn.jsdelivr.net/npm/react@18.3.1/umd/react.development.js"
                );

                // Load ReactDOM after React
                await loadScript(
                    "https://cdn.jsdelivr.net/npm/react-dom@18.3.1/umd/react-dom.development.js"
                );

                // Load Babel after ReactDOM
                await loadScript(
                    "https://cdn.jsdelivr.net/npm/@babel/standalone@7.26.10/babel.min.js"
                );

                // Convert JSX into JavaScript
                const transformed = Babel.transform(source, {
                    presets: ["react"]
                }).code;

                // Create the App component
                const App = new Function(
                    "React",
                    transformed + "\\nreturn App;"
                )(window.React);

                // Render the component
                const root = ReactDOM.createRoot(
                    document.getElementById("root")
                );

                root.render(React.createElement(App));

            } catch (error) {
                errorBox.textContent =
                    "Preview Error: " + error.message;
            }
        }

        renderReactApp();
    <\/script>
</body>
</html>`;
}

function ReactIntermediateEditor() {
    const navigate = useNavigate();

    const [editorCode, setEditorCode] = useState(STARTER_CODE);

    const [previewDocument, setPreviewDocument] = useState(
        () => createPreviewDocument(STARTER_CODE)
    );

    const [runtimeStatus, setRuntimeStatus] = useState("ready");

    const runCode = () => {
        setRuntimeStatus("loading");

        setPreviewDocument(createPreviewDocument(editorCode));

        setTimeout(() => {
            setRuntimeStatus("ready");
        }, 500);
    };

    const resetCode = () => {
        setEditorCode(STARTER_CODE);
        setPreviewDocument(createPreviewDocument(STARTER_CODE));
        setRuntimeStatus("ready");
    };

    const loadExample = (example) => {
        setEditorCode(example.code);
        setPreviewDocument(createPreviewDocument(example.code));
        setRuntimeStatus("ready");
    };

    return (
        <div className="editor-container">

            <nav className="editor-navbar">
                <h2>InterviewMate</h2>

                <button onClick={() => navigate("/learning/react/intermediate")}>
                    Back to Lessons
                </button>
            </nav>

            <div className="editor-content">

                <div className="editor-heading">
                    <h1>React Intermediate Code Editor ⚛️</h1>

                    <p>
                        Practice React Hooks, Context API and component
                        optimization with live preview.
                    </p>
                </div>

                <div className="runtime-status">
                    <span className="status-ready">
                        {runtimeStatus === "loading"
                            ? "Updating Preview..."
                            : "React Editor Ready"}
                    </span>
                </div>

                <div className="editor-workspace">

                    <div className="editor-panel">

                        <div className="editor-toolbar">
                            <h3>React Code</h3>

                            <button
                                className="run-button"
                                onClick={runCode}
                            >
                                Run Code ▶
                            </button>

                            <button onClick={resetCode}>
                                Reset Code
                            </button>
                        </div>

                        <textarea
                            className="python-textarea"
                            value={editorCode}
                            onChange={(e) => setEditorCode(e.target.value)}
                            spellCheck="false"
                        />

                    </div>

                    <div className="output-panel">

                        <h3>Live Preview</h3>

                        <iframe
                            title="React Live Preview"
                            srcDoc={previewDocument}
                            sandbox="allow-scripts"
                            style={{
                                width: "100%",
                                minHeight: "450px",
                                border: "1px solid #ccc",
                                borderRadius: "8px",
                                backgroundColor: "white"
                            }}
                        />

                    </div>

                </div>

                <div className="editor-tips">

                    <h3>Practice Examples 💡</h3>

                    <p>
                        Select an example to load its React code into the editor.
                    </p>

                    {PRACTICE_EXAMPLES.map((example, index) => (
                        <button
                            key={index}
                            onClick={() => loadExample(example)}
                        >
                            {example.name}
                        </button>
                    ))}

                </div>

            </div>
        </div>
    );
}

export default ReactIntermediateEditor;
