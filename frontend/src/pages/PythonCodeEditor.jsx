
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

function PythonCodeEditor() {
    const navigate = useNavigate();
    const outputRef = useRef(null);
    const pyodideRef = useRef(null);

    const [code, setCode] = useState(
        'name = "Basha"\nprint("Hello", name)'
    );
    const [output, setOutput] = useState("");
    const [loading, setLoading] = useState(false);
    const [ready, setReady] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        let mounted = true;

        async function loadPython() {
            try {
                if (!window.loadPyodide) {
                    await new Promise((resolve, reject) => {
                        const script = document.createElement("script");
                        script.src =
                            "https://cdn.jsdelivr.net/pyodide/v0.29.3/full/pyodide.js";
                        script.onload = resolve;
                        script.onerror = () =>
                            reject(new Error("Could not load Python runtime."));
                        document.head.appendChild(script);
                    });
                }

                const pyodide = await window.loadPyodide();

                if (mounted) {
                    pyodideRef.current = pyodide;
                    setReady(true);
                }
            } catch (err) {
                if (mounted) {
                    setError("Unable to load Python. Check your internet connection.");
                }
            }
        }

        loadPython();

        return () => {
            mounted = false;
        };
    }, []);

    const runCode = async () => {
        if (!pyodideRef.current || loading) return;

        setLoading(true);
        setOutput("");
        setError("");

        try {
            const pyodide = pyodideRef.current;

            pyodide.setStdout({
                batched: (text) => {
                    setOutput((previous) => previous + text + "\n");
                }
            });

            pyodide.setStderr({
                batched: (text) => {
                    setOutput((previous) => previous + text + "\n");
                }
            });

            await pyodide.runPythonAsync(code);

            setOutput((previous) =>
                previous || "Code executed successfully (no output)."
            );
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const resetEditor = () => {
        setCode('print("Hello, World!")');
        setOutput("");
        setError("");
    };

    return (
        <div className="editor-container">
            <nav className="editor-navbar">
                <h2>InterviewMate</h2>

                <button
                    onClick={() =>
                        navigate("/learning/python/beginner")
                    }
                >
                    Back to Lessons
                </button>
            </nav>

            <main className="editor-content">
                <div className="editor-heading">
                    <div>
                        <span>PYTHON PLAYGROUND</span>
                        <h1>Python Code Editor 🐍</h1>
                        <p>Write, run and practise Python programs.</p>
                    </div>

                    <div className="runtime-status">
                        <span className={ready ? "status-ready" : "status-loading"}>
                            ● {ready ? "Python Ready" : "Loading Python..."}
                        </span>
                    </div>
                </div>

                <div className="editor-workspace">
                    <div className="editor-panel">
                        <div className="editor-toolbar">
                            <span>📄 main.py</span>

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
                                    disabled={!ready || loading}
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
                            placeholder="Write your Python code here..."
                        />
                    </div>

                    <div className="output-panel" ref={outputRef}>
                        <h3>Terminal Output</h3>

                        <pre>
                            {output || "Your program output will appear here..."}
                        </pre>

                        {error && (
                            <div className="editor-error">
                                <strong>Python Error:</strong>
                                <pre>{error}</pre>
                            </div>
                        )}
                    </div>
                </div>

                <div className="editor-tips">
                    <h3>💡 Try these Python programs</h3>

                    <button
                        onClick={() =>
                            setCode('print("Hello, World!")')
                        }
                    >
                        Hello World
                    </button>

                    <button
                        onClick={() =>
                            setCode(
                                'a = 10\nb = 20\nprint("Sum:", a + b)'
                            )
                        }
                    >
                        Addition
                    </button>

                    <button
                        onClick={() =>
                            setCode(
                                'for i in range(1, 6):\n    print(i)'
                            )
                        }
                    >
                        For Loop
                    </button>

                    <button
                        onClick={() =>
                            setCode(
                                'def greet(name):\n    print("Hello", name)\n\ngreet("Basha")'
                            )
                        }
                    >
                        Functions
                    </button>
                </div>
            </main>
        </div>
    );
}

export default PythonCodeEditor;
