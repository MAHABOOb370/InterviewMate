
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function JavaScriptAdvancedCodeEditor() {
    const navigate = useNavigate();

    const defaultHTML = `<!DOCTYPE html>
<html>
<head>
    <title>JavaScript Advanced Practice</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body>

    <div class="container">
        <h1>JavaScript Advanced Playground 🚀</h1>

        <p>Explore advanced JavaScript concepts with practical examples.</p>

        <section>
            <h2>1. Closures</h2>
            <p id="counter">Counter: 0</p>
            <button id="counterButton">Increase Counter</button>
        </section>

        <hr>

        <section>
            <h2>2. Higher-Order Functions</h2>
            <p>Numbers: 1, 2, 3, 4, 5</p>
            <button id="mapButton">Multiply Numbers by 2</button>
            <p id="mapResult"></p>
        </section>

        <hr>

        <section>
            <h2>3. Classes and Inheritance</h2>
            <button id="studentButton">Show Student Details</button>
            <p id="studentResult"></p>
        </section>

        <hr>

        <section>
            <h2>4. Promises and Async/Await</h2>
            <button id="asyncButton">Load Data</button>
            <p id="asyncResult">Waiting for action...</p>
        </section>

        <hr>

        <section>
            <h2>5. Error Handling</h2>
            <button id="errorButton">Test Error Handling</button>
            <p id="errorResult"></p>
        </section>
    </div>

</body>
</html>`;

    const defaultCSS = `* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #f1f5f9;
    color: #1e293b;
    padding: 40px 20px;
}

.container {
    max-width: 800px;
    margin: auto;
    background: white;
    padding: 35px;
    border-radius: 15px;
    text-align: center;
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
}

h1 {
    color: #2563eb;
    margin-bottom: 15px;
}

h2 {
    color: #172554;
    margin: 20px 0;
}

p {
    margin: 15px 0;
    line-height: 1.6;
    overflow-wrap: anywhere;
}

section {
    padding: 10px;
}

button {
    background: #2563eb;
    color: white;
    border: none;
    padding: 12px 22px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 15px;
    margin: 10px 5px;
}

button:hover {
    background: #1d4ed8;
}

hr {
    border: 1px solid #e2e8f0;
    margin: 20px 0;
}

#counter,
#mapResult,
#studentResult,
#asyncResult,
#errorResult {
    color: #15803d;
    font-weight: bold;
}

@media (max-width: 600px) {
    .container {
        padding: 20px;
    }
}`;

    const defaultJS = `// JavaScript Advanced Practice

// 1. Closures
function createCounter() {
    let count = 0;

    return function () {
        count++;
        return count;
    };
}

const counter = createCounter();

document.getElementById("counterButton")
    .addEventListener("click", () => {
        document.getElementById("counter").textContent =
            "Counter: " + counter();
    });

// 2. Higher-Order Functions
const numbers = [1, 2, 3, 4, 5];

document.getElementById("mapButton")
    .addEventListener("click", () => {
        const doubledNumbers = numbers.map(
            number => number * 2
        );

        document.getElementById("mapResult").textContent =
            "Doubled Numbers: " + doubledNumbers.join(", ");
    });

// 3. Classes and Inheritance
class Person {
    constructor(name) {
        this.name = name;
    }

    introduce() {
        return "My name is " + this.name;
    }
}

class Student extends Person {
    constructor(name, course) {
        super(name);
        this.course = course;
    }

    getDetails() {
        return this.introduce() +
            ". I am learning " + this.course + ".";
    }
}

document.getElementById("studentButton")
    .addEventListener("click", () => {
        const student = new Student(
            "Basha",
            "JavaScript Advanced"
        );

        document.getElementById("studentResult").textContent =
            student.getDetails();
    });

// 4. Promises and Async/Await
function getData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Data loaded successfully!");
        }, 1500);
    });
}

async function loadData() {
    const resultElement =
        document.getElementById("asyncResult");

    resultElement.textContent = "Loading...";

    try {
        const result = await getData();
        resultElement.textContent = result;
    } catch (error) {
        resultElement.textContent = error.message;
    }
}

document.getElementById("asyncButton")
    .addEventListener("click", loadData);

// 5. Error Handling
document.getElementById("errorButton")
    .addEventListener("click", () => {
        try {
            const result = 10 / 0;

            if (!Number.isFinite(result)) {
                throw new Error("Invalid calculation!");
            }

            document.getElementById("errorResult").textContent =
                result;
        } catch (error) {
            document.getElementById("errorResult").textContent =
                "Error handled: " + error.message;
        }
    });

// Console Practice
console.log("JavaScript Advanced Practice");
console.log("Original Numbers:", numbers);
console.log("Doubled Numbers:", numbers.map(n => n * 2));`;

    // Create Live Preview
    const createPreview = (html, css, js) => {
        const safeCSS = css.replace(/<\/style/gi, "<\\/style");
        const safeJS = js.replace(/<\/script/gi, "<\\/script");

        const styleTag = `<style>${safeCSS}</style>`;
        const scriptTag = `<script>${safeJS}<\/script>`;

        let preview = html;

        if (/<head[^>]*>/i.test(preview)) {
            preview = preview.replace(
                /<\/head>/i,
                `${styleTag}</head>`
            );
        } else if (/<html[^>]*>/i.test(preview)) {
            preview = preview.replace(
                /<html[^>]*>/i,
                match => `${match}<head>${styleTag}</head>`
            );
        } else {
            preview = `<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1.0">
${styleTag}
</head>
<body>
${preview}
</body>
</html>`;
        }

        if (/<\/body>/i.test(preview)) {
            preview = preview.replace(
                /<\/body>/i,
                `${scriptTag}</body>`
            );
        } else {
            preview += scriptTag;
        }

        return preview;
    };

    // React States
    const [htmlCode, setHtmlCode] = useState(defaultHTML);
    const [cssCode, setCssCode] = useState(defaultCSS);
    const [jsCode, setJsCode] = useState(defaultJS);

    const [previewCode, setPreviewCode] = useState(
        createPreview(defaultHTML, defaultCSS, defaultJS)
    );

    // Run Code
    const runCode = () => {
        setPreviewCode(
            createPreview(htmlCode, cssCode, jsCode)
        );
    };

    // Reset Code
    const resetCode = () => {
        setHtmlCode(defaultHTML);
        setCssCode(defaultCSS);
        setJsCode(defaultJS);

        setPreviewCode(
            createPreview(defaultHTML, defaultCSS, defaultJS)
        );
    };

    return (
        <div className="course-container">

            <nav className="course-navbar">
                <h2>InterviewMate</h2>

                <button
                    onClick={() =>
                        navigate("/learning/javascript/advanced")
                    }
                >
                    Back to Advanced Course
                </button>
            </nav>

            <div className="course-content">

                <div className="level-card">

                    <h1>JavaScript Advanced Code Editor 💻</h1>

                    <p>
                        Practice closures, higher-order functions,
                        promises, async/await, classes, inheritance
                        and error handling.
                    </p>

                    <div style={{
                        display: "flex",
                        gap: "15px",
                        flexWrap: "wrap",
                        marginBottom: "20px"
                    }}>
                        <button onClick={runCode}>
                            ▶ Run Code
                        </button>

                        <button onClick={resetCode}>
                            ↻ Reset Code
                        </button>
                    </div>

                    <div style={{
                        display: "grid",
                        gridTemplateColumns:
                            "repeat(auto-fit, minmax(280px, 1fr))",
                        gap: "20px"
                    }}>

                        <div>
                            <h2>HTML Editor</h2>

                            <textarea
                                value={htmlCode}
                                onChange={e => setHtmlCode(e.target.value)}
                                spellCheck="false"
                                style={{
                                    width: "100%",
                                    minHeight: "300px",
                                    padding: "15px",
                                    background: "#172033",
                                    color: "#ffffff",
                                    border: "1px solid #475569",
                                    borderRadius: "8px",
                                    fontFamily: "monospace",
                                    fontSize: "14px",
                                    resize: "vertical",
                                    boxSizing: "border-box"
                                }}
                            />
                        </div>

                        <div>
                            <h2>CSS Editor</h2>

                            <textarea
                                value={cssCode}
                                onChange={e => setCssCode(e.target.value)}
                                spellCheck="false"
                                style={{
                                    width: "100%",
                                    minHeight: "300px",
                                    padding: "15px",
                                    background: "#172033",
                                    color: "#ffffff",
                                    border: "1px solid #475569",
                                    borderRadius: "8px",
                                    fontFamily: "monospace",
                                    fontSize: "14px",
                                    resize: "vertical",
                                    boxSizing: "border-box"
                                }}
                            />
                        </div>

                        <div style={{ gridColumn: "1 / -1" }}>
                            <h2>JavaScript Editor</h2>

                            <textarea
                                value={jsCode}
                                onChange={e => setJsCode(e.target.value)}
                                spellCheck="false"
                                style={{
                                    width: "100%",
                                    minHeight: "350px",
                                    padding: "15px",
                                    background: "#172033",
                                    color: "#ffffff",
                                    border: "1px solid #475569",
                                    borderRadius: "8px",
                                    fontFamily: "monospace",
                                    fontSize: "14px",
                                    resize: "vertical",
                                    boxSizing: "border-box"
                                }}
                            />
                        </div>

                    </div>

                    <div style={{ marginTop: "30px" }}>

                        <h2>Live Preview</h2>

                        <iframe
                            title="JavaScript Advanced Preview"
                            srcDoc={previewCode}
                            sandbox="allow-scripts"
                            style={{
                                width: "100%",
                                height: "550px",
                                background: "#ffffff",
                                border: "2px solid #cbd5e1",
                                borderRadius: "8px"
                            }}
                        />

                    </div>

                </div>

            </div>

        </div>
    );
}

export default JavaScriptAdvancedCodeEditor;
