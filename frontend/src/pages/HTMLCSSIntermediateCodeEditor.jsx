
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const starterHTML = `<!DOCTYPE html>
<html>
<head>
    <title>Intermediate HTML CSS Practice</title>
</head>
<body>
    <div class="container">
        <h1>Welcome to CSS Flexbox!</h1>
        <div class="cards">
            <div class="card">HTML</div>
            <div class="card">CSS</div>
            <div class="card">JavaScript</div>
        </div>
    </div>
</body>
</html>`;

const starterCSS = `body {
    font-family: Arial, sans-serif;
    background: #f0f4ff;
    margin: 0;
    padding: 30px;
}

.container {
    text-align: center;
}

h1 {
    color: #2563eb;
}

.cards {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 20px;
    flex-wrap: wrap;
}

.card {
    background: white;
    padding: 30px;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    font-weight: bold;
}`;

function HTMLCSSIntermediateCodeEditor() {
    const navigate = useNavigate();

    const [htmlCode, setHtmlCode] = useState(starterHTML);
    const [cssCode, setCssCode] = useState(starterCSS);
    const [previewCode, setPreviewCode] = useState("");

    const runCode = () => {
        const updatedHTML = htmlCode.replace(
            /<head([^>]*)>/i,
            `<head$1><style>${cssCode.replace(/<\/style/gi, "<\\/style")}</style>`
        );

        setPreviewCode(updatedHTML);
    };

    const resetCode = () => {
        setHtmlCode(starterHTML);
        setCssCode(starterCSS);
        setPreviewCode("");
    };

    return (
        <div className="beginner-container">
            <nav className="beginner-navbar">
                <h2>InterviewMate</h2>
                <button
                    onClick={() =>
                        navigate("/learning/html-css/intermediate")
                    }
                >
                    Back to Lessons
                </button>
            </nav>

            <div className="beginner-header">
                <h1>HTML & CSS Intermediate Code Editor 💻</h1>
                <p>Practice Flexbox, Grid, Positioning and Responsive Design.</p>
            </div>

            <div className="beginner-lesson">
                <div className="lesson-section">
                    <h2>HTML Editor</h2>
                    <textarea
                        value={htmlCode}
                        onChange={(e) => setHtmlCode(e.target.value)}
                        spellCheck="false"
                        rows={16}
                        style={{
                            width: "100%",
                            padding: "15px",
                            fontFamily: "monospace",
                            fontSize: "14px",
                            background: "#111827",
                            color: "#e5e7eb",
                            borderRadius: "10px",
                            boxSizing: "border-box"
                        }}
                    />
                </div>

                <div className="lesson-section">
                    <h2>CSS Editor</h2>
                    <textarea
                        value={cssCode}
                        onChange={(e) => setCssCode(e.target.value)}
                        spellCheck="false"
                        rows={16}
                        style={{
                            width: "100%",
                            padding: "15px",
                            fontFamily: "monospace",
                            fontSize: "14px",
                            background: "#111827",
                            color: "#93c5fd",
                            borderRadius: "10px",
                            boxSizing: "border-box"
                        }}
                    />
                </div>

                <div className="lesson-actions">
                    <button className="complete-btn" onClick={runCode}>
                        ▶ Run Code
                    </button>

                    <button className="next-btn" onClick={resetCode}>
                        Reset Code
                    </button>
                </div>

                <div className="lesson-section">
                    <h2>Live Preview</h2>

                    {previewCode ? (
                        <iframe
                            title="HTML CSS Preview"
                            srcDoc={previewCode}
                            sandbox=""
                            style={{
                                width: "100%",
                                height: "400px",
                                background: "white",
                                border: "1px solid #ddd",
                                borderRadius: "10px"
                            }}
                        />
                    ) : (
                        <p>Click Run Code to see your webpage here.</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default HTMLCSSIntermediateCodeEditor;
