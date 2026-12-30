
import { useNavigate } from "react-router-dom";

function HTMLCSSLearningPath() {
    const navigate = useNavigate();

    const levels = [
        {
            title: "Beginner",
            description: "Learn HTML and CSS fundamentals from scratch.",
            topics: "HTML Basics, CSS Basics, Selectors, Colors, Forms",
            status: "Available",
            path: "/learning/html-css/beginner",
        },
        {
            title: "Intermediate",
            description: "Build responsive webpages using modern CSS.",
            topics: "Flexbox, Grid, Positioning, Responsive Design",
            status: "Available",
            path: "/learning/html-css/intermediate",
        },
        {
            title: "Advanced",
            description: "Master advanced layouts and professional designs.",
            topics: "Advanced CSS, Animations, Transitions, Projects",
            status: "Available",
            path: "/learning/html-css/advanced",
        },
    ];

    return (
        <div className="course-container">
            <nav className="course-navbar">
                <h2>HTML & CSS Learning Path 🎨</h2>

                <button onClick={() => navigate("/learning")}>
                    Back to Learning Center
                </button>
            </nav>

            <div className="course-content">
                <h1>Choose Your Learning Level</h1>

                <p>
                    Learn HTML and CSS step by step.
                    Select a level to start learning.
                </p>

                <div className="level-grid">
                    {levels.map((level, index) => (
                        <div className="level-card" key={index}>
                            <h2>{level.title}</h2>

                            <p>{level.description}</p>

                            <p>
                                <strong>Topics:</strong> {level.topics}
                            </p>

                            <h4>{level.status}</h4>

                            <button
                                disabled={!level.path}
                                onClick={() => navigate(level.path)}
                            >
                                {level.path ? "Start Learning" : "Coming Soon"}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default HTMLCSSLearningPath;
