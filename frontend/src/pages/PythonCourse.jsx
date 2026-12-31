
import { useNavigate } from "react-router-dom";

function PythonCourse() {
    const navigate = useNavigate();

    const levels = [
        {
            name: "Beginner",
            description: "Learn Python fundamentals step by step.",
            topics: [
                "Introduction to Python",
                "Variables",
                "Data Types",
                "Input and Output",
                "Operators",
                "Conditional Statements",
                "Loops",
                "Functions",
                "Lists and Tuples"
            ]
        },
        {
            name: "Intermediate",
            description: "Strengthen your Python programming skills.",
            topics: [
                "Strings and String Methods",
                "Dictionaries and Sets",
                "List Comprehensions",
                "Advanced Functions and Lambda",
                "Modules and Packages",
                "Exception Handling",
                "File Handling",
                "Object-Oriented Programming",
                "Iterators and Generators"
            ]
        },
        {
            name: "Advanced",
            description: "Master advanced Python concepts and techniques.",
            topics: [
                "Advanced Data Structures",
                "Decorators",
                "Generators and Iterators - Advanced",
                "Context Managers",
                "Advanced OOP Concepts",
                "Regular Expressions",
                "Multithreading and Multiprocessing",
                "Working with APIs and JSON",
                "Python Best Practices and Optimization"
            ]
        }
    ];

    return (
        <div className="course-container">

            <nav className="course-navbar">
                <h2>🐍 Python Course</h2>

                <button onClick={() => navigate("/learning")}>
                    Back to Learning Center
                </button>
            </nav>

            <main className="course-content">

                <h1>Learn Python Programming</h1>

                <p>
                    Start from the basics and become confident in Python.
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
                                    navigate(
                                        `/learning/python/${level.name.toLowerCase()}`
                                    )
                                }
                            >
                                Explore {level.name}
                            </button>

                        </div>
                    ))}

                </div>

            </main>

        </div>
    );
}

export default PythonCourse;
