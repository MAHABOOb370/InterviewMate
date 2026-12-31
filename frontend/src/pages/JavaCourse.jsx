
import { useNavigate } from "react-router-dom";

function JavaCourse() {
    const navigate = useNavigate();

    const levels = [
        {
            name: "Beginner",
            description: "Learn Java fundamentals step by step.",
            topics: [
                "Introduction to Java",
                "Java Variables and Data Types",
                "Operators and Expressions",
                "Input and Output",
                "Conditional Statements",
                "Loops",
                "Arrays and Strings",
                "Methods",
                "Object-Oriented Programming Basics"
            ],
            path: "/learning/java/beginner"
        },
        {
            name: "Intermediate",
            description: "Strengthen your Java programming skills.",
            topics: [
                "Strings and String Methods",
                "Arrays and ArrayList",
                "Methods and Method Overloading",
                "Constructors and this Keyword",
                "Inheritance and super Keyword",
                "Polymorphism",
                "Encapsulation and Abstraction",
                "Interfaces and Packages",
                "Exception Handling and File Handling"
            ],
            path: "/learning/java/intermediate"
        },
        {
            name: "Advanced",
            description: "Master advanced Java concepts and techniques.",
            topics: [
                "Advanced Collections",
                "Generics",
                "Lambda Expressions",
                "Stream API",
                "Multithreading",
                "Concurrency",
                "JDBC",
                "Design Patterns",
                "Java Best Practices"
            ],
            path: "/learning/java/advanced"
        }
    ];

    return (
        <div className="course-container">

            <nav className="course-navbar">
                <h2>☕ Java Course</h2>

                <button onClick={() => navigate("/learning")}>
                    Back to Learning Center
                </button>
            </nav>

            <main className="course-content">

                <h1>Learn Java Programming</h1>

                <p>
                    Start from the basics and become confident in Java.
                </p>

                <div className="level-grid">

                    {levels.map((level) => (
                        <div className="level-card" key={level.name}>

                            <h2>{level.name}</h2>

                            <p>{level.description}</p>

                            <h4>Topics Covered</h4>

                            <ul>
                                {level.topics.map((topic) => (
                                    <li key={topic}>{topic}</li>
                                ))}
                            </ul>

                            <button
                                onClick={() =>
                                    level.path
                                        ? navigate(level.path)
                                        : alert("Java Advanced course is coming soon!")
                                }
                            >
                                {level.path
                                    ? `Explore ${level.name}`
                                    : "Coming Soon"}
                            </button>

                        </div>
                    ))}

                </div>

            </main>

        </div>
    );
}

export default JavaCourse;
