import { useNavigate } from "react-router-dom";

function SQLCourse() {
    const navigate = useNavigate();

    const levels = [
        {
            title: "SQL Beginner",
            level: "Beginner",
            description: "Learn database fundamentals and basic SQL queries.",
            topics: "Databases, Tables, SELECT, INSERT, UPDATE, DELETE",
            path: "/learning/sql/beginner"
        },
        {
            title: "SQL Intermediate",
            level: "Intermediate",
            description: "Learn joins, subqueries, constraints and advanced queries.",
            topics: "JOIN, Subqueries, Constraints, Views, Indexes",
            path: "/learning/sql/intermediate"
        },
        {
            title: "SQL Advanced",
            level: "Advanced",
            description: "Master advanced SQL concepts and database optimization.",
            topics: "Stored Procedures, Functions, Triggers, Transactions",
            path: "/learning/sql/advanced"
        }
    ];

    return (
        <div className="learning-container">

            <nav className="learning-navbar">
                <h2>🗄️ InterviewMate</h2>

                <button onClick={() => navigate("/learning")}>
                    Back to Learning Center
                </button>
            </nav>

            <main className="learning-content">

                <h1>SQL Learning Path 🗄️</h1>

                <p>
                    Master SQL from beginner to advanced level
                    with practical examples and exercises.
                </p>

                <div className="subject-grid">

                    {levels.map((level) => (
                        <div className="subject-card" key={level.level}>

                            <h2>🗄️</h2>

                            <h3>{level.title}</h3>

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

export default SQLCourse;