
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function HTMLCSSIntermediateCodeEditor() {
    const navigate = useNavigate();

    const defaultHTML = `<!DOCTYPE html>
<html>
<head>
    <title>Intermediate CSS Practice</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body>

    <header class="navbar">
        <h2>MyDashboard</h2>

        <nav>
            <a href="#">Home</a>
            <a href="#">Courses</a>
            <a href="#">Profile</a>
        </nav>
    </header>

    <section class="hero">
        <h1>Welcome to Intermediate CSS!</h1>
        <p>Learn Flexbox, Grid and Responsive Web Design.</p>
        <button>Explore Courses</button>
    </section>

    <section class="dashboard">
        <div class="card">
            <h2>HTML</h2>
            <p>Structure your webpages.</p>
        </div>

        <div class="card">
            <h2>CSS</h2>
            <p>Style beautiful webpages.</p>
        </div>

        <div class="card">
            <h2>Flexbox</h2>
            <p>Create flexible layouts.</p>
        </div>

        <div class="card">
            <h2>CSS Grid</h2>
            <p>Build modern grid layouts.</p>
        </div>
    </section>

    <footer>
        <p>© 2026 MyDashboard. All Rights Reserved.</p>
    </footer>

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
}

/* FLEXBOX NAVBAR */
.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #172554;
    color: white;
    padding: 20px 8%;
}

.navbar nav {
    display: flex;
    gap: 25px;
}

.navbar a {
    color: white;
    text-decoration: none;
}

/* HERO SECTION */
.hero {
    text-align: center;
    padding: 70px 20px;
    background: linear-gradient(135deg, #2563eb, #7c3aed);
    color: white;
}

.hero h1 {
    font-size: 36px;
    margin-bottom: 15px;
}

.hero p {
    font-size: 18px;
    margin-bottom: 25px;
}

.hero button {
    background: white;
    color: #2563eb;
    border: none;
    padding: 12px 25px;
    border-radius: 8px;
    cursor: pointer;
    font-weight: bold;
}

/* CSS GRID DASHBOARD */
.dashboard {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
    padding: 40px 8%;
}

.card {
    background: white;
    padding: 30px 20px;
    border-radius: 12px;
    text-align: center;
    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
    transition: transform 0.3s ease;
}

.card:hover {
    transform: translateY(-8px);
}

.card h2 {
    color: #2563eb;
    margin-bottom: 12px;
}

/* FOOTER */
footer {
    background: #172554;
    color: white;
    text-align: center;
    padding: 20px;
}

/* RESPONSIVE DESIGN */
@media (max-width: 900px) {
    .dashboard {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 600px) {
    .navbar {
        flex-direction: column;
        gap: 15px;
    }

    .navbar nav {
        gap: 15px;
    }

    .hero h1 {
        font-size: 26px;
    }

    .dashboard {
        grid-template-columns: 1fr;
    }
}`;

    const createPreview = (html, css) => {
        const safeCSS = css.replace(/<\/style/gi, "<\\/style");

        const styleTag = `<style>${safeCSS}</style>`;

        if (/<head[^>]*>/i.test(html)) {
            return html.replace(/<\/head>/i, `${styleTag}</head>`);
        }

        if (/<html[^>]*>/i.test(html)) {
            return html.replace(/<html[^>]*>/i, (match) =>
                `${match}<head>${styleTag}</head>`
            );
        }

        return `<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1.0">
${styleTag}
</head>
<body>
${html}
</body>
</html>`;
    };

    const [htmlCode, setHtmlCode] = useState(defaultHTML);
    const [cssCode, setCssCode] = useState(defaultCSS);
    const [previewCode, setPreviewCode] = useState(
        createPreview(defaultHTML, defaultCSS)
    );

    const runCode = () => {
        setPreviewCode(createPreview(htmlCode, cssCode));
    };

    const resetCode = () => {
        setHtmlCode(defaultHTML);
        setCssCode(defaultCSS);
        setPreviewCode(createPreview(defaultHTML, defaultCSS));
    };

    return (
        <div className="course-container">

            <nav className="course-navbar">
                <h2>InterviewMate</h2>

                <button
                    onClick={() =>
                        navigate("/learning/html-css/intermediate")
                    }
                >
                    Back to Lessons
                </button>
            </nav>

            <div className="course-content">

                <div className="level-card">

                    <h1>HTML & CSS Intermediate Code Editor 💻</h1>

                    <p>
                        Practice Flexbox, CSS Grid, Positioning and Responsive
                        Web Design with live output.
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

                        <div>
                            <h2>CSS Editor</h2>

                            <textarea
                                value={cssCode}
                                onChange={(e) => setCssCode(e.target.value)}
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
                            title="HTML CSS Intermediate Preview"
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

export default HTMLCSSIntermediateCodeEditor;
