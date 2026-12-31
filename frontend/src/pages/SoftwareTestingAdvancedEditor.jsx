
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const STARTER_CODE = `function App() {
    const testCases = [
        {
            name: "Boundary Value Analysis",
            input: 0,
            expected: "Invalid",
            actual: "Invalid"
        },
        {
            name: "Equivalence Partitioning",
            input: 25,
            expected: "Valid",
            actual: "Valid"
        },
        {
            name: "API Status Code Testing",
            input: 201,
            expected: "Created",
            actual: "Created"
        },
        {
            name: "Security Testing",
            input: "SQL Injection",
            expected: "Blocked",
            actual: "Allowed"
        }
    ];

    return (
        <div style={{ padding: "20px", fontFamily: "Arial" }}>
            <h1>Advanced Testing Dashboard</h1>
            <p>Practise advanced software testing techniques.</p>

            <h2>Advanced Test Execution Results</h2>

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
                        <p>Input: {test.input}</p>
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

function SoftwareTestingAdvancedEditor() {
    const navigate = useNavigate();

    const [code, setCode] = useState(STARTER_CODE);
    const [output, setOutput] = useState(
        "Your Advanced Software Testing preview will appear here..."
    );
    const [loading, setLoading] = useState(false);
    const [ready, setReady] = useState(true);
    const [runCount, setRunCount] = useState(0);

    const runCode = () => {
        setLoading(true);
        setReady(false);
        setOutput("Running advanced testing program...");

        setRunCount(previous => previous + 1);

        setTimeout(() => {
            setLoading(false);
            setReady(true);
            setOutput("Advanced testing preview updated successfully.");
        }, 1000);
    };

    const resetEditor = () => {
        setCode(STARTER_CODE);
        setOutput("Your Advanced Software Testing preview will appear here...");
        setRunCount(previous => previous + 1);
        setLoading(false);
        setReady(true);
    };

    return (
        <div className="editor-container">

            <nav className="editor-navbar">
                <h2>InterviewMate</h2>

                <button
                    onClick={() => navigate("/learning/software-testing/advanced")}
                >
                    Back to Lessons
                </button>
            </nav>

            <main className="editor-content">

                <div className="editor-heading">
                    <div>
                        <span>SOFTWARE TESTING PLAYGROUND</span>
                        <h1>Advanced Software Testing Code Editor 🧪</h1>
                        <p>Practise advanced testing techniques and test execution.</p>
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
                            placeholder="Write your advanced testing practice code here..."
                        />

                    </div>

                    <div className="output-panel">

                        <h3>Live Preview</h3>

                        <iframe
                            key={runCount}
                            title="Software Testing Advanced Code Preview"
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

                    <h3>💡 Try these Advanced Software Testing examples</h3>

                    <button onClick={() => setCode(
                        `function App() {
    const testCases = [
        { input: 0, expected: "Invalid" },
        { input: 1, expected: "Valid" },
        { input: 50, expected: "Valid" },
        { input: 100, expected: "Valid" },
        { input: 101, expected: "Invalid" }
    ];

    return (
        <div>
            <h1>Boundary Value Analysis</h1>
            <p>Valid age range: 1 to 100</p>

            {testCases.map((test, index) => {
                const actual =
                    test.input >= 1 && test.input <= 100
                        ? "Valid"
                        : "Invalid";

                const passed = actual === test.expected;

                return (
                    <div key={index}>
                        <p>Input: {test.input}</p>
                        <p>Expected: {test.expected}</p>
                        <p>Actual: {actual}</p>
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
}`
                    )}>
                        Boundary Value Analysis
                    </button>

                    <button onClick={() => setCode(
                        `function App() {
    const testCases = [
        { role: "Admin", active: true, expected: "Access Granted" },
        { role: "Student", active: true, expected: "Access Granted" },
        { role: "Guest", active: false, expected: "Access Denied" },
        { role: "Admin", active: false, expected: "Access Denied" }
    ];

    return (
        <div>
            <h1>Decision Table Testing</h1>

            {testCases.map((test, index) => {
                const actual =
                    test.active &&
                    (test.role === "Admin" || test.role === "Student")
                        ? "Access Granted"
                        : "Access Denied";

                const passed = actual === test.expected;

                return (
                    <div key={index}>
                        <h3>Test Case {index + 1}</h3>
                        <p>Role: {test.role}</p>
                        <p>Active: {String(test.active)}</p>
                        <p>Expected: {test.expected}</p>
                        <p>Actual: {actual}</p>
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
}`
                    )}>
                        Decision Table Testing
                    </button>

                    <button onClick={() => setCode(
                        `function App() {
    const apiTests = [
        { endpoint: "/api/login", status: 200, expected: 200 },
        { endpoint: "/api/books", status: 200, expected: 200 },
        { endpoint: "/api/register", status: 201, expected: 201 },
        { endpoint: "/api/profile", status: 401, expected: 200 },
        { endpoint: "/api/books/999", status: 404, expected: 404 }
    ];

    return (
        <div>
            <h1>API Testing Report</h1>

            {apiTests.map((test, index) => {
                const passed = test.status === test.expected;

                return (
                    <div key={index}>
                        <h3>{test.endpoint}</h3>
                        <p>Expected Status: {test.expected}</p>
                        <p>Actual Status: {test.status}</p>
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
}`
                    )}>
                        API Testing
                    </button>

                    <button onClick={() => setCode(
                        `function App() {
    const performanceTests = [
        { users: 100, responseTime: 200, limit: 500 },
        { users: 500, responseTime: 450, limit: 500 },
        { users: 1000, responseTime: 850, limit: 500 },
        { users: 2000, responseTime: 1200, limit: 500 }
    ];

    return (
        <div>
            <h1>Performance Testing</h1>
            <p>Maximum expected response time: 500 ms</p>

            {performanceTests.map((test, index) => {
                const passed = test.responseTime <= test.limit;

                return (
                    <div key={index}>
                        <h3>Test {index + 1}</h3>
                        <p>Concurrent Users: {test.users}</p>
                        <p>Response Time: {test.responseTime} ms</p>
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
}`
                    )}>
                        Performance Testing
                    </button>

                    <button onClick={() => setCode(
                        `function App() {
    const risks = [
        { feature: "Payment Processing", impact: 10, probability: 9 },
        { feature: "User Login", impact: 8, probability: 7 },
        { feature: "Profile Picture", impact: 3, probability: 2 },
        { feature: "Book Search", impact: 6, probability: 5 }
    ];

    return (
        <div>
            <h1>Risk-Based Testing</h1>

            {risks.map((risk, index) => {
                const score = risk.impact * risk.probability;

                const level =
                    score >= 50 ? "High Risk" :
                    score >= 20 ? "Medium Risk" :
                    "Low Risk";

                return (
                    <div key={index}>
                        <h3>{risk.feature}</h3>
                        <p>Impact: {risk.impact}</p>
                        <p>Probability: {risk.probability}</p>
                        <p>Risk Score: {score}</p>
                        <strong>{level}</strong>
                    </div>
                );
            })}
        </div>
    );
}`
                    )}>
                        Risk-Based Testing
                    </button>

                </div>

            </main>
        </div>
    );
}

export default SoftwareTestingAdvancedEditor;
