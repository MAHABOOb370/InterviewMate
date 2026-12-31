
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const STARTER_CODE = `function App() {
    const [count, setCount] = React.useState(0);

    return (
        <div style={{ textAlign: "center", padding: "30px" }}>
            <h1>Hello React!</h1>
            <p>Welcome to React Code Editor.</p>

            <h2>Count: {count}</h2>

            <button onClick={() => setCount(count + 1)}>
                Increase Count
            </button>
        </div>
    );
}`;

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
            font-family: Arial, sans-serif;
            padding: 15px;
            color: #1e293b;
        }

        button {
            padding: 10px 16px;
            background: #2563eb;
            color: white;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            margin: 5px;
        }

        input {
            padding: 10px;
            margin: 5px;
        }

        #error {
            color: #dc2626;
            white-space: pre-wrap;
            margin-top: 15px;
        }

        #console-output {
            white-space: pre-wrap;
            color: #15803d;
        }
    </style>
</head>

<body>
    <div id="root">Loading React preview...</div>
    <div id="error"></div>
    <pre id="console-output"></pre>

    <script>
        const source = ${safeSource};

        function showError(error) {
            document.getElementById("error").textContent =
                "React Error: " + (error.message || error);
        }

        function loadScript(url) {
            return new Promise((resolve, reject) => {
                const script = document.createElement("script");

                script.src = url;

                script.onload = resolve;

                script.onerror = () => {
                    reject(new Error("Could not load: " + url));
                };

                document.head.appendChild(script);
            });
        }

        async function runReactCode() {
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

                if (!window.React || !window.ReactDOM || !window.Babel) {
                    throw new Error("React libraries failed to initialize.");
                }

                const originalLog = console.log;

                console.log = function(...args) {
                    document.getElementById("console-output").textContent +=
                        args.map(item =>
                            typeof item === "object"
                                ? JSON.stringify(item)
                                : String(item)
                        ).join(" ") + "\\n";

                    originalLog.apply(console, args);
                };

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
                showError(error);
                document.getElementById("root").textContent = "";
            }
        }

        runReactCode();
    <\/script>
</body>
</html>`;
}

function ReactBeginnerEditor() {
    const navigate = useNavigate();

    const [code, setCode] = useState(STARTER_CODE);
    const [output, setOutput] = useState(
        "Your React preview will appear here..."
    );
    const [loading, setLoading] = useState(false);
    const [ready, setReady] = useState(true);
    const [runCount, setRunCount] = useState(0);

    const runCode = () => {
        setLoading(true);
        setReady(false);
        setOutput("Running React code...");

        setRunCount(previous => previous + 1);

        setTimeout(() => {
            setLoading(false);
            setReady(true);
            setOutput("React preview updated successfully.");
        }, 1000);
    };

    const resetEditor = () => {
        setCode(STARTER_CODE);
        setOutput("Your React preview will appear here...");
        setRunCount(previous => previous + 1);
        setLoading(false);
        setReady(true);
    };

    return (
        <div className="editor-container">

            <nav className="editor-navbar">
                <h2>InterviewMate</h2>

                <button
                    onClick={() => navigate("/learning/react/beginner")}
                >
                    Back to Lessons
                </button>
            </nav>

            <main className="editor-content">

                <div className="editor-heading">
                    <div>
                        <span>REACT PLAYGROUND</span>
                        <h1>React Code Editor ⚛️</h1>
                        <p>Write, run and practise React programs.</p>
                    </div>

                    <div className="runtime-status">
                        <span className={ready ? "status-ready" : "status-loading"}>
                            ● {ready ? "React Editor Ready" : "Loading React..."}
                        </span>
                    </div>
                </div>

                <div className="editor-workspace">

                    <div className="editor-panel">

                        <div className="editor-toolbar">
                            <span>📄 App.jsx</span>

                            <div>
                                <button
                                    onClick={resetEditor}
                                    disabled={loading}
                                >
                                    Reset
                                </button>

                                <button
                                    className="run-button"
                                    onClick={runCode}
                                    disabled={loading}
                                >
                                    {loading ? "Running..." : "▶ Run Code"}
                                </button>
                            </div>
                        </div>

                        <textarea
                            className="python-textarea"
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            spellCheck="false"
                            placeholder="Write your React code here..."
                        />

                    </div>

                    <div className="output-panel">

                        <h3>Live Preview</h3>

                        <iframe
                            key={runCount}
                            title="React Code Preview"
                            sandbox="allow-scripts"
                            srcDoc={createPreviewDocument(code)}
                            style={{
                                width: "100%",
                                height: "400px",
                                border: "none",
                                background: "white"
                            }}
                        />

                        <pre>{output}</pre>

                    </div>

                </div>

                <div className="editor-tips">

                    <h3>💡 Try these React programs</h3>

                    <button onClick={() => setCode(
                        `function App() {
    return <h1>Hello, World!</h1>;
}`
                    )}>
                        Hello World
                    </button>

                    <button onClick={() => setCode(
                        `function App() {
    return (
        <div>
            <h1>My Profile</h1>
            <p>Name: Basha</p>
            <p>Role: React Developer</p>
        </div>
    );
}`
                    )}>
                        Profile Component
                    </button>

                    <button onClick={() => setCode(
                        `function App() {
    const [count, setCount] = React.useState(0);

    return (
        <div>
            <h1>Counter: {count}</h1>
            <button onClick={() => setCount(count + 1)}>
                Increase
            </button>
        </div>
    );
}`
                    )}>
                        useState
                    </button>

                    <button onClick={() => setCode(
                        `function App() {
    const subjects = ["Python", "Java", "React"];

    return (
        <div>
            <h1>My Subjects</h1>
            {subjects.map((subject, index) => (
                <p key={index}>{subject}</p>
            ))}
        </div>
    );
}`
                    )}>
                        Lists and Map
                    </button>

                </div>

            </main>
        </div>
    );
}

export default ReactBeginnerEditor;
