
import { useNavigate } from "react-router-dom";

function SoftwareTestingCourse() {
    const navigate = useNavigate();

    const levels = [
        {
            name: "Beginner",
            icon: "🌱",
            description: "Learn software testing fundamentals and basic testing concepts.",
            topics: "SDLC, STLC, Test Cases, Bug Reports",
            path: "/learning/software-testing/beginner"
        },
        {
            name: "Intermediate",
            icon: "🚀",
            description: "Understand different testing techniques and real-world QA processes.",
            topics: "Functional Testing, Regression, Integration, Agile Testing",
            path: "/learning/software-testing/intermediate"
        },
        {
            name: "Advanced",
            icon: "🏆",
            description: "Explore advanced testing concepts and professional QA practices.",
            topics: "Automation Concepts, Performance Testing, Security Testing",
            path: "/learning/software-testing/advanced"
        }
    ];

    return (
        <div className="learning-container">

            <nav className="learning-navbar">
                <h2>🧪 InterviewMate</h2>

                <button onClick={() => navigate("/learning")}>
                    Back to Learning
                </button>
            </nav>

            <main className="learning-content">

                <h1>Software Testing Course</h1>

                <p>
                    Learn software testing and quality assurance
                    step by step with structured lessons and practical learning.
                </p>

                <div className="subject-grid">

                    {levels.map((level) => (
                        <div className="subject-card" key={level.name}>

                            <h2>{level.icon}</h2>

                            <h3>{level.name}</h3>

                            <p>{level.description}</p>

                            <small>{level.topics}</small>

                            <button
                                onClick={() => {
                                    if (level.path) {
                                        navigate(level.path);
                                    } else {
                                        alert("Advanced Software Testing course is coming soon!");
                                    }
                                }}
                            >
                                {level.path ? "Start Learning" : "Coming Soon"}
                            </button>

                        </div>
                    ))}

                </div>

            </main>

        </div>
    );
}

export default SoftwareTestingCourse;
