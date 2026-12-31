
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function JavaScriptIntermediateCodeEditor() {
    const navigate = useNavigate();

    // Default HTML
    const defaultHTML = `<!DOCTYPE html>
<html>
<head>
    <title>JavaScript Intermediate Practice</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body>

    <div class="container">
        <h1>JavaScript Intermediate Playground 🚀</h1>

        <p>Practice modern JavaScript concepts.</p>

        <div class="input-section">
            <input
                type="text"
                id="username"
                placeholder="Enter your name"
            />

            <button id="greetButton">Greet Me</button>
        </div>

        <h2 id="output">Your greeting will appear here.</h2>

        <hr>

        <h2>Array Methods Practice</h2>

        <p>Original Numbers: 10, 20, 30, 40, 50</p>

        <button id="filterButton">Show Numbers Above 20</button>

        <p id="filterResult"></p>

        <button id="sumButton">Calculate Total</button>

        <p id="sumResult"></p>

        <hr>

        <h2>Object Destructuring</h2>

        <button id="studentButton">Show Student Details</button>

        <p id="studentResult"></p>
    </div>

</body>
</html>`;

    // Default CSS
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
    max-width: 750px;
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
    font-size: 16px;
    line-height: 1.6;
}

input {
    width: 65%;
    padding: 12px;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    font-size: 15px;
}

button {
    background: #2563eb;
    color: white;
    border: none;
    padding: 12px 20px;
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
    margin: 25px 0;
}

#output,
#filterResult,
#sumResult,
#studentResult {
    color: #15803d;
    font-weight: bold;
    overflow-wrap: anywhere;
}

.input-section {
    margin: 20px 0;
}

@media (max-width: 600px) {
    .container {
        padding: 20px;
    }

    input {
        width: 100%;
    }
}`;

    // Default JavaScript
    const defaultJS = `// JavaScript Intermediate Practice

// 1. Array
const numbers = [10, 20, 30, 40, 50];

// 2. Arrow Function
const greetUser = (name) => {
    return "Hello, " + name + "! Welcome to JavaScript Intermediate.";
};

// DOM Event
document.getElementById("greetButton").addEventListener("click", () => {
    const username = document.getElementById("username").value;

    if (username.trim() !== "") {
        document.getElementById("output").textContent =
            greetUser(username);
    } else {
        document.getElementById("output").textContent =
            "Please enter your name!";
    }
});

// 3. filter() Method
document.getElementById("filterButton").addEventListener("click", () => {
    const filteredNumbers = numbers.filter((number) => number > 20);

    document.getElementById("filterResult").textContent =
        "Filtered Numbers: " + filteredNumbers.join(", ");
});

// 4. reduce() Method
document.getElementById("sumButton").addEventListener("click", () => {
    const total = numbers.reduce((sum, number) => sum + number, 0);

    document.getElementById("sumResult").textContent =
        "Total Sum: " + total;
});

// 5. Object
const student = {
    name: "Basha",
    course: "Python Full Stack",
    score: 85
};

// 6. Object Destructuring
document.getElementById("studentButton").addEventListener("click", () => {
    const { name, course, score } = student;

    document.getElementById("studentResult").textContent =
        "Name: " + name +
        " | Course: " + course +
        " | Score: " + score;
});

// 7. map() Method
const doubledNumbers = numbers.map((number) => number * 2);

console.log("Original Numbers:", numbers);
console.log("Doubled Numbers:", doubledNumbers);

// 8. Spread Operator
const newNumbers = [...numbers, 60, 70];

console.log("Updated Array:", newNumbers);`;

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
                (match) => `${match}<head>${styleTag}</head>`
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
                        navigate("/learning/javascript/intermediate")
                    }
                >
                    Back to Intermediate Course
                </button>
            </nav>

            <div className="course-content">

                <div className="level-card">

                    <h1>JavaScript Intermediate Code Editor 💻</h1>

                    <p>
                        Practice arrays, objects, arrow functions,
                        array methods, destructuring and DOM events
                        with live output.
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
                        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                        gap: "20px"
                    }}>

                        <div>
                            <h2>HTML Editor</h2>

                            <textarea
                                value={htmlCode}
                                onChange={(e) => setHtmlCode(e.target.value)}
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
                                onChange={(e) => setCssCode(e.target.value)}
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
                                onChange={(e) => setJsCode(e.target.value)}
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
                            title="JavaScript Intermediate Preview"
                            srcDoc={previewCode}
                            sandbox="allow-scripts"
                            style={{
                                width: "100%",
                                height: "500px",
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

export default JavaScriptIntermediateCodeEditor;
