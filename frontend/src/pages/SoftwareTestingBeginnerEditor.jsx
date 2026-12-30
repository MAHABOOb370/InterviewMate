
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const STARTER_CODE = `function App() {
    const testCases = [
        {
            name: "Valid Login",
            expected: "Login Successful",
            actual: "Login Successful"
        },
        {
            name: "Invalid Password",
            expected: "Error Message",
            actual: "Error Message"
        },
        {
            name: "Empty Username",
            expected: "Validation Error",
            actual: "Validation Error"
        }
    ];

    return (
        <div style={{ padding: "20px", fontFamily: "Arial" }}>
            <h1>Software Testing Dashboard</h1>
            <p>Beginner Testing Practice</p>

            <h2>Test Cases</h2>

            {testCases.map((test, index) => {
                const passed = test.expected === test.actual;

                return (
                    <div key={index} style={{
                        padding: "12px",
                        margin: "10px 0",
                        border: "1px solid #ddd",
                        borderRadius: "8px"
                    }}>
                        <h3>{test.name}</h3>
                        <p>Expected: {test.expected}</p>
                        <p>Actual: {test.actual}</p>
                        <strong style={{
                            color: passed ? "green" : "red"
                        }}>
                            {passed ? "PASS" : "FAIL"}
                        </strong>
                    </div>
                );
            })}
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
    <div id="root">Loading preview...</div>
    <div id="error"></div>
    <pre id="console-output"></pre>

    <script>
        const source = ${safeSource};

        function showError(error) {
            document.getElementById("error").textContent =
                "Testing Editor Error: " + (error.message || error);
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

function SoftwareTestingBeginnerEditor() {
    const navigate = useNavigate();

    const [code, setCode] = useState(STARTER_CODE);
    const [output, setOutput] = useState(
        "Your Software Testing preview will appear here..."
    );
    const [loading, setLoading] = useState(false);
    const [ready, setReady] = useState(true);
    const [runCount, setRunCount] = useState(0);

    const runCode = () => {
        setLoading(true);
        setReady(false);
        setOutput("Running testing program...");

        setRunCount(previous => previous + 1);

        setTimeout(() => {
            setLoading(false);
            setReady(true);
            setOutput("Testing preview updated successfully.");
        }, 1000);
    };

    const resetEditor = () => {
        setCode(STARTER_CODE);
        setOutput("Your Software Testing preview will appear here...");
        setRunCount(previous => previous + 1);
        setLoading(false);
        setReady(true);
    };

    return (
        <div className="editor-container">

            <nav className="editor-navbar">
                <h2>InterviewMate</h2>

                <button
                    onClick={() => navigate("/learning/software-testing/beginner")}
                >
                    Back to Lessons
                </button>
            </nav>

            <main className="editor-content">

                <div className="editor-heading">
                    <div>
                        <span>SOFTWARE TESTING PLAYGROUND</span>
                        <h1>Software Testing Code Editor 🧪</h1>
                        <p>Practise test cases, test results and basic testing concepts.</p>
                    </div>

                    <div className="runtime-status">
                        <span className={ready ? "status-ready" : "status-loading"}>
                            ● {ready ? "Testing Editor Ready" : "Running Tests..."}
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
                            placeholder="Write your testing practice code here..."
                        />

                    </div>

                    <div className="output-panel">

                        <h3>Live Preview</h3>

                        <iframe
                            key={runCount}
                            title="Software Testing Code Preview"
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

                    <h3>💡 Try these Software Testing examples</h3>

                    <button onClick={() => setCode(
                        `function App() {
    const expected = "Login Successful";
    const actual = "Login Successful";

    const result = expected === actual ? "PASS" : "FAIL";

    return (
        <div>
            <h1>Login Test</h1>
            <p>Expected: {expected}</p>
            <p>Actual: {actual}</p>
            <h2>{result}</h2>
        </div>
    );
}`
                    )}>
                        Test Case
                    </button>

                    <button onClick={() => setCode(
                        `function App() {
    const bugs = [
        {
            id: 1,
            title: "Login button not working",
            severity: "High",
            status: "Open"
        },
        {
            id: 2,
            title: "Incorrect page title",
            severity: "Low",
            status: "Fixed"
        }
    ];

    return (
        <div>
            <h1>Bug Report</h1>

            {bugs.map(bug => (
                <div key={bug.id}>
                    <h3>{bug.title}</h3>
                    <p>Severity: {bug.severity}</p>
                    <p>Status: {bug.status}</p>
                </div>
            ))}
        </div>
    );
}`
                    )}>
                        Bug Report
                    </button>

                    <button onClick={() => setCode(
                        `function App() {
    const tests = [
        { name: "Check username", passed: true },
        { name: "Check password", passed: true },
        { name: "Check login button", passed: false }
    ];

    const passedCount = tests.filter(test => test.passed).length;
    const failedCount = tests.length - passedCount;

    return (
        <div>
            <h1>Test Execution Report</h1>

            {tests.map((test, index) => (
                <p key={index}>
                    {test.name}: {test.passed ? "PASS" : "FAIL"}
                </p>
            ))}

            <h3>Passed: {passedCount}</h3>
            <h3>Failed: {failedCount}</h3>
        </div>
    );
}`
                    )}>
                        Test Execution
                    </button>

                    <button onClick={() => setCode(
                        `function App() {
    const username = "Basha";
    const password = "12345";

    const checks = [
        {
            name: "Username is not empty",
            result: username.length > 0
        },
        {
            name: "Password is not empty",
            result: password.length > 0
        },
        {
            name: "Password has at least 5 characters",
            result: password.length >= 5
        }
    ];

    return (
        <div>
            <h1>Validation Testing</h1>

            {checks.map((check, index) => (
                <p key={index}>
                    {check.name}: {check.result ? "PASS" : "FAIL"}
                </p>
            ))}
        </div>
    );
}`
                    )}>
                        Validation Testing
                    </button>

                </div>

            </main>
        </div>
    );
}

export default SoftwareTestingBeginnerEditor;
