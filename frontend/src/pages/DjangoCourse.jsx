
import { useNavigate } from "react-router-dom";

function DjangoCourse() {
    const navigate = useNavigate();

    const levels = [
        {
            name: "Beginner",
            description: "Learn Django fundamentals step by step.",
            topics: [
                "Introduction to Django",
                "Django Installation and Setup",
                "Django Project and Apps",
                "Django MVT Architecture",
                "URLs and Views",
                "Django Templates",
                "Models and Database",
                "Django Admin Panel",
                "Forms and Static Files"
            ],
            path: "/learning/django/beginner"
        },
        {
            name: "Intermediate",
            description: "Strengthen your Django development skills.",
            topics: [
                "Django ORM and QuerySets",
                "Model Relationships",
                "Django Forms and ModelForms",
                "Authentication and Authorization",
                "Sessions and Cookies",
                "Class-Based Views",
                "Django REST Framework Basics",
                "Serializers and API Views",
                "CRUD Operations with Django REST Framework"
            ],
            path: "/learning/django/intermediate"
        },
        {
            name: "Advanced",
            description: "Master advanced Django concepts and techniques.",
            topics: [
                "Advanced Django REST Framework",
                "JWT Authentication",
                "Permissions and Custom Authentication",
                "API Filtering and Pagination",
                "Database Optimization",
                "Caching in Django",
                "Background Tasks",
                "Django Security Best Practices",
                "Deployment and Production Setup"
            ],
            path: "/learning/django/advanced"
        }
    ];

    return (
        <div className="course-container">

            <nav className="course-navbar">
                <h2>🐍 Django Course</h2>

                <button onClick={() => navigate("/learning")}>
                    Back to Learning Center
                </button>
            </nav>

            <main className="course-content">

                <h1>Learn Django Framework</h1>

                <p>
                    Learn Django from the fundamentals to advanced
                    web application development using Python.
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
                                        : alert(
                                            `Django ${level.name} course is coming soon!`
                                        )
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

export default DjangoCourse;
