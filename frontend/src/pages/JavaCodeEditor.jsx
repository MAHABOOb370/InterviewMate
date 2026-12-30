import { useState } from "react";
import { useNavigate } from "react-router-dom";

function JavaCodeEditor() {
    const navigate = useNavigate();

    const defaultCode = `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`;

    const [code, setCode] = useState(defaultCode);
    const [output, setOutput] = useState(
        "Your program output will appear here..."
    );

    const [input, setInput] = useState("");
    const [activeTab, setActiveTab] = useState("output");

    const resetEditor = () => {
        setCode(defaultCode);
        setInput("");
        setOutput("Your program output will appear here...");
        setActiveTab("output");
    };

    const loadExample = (example) => {
        setCode(example);
        setOutput("Click Run Code to execute your program.");
        setActiveTab("output");
    };

    const handleRun = () => {
        setOutput(
            "Java compiler integration is coming soon!\n\n" +
            "Your code is ready. Online execution will be enabled in the next phase."
        );

        setActiveTab("output");
    };

    const examples = [
        {
            name: "Hello World",
            code: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`
        },
        {
            name: "Variables",
            code: `public class Main {
    public static void main(String[] args) {
        String name = "Basha";
        int age = 22;

        System.out.println("Name: " + name);
        System.out.println("Age: " + age);
    }
}`
        },
        {
            name: "Loops",
            code: `public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 5; i++) {
            System.out.println(i);
        }
    }
}`
        },
        {
            name: "Arrays",
            code: `public class Main {
    public static void main(String[] args) {
        int[] numbers = {10, 20, 30, 40, 50};

        for (int number : numbers) {
            System.out.println(number);
        }
    }
}`
        },
        {
            name: "Methods",
            code: `public class Main {

    static int add(int a, int b) {
        return a + b;
    }

    public static void main(String[] args) {
        int result = add(10, 20);
        System.out.println("Sum: " + result);
    }
}`
        }
    ];

    return (
        <div className="editor-container">

            {/* Navbar */}
            <nav className="editor-navbar">
                <h2>InterviewMate</h2>

                <button
                    onClick={() => navigate("/learning/java/beginner")}
                >
                    Back to Lessons
                </button>
            </nav>

            <main className="editor-content">

                {/* Heading */}
                <div className="editor-heading">
                    <div>
                        <span>JAVA PLAYGROUND</span>
                        <h1>Java Code Editor</h1>
                        <p>
                            Write Java programs and practise your coding skills.
                        </p>
                    </div>

                    <div className="runtime-status">
                        <span className="status-loading">
                            ● Compiler Coming Soon
                        </span>
                    </div>
                </div>

                {/* Workspace */}
                <div className="editor-workspace">

                    {/* Code Editor */}
                    <div className="editor-panel">

                        <div className="editor-toolbar">
                            <span>📄 Main.java</span>

                            <div>
                                <button onClick={resetEditor}>
                                    Reset
                                </button>

                                <button
                                    className="run-button"
                                    onClick={handleRun}
                                >
                                    ▶ Run Code
                                </button>
                            </div>
                        </div>

                        <textarea
                            className="python-textarea"
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            spellCheck="false"
                            placeholder="Write your Java code here..."
                        />

                    </div>

                    {/* Output Panel */}
                    <div className="output-panel">

                        <div className="editor-output-tabs">
                            <button
                                className={activeTab === "output" ? "active" : ""}
                                onClick={() => setActiveTab("output")}
                            >
                                Output
                            </button>

                            <button
                                className={activeTab === "input" ? "active" : ""}
                                onClick={() => setActiveTab("input")}
                            >
                                Input
                            </button>
                        </div>

                        {activeTab === "output" ? (
                            <>
                                <h3>Program Output</h3>
                                <pre>{output}</pre>
                            </>
                        ) : (
                            <>
                                <h3>Custom Input (stdin)</h3>

                                <textarea
                                    className="java-input"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    placeholder="Enter program input here..."
                                />
                            </>
                        )}

                    </div>

                </div>

                {/* Examples */}
                <div className="editor-tips">

                    <h3>💡 Java Practice Examples</h3>

                    <div className="java-example-buttons">
                        {examples.map((example, index) => (
                            <button
                                key={index}
                                onClick={() => loadExample(example.code)}
                            >
                                {example.name}
                            </button>
                        ))}
                    </div>

                </div>

            </main>
        </div>
    );
}

export default JavaCodeEditor;