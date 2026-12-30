
import { useNavigate } from "react-router-dom";

function JavaScriptCourse() {
    const navigate = useNavigate();

    const levels = [
        {
            name: "Beginner",
            icon: "🌱",
            description: "Learn JavaScript fundamentals from scratch.",
            topics: "Variables, Data Types, Operators, Loops, Functions",
            path: "/learning/javascript/beginner"
        },
        {
            name: "Intermediate",
            icon: "🚀",
            description: "Improve your JavaScript programming skills.",
            topics: "Array Methods, Objects, DOM, Promises, Async/Await",
            path: "/learning/javascript/intermediate"
        },
        {
            name: "Advanced",
            icon: "🏆",
            description: "Master advanced JavaScript concepts.",
            topics: "Closures, Prototypes, Event Loop, Advanced ES6",
            path: "/learning/javascript/advanced"
        }
    ];

    return (
        <div className="learning-container">
            <nav className="learning-navbar">
                <h2>⚡ JavaScript Learning</h2>

                <button onClick={() => navigate("/learning")}>
                    Back to Learning Center
                </button>
            </nav>

            <main className="learning-content">
                <h1>JavaScript Course</h1>

                <p>
                    Select your learning level and start improving
                    your JavaScript skills.
                </p>

                <div className="subject-grid">
                    {levels.map((level) => (
                        <div className="subject-card" key={level.name}>
                            <h2>{level.icon}</h2>

                            <h3>{level.name}</h3>

                            <p>{level.description}</p>

                            <small>{level.topics}</small>

                            <button onClick={() => navigate(level.path)}>
                                Start {level.name}
                            </button>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}

export default JavaScriptCourse;
