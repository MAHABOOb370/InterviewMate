
import { useNavigate } from "react-router-dom";

function ReactCourse() {
    const navigate = useNavigate();

    const levels = [
        {
            name: "Beginner",
            icon: "🌱",
            description: "Learn React fundamentals and build your first React components.",
            topics: "Introduction, JSX, Components, Props, State",
            path: "/learning/react/beginner"
        },
        {
            name: "Intermediate",
            icon: "🚀",
            description: "Learn React Hooks, API integration and routing.",
            topics: "useEffect, useRef, React Router, Axios, APIs",
            path: "/learning/react/intermediate"
        },
        {
            name: "Advanced",
            icon: "🏆",
            description: "Understand advanced React concepts and application development.",
            topics: "Context API, Custom Hooks, Optimization, Architecture",
            path: "/learning/react/advanced"
        }
    ];

    return (
        <div className="learning-container">

            <nav className="learning-navbar">
                <h2>⚛️ InterviewMate</h2>

                <button onClick={() => navigate("/learning")}>
                    Back to Learning
                </button>
            </nav>

            <main className="learning-content">

                <h1>React.js Course</h1>

                <p>
                    Master React.js step by step with structured lessons
                    and practical learning.
                </p>

                <div className="subject-grid">

                    {levels.map((level) => (
                        <div className="subject-card" key={level.name}>

                            <h2>{level.icon}</h2>

                            <h3>{level.name}</h3>

                            <p>{level.description}</p>

                            <small>{level.topics}</small>

                            <button
                                onClick={() => navigate(level.path)}
                            >
                                Start Learning
                            </button>

                        </div>
                    ))}

                </div>

            </main>

        </div>
    );
}

export default ReactCourse;
