
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function JavaScriptBeginnerCodeEditor() {
    const navigate = useNavigate();

    const defaultHTML = `<!DOCTYPE html>
<html>
<head>
    <title>JavaScript Beginner Practice</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body>

    <div class="container">
        <h1>JavaScript Playground 🚀</h1>

        <p>Welcome to JavaScript Beginner Practice!</p>

        <input
            type="text"
            id="username"
            placeholder="Enter your name"
        >

        <button onclick="greetUser()">Click Me</button>

        <h2 id="output">Your result will appear here.</h2>

        <button onclick="calculateSum()">Calculate 10 + 20</button>

        <p id="sumResult"></p>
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
    max-width: 650px;
    margin: auto;
    background: white;
    padding: 40px;
    border-radius: 15px;
    text-align: center;
    box-shadow: 0 5px 20px rgba(0,0,0,0.1);
}

h1 {
    color: #2563eb;
    margin-bottom: 20px;
}

p {
    margin-bottom: 20px;
    font-size: 17px;
}

input {
    width: 100%;
    padding: 12px;
    margin: 15px 0;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    font-size: 16px;
}

button {
    background: #2563eb;
    color: white;
    border: none;
    padding: 12px 25px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 15px;
    margin: 10px 5px;
}

button:hover {
    background: #1d4ed8;
}

h2 {
    margin: 20px 0;
    color: #172554;
}

#sumResult {
    color: #16a34a;
    font-weight: bold;
}`;

    const defaultJS = `// JavaScript Beginner Practice

// Variables
let name = "Basha";
const age = 22;

// Function to greet the user
function greetUser() {
    const username = document.getElementById("username").value;

    if (username.trim() !== "") {
        document.getElementById("output").textContent =
            "Hello, " + username + "! Welcome to JavaScript.";
    } else {
        document.getElementById("output").textContent =
            "Please enter your name!";
    }
}

// Function to calculate sum
function calculateSum() {
    let a = 10;
    let b = 20;

    let result = a + b;

    document.getElementById("sumResult").textContent =
        "The sum is: " + result;
}

console.log("Welcome to JavaScript!");
console.log("Name:", name);
console.log("Age:", age);`;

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

    const [htmlCode, setHtmlCode] = useState(defaultHTML);
    const [cssCode, setCssCode] = useState(defaultCSS);
    const [jsCode, setJsCode] = useState(defaultJS);

    const [previewCode, setPreviewCode] = useState(
        createPreview(defaultHTML, defaultCSS, defaultJS)
    );

    const runCode = () => {
        setPreviewCode(
            createPreview(htmlCode, cssCode, jsCode)
        );
    };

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
                        navigate("/learning/javascript/beginner")
                    }
                >
                    Back to Lessons
                </button>
            </nav>

            <div className="course-content">

                <div className="level-card">

                    <h1>JavaScript Beginner Code Editor 💻</h1>

                    <p>
                        Practice JavaScript variables, functions,
                        conditions, loops and DOM manipulation with live output.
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

                    </div>

                    <div style={{ marginTop: "30px" }}>

                        <h2>Live Preview</h2>

                        <iframe
                            title="JavaScript Beginner Preview"
                            srcDoc={previewCode}
                            sandbox="allow-scripts"
                            style={{
                                width: "100%",
                                height: "450px",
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

export default JavaScriptBeginnerCodeEditor;
