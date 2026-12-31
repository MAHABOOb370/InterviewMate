import { useState } from "react";
import { useNavigate } from "react-router-dom";

const starterHTML = `<!DOCTYPE html>
<html>
<head>
    <title>Advanced HTML CSS Practice</title>
</head>
<body>

    <div class="container">

        <nav class="navbar">
            <h2>TechLearn</h2>

            <div class="nav-links">
                <a href="#">Home</a>
                <a href="#">Courses</a>
                <a href="#">Projects</a>
                <a href="#">Contact</a>
            </div>
        </nav>

        <section class="hero">
            <h1>Master Advanced CSS!</h1>
            <p>Build modern and responsive websites using advanced CSS.</p>
            <button>Explore Courses</button>
        </section>

        <section class="cards">

            <div class="card">
                <h2>CSS Grid</h2>
                <p>Create powerful responsive layouts using CSS Grid.</p>
            </div>

            <div class="card">
                <h2>Flexbox</h2>
                <p>Build flexible layouts with perfect alignment.</p>
            </div>

            <div class="card">
                <h2>Animations</h2>
                <p>Create smooth transitions and attractive animations.</p>
            </div>

        </section>

    </div>

</body>
</html>`;

const starterCSS = `:root {
    --primary-color: #2563eb;
    --secondary-color: #7c3aed;
    --dark-color: #172554;
    --card-background: #ffffff;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #f1f5f9;
    color: #1e293b;
}

.container {
    max-width: 1100px;
    margin: auto;
    padding: 25px;
}

/* Flexbox Navigation */

.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px;
    background: var(--dark-color);
    color: white;
    border-radius: 10px;
}

.nav-links {
    display: flex;
    gap: 20px;
}

.nav-links a {
    color: white;
    text-decoration: none;
    transition: color 0.3s ease;
}

.nav-links a:hover {
    color: #93c5fd;
}

/* Hero Section */

.hero {
    text-align: center;
    padding: 65px 20px;
    background: linear-gradient(
        135deg,
        var(--primary-color),
        var(--secondary-color)
    );
    color: white;
    margin: 25px 0;
    border-radius: 15px;
}

.hero h1 {
    font-size: 36px;
    margin-bottom: 15px;
}

.hero p {
    margin-bottom: 20px;
}

button {
    background: white;
    color: var(--primary-color);
    border: none;
    padding: 12px 25px;
    border-radius: 6px;
    cursor: pointer;
    font-weight: bold;
    transition: transform 0.3s ease;
}

button:hover {
    transform: translateY(-3px);
}

/* Responsive CSS Grid */

.cards {
    display: grid;
    grid-template-columns: repeat(
        auto-fit,
        minmax(220px, 1fr)
    );
    gap: 20px;
}

.card {
    background: var(--card-background);
    padding: 30px;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    transition: transform 0.3s ease;
}

.card:hover {
    transform: translateY(-8px);
}

.card h2 {
    color: var(--primary-color);
    margin-bottom: 12px;
}

/* Responsive Design */

@media (max-width: 600px) {

    .navbar {
        flex-direction: column;
        gap: 15px;
    }

    .nav-links {
        flex-wrap: wrap;
        justify-content: center;
    }

    .hero h1 {
        font-size: 26px;
    }
}

/* Reduced Motion Accessibility */

@media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
        transition-duration: 0.01ms !important;
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
    }
}`;

function HTMLCSSAdvancedCodeEditor() {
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
                        navigate("/learning/html-css/advanced")
                    }
                >
                    Back to Lessons
                </button>
            </nav>

            <div className="beginner-header">
                <h1>HTML & CSS Advanced Code Editor 🚀</h1>
                <p>
                    Practice CSS Variables, Grid, Flexbox, Animations
                    and Responsive Design.
                </p>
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

                    <button
                        className="complete-btn"
                        onClick={runCode}
                    >
                        ▶ Run Code
                    </button>

                    <button
                        className="next-btn"
                        onClick={resetCode}
                    >
                        Reset Code
                    </button>

                </div>

                <div className="lesson-section">
                    <h2>Live Preview</h2>

                    {previewCode ? (

                        <iframe
                            title="HTML CSS Advanced Preview"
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

                        <p>
                            Click Run Code to see your webpage here.
                        </p>

                    )}

                </div>

            </div>

        </div>
    );
}

export default HTMLCSSAdvancedCodeEditor;