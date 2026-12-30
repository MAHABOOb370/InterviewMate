
import { useNavigate } from "react-router-dom";

function LearningCenter() {
    const navigate = useNavigate();

    const subjects = [
        {
            name: "Python",
            icon: "🐍",
            description: "Learn Python programming from basics to advanced.",
            topics: "Variables, Loops, Functions, OOP",
            path: "/learning/python"
        },
        {
            name: "Java",
            icon: "☕",
            description: "Master Java programming and object-oriented concepts.",
            topics: "Syntax, OOP, Collections, Exceptions",
            path: "/learning/java"
        },
        {
            name: "SQL",
            icon: "🗄️",
            description: "Learn databases and SQL queries.",
            topics: "Database, SELECT, JOIN, Subqueries",
            path: "/learning/sql"
        },
        {
            name: "HTML & CSS",
            icon: "🎨",
            description: "Build beautiful and responsive webpages.",
            topics: "HTML, CSS, Flexbox, Grid",
            path: "/learning/html-css"
        },
        {
            name: "JavaScript",
            icon: "⚡",
            description: "Learn programming for interactive websites.",
            topics: "Functions, DOM, Promises, Async/Await",
            path: "/learning/javascript"
        },
        {
            name: "React.js",
            icon: "⚛️",
            description: "Build modern user interfaces using React.",
            topics: "Components, Props, Hooks, Routing",
            path: "/learning/react"
        },
        {
            name: "Django",
            icon: "🌐",
            description: "Build powerful web applications using Django.",
            topics: "Models, Views, Templates, REST API",
            path: "/learning/django"
        },
        {
            name: "Software Testing",
            icon: "🧪",
            description: "Learn software testing and quality assurance.",
            topics: "SDLC, STLC, Test Cases, Bug Reports",
            path: "/learning/software-testing"
        }
    ];

    return (
        <div className="learning-container">
            <nav className="learning-navbar">
                <h2>📚 InterviewMate</h2>

                <button onClick={() => navigate("/dashboard")}>
                    Back to Dashboard
                </button>
            </nav>

            <main className="learning-content">
                <h1>Learning Center</h1>

                <p>
                    Choose a subject and start your learning journey.
                </p>

                <div className="subject-grid">
                    {subjects.map((subject) => (
                        <div className="subject-card" key={subject.name}>
                            <h2>{subject.icon}</h2>

                            <h3>{subject.name}</h3>

                            <p>{subject.description}</p>

                            <small>{subject.topics}</small>

                            <button
                                onClick={() => {
                                    if (subject.path) {
                                        navigate(subject.path);
                                    } else {
                                        alert(
                                            `${subject.name} course is coming soon!`
                                        );
                                    }
                                }}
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

export default LearningCenter;
