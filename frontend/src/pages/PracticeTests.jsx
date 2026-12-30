
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./PracticeTests.css";

const subjects = [
    { name: "Python", icon: "🐍", description: "Test Python programming concepts and problem-solving." },
    { name: "Java", icon: "☕", description: "Test Java fundamentals, OOP and programming." },
    { name: "SQL", icon: "🗄️", description: "Test database concepts and SQL queries." },
    { name: "HTML & CSS", icon: "🎨", description: "Test web structure and styling concepts." },
    { name: "JavaScript", icon: "⚡", description: "Test JavaScript concepts and coding knowledge." },
    { name: "Django", icon: "🌐", description: "Test Django, models, views and REST concepts." },
    { name: "React", icon: "⚛️", description: "Test React components, hooks and state management." },
    { name: "Software Testing", icon: "🧪", description: "Test QA concepts and software testing techniques." }
];

const levels = [
    {
        name: "Beginner",
        description: "Test your basic knowledge and fundamentals."
    },
    {
        name: "Intermediate",
        description: "Test your practical and intermediate knowledge."
    },
    {
        name: "Advanced",
        description: "Challenge yourself with advanced concepts."
    }
];

function PracticeTests() {
    const navigate = useNavigate();

    const difficultyRef = useRef(null);

    const [selectedSubject, setSelectedSubject] = useState("");
    const [selectedLevel, setSelectedLevel] = useState("");

    useEffect(() => {
        if (selectedSubject && difficultyRef.current) {
            const timer = setTimeout(() => {
                difficultyRef.current.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }, 150);

            return () => clearTimeout(timer);
        }
    }, [selectedSubject]);

    const handleSubjectSelect = (subjectName) => {
        setSelectedSubject(subjectName);
        setSelectedLevel("");
    };

    const handleContinue = () => {
        if (!selectedSubject || !selectedLevel) {
            alert("Please select a subject and difficulty level.");
            return;
        }

        navigate("/practice-tests/config", {
            state: {
                subject: selectedSubject,
                level: selectedLevel
            }
        });
    };

    return (
        <div className="practice-container">

            <nav className="practice-navbar">
                <h2>InterviewMate</h2>

                <button onClick={() => navigate("/dashboard")}>
                    Back to Dashboard
                </button>
            </nav>

            <main className="practice-content">

                <div className="practice-header">
                    <span className="practice-tag">
                        TEST YOUR KNOWLEDGE
                    </span>

                    <h1>Practice Tests 📝</h1>

                    <p>
                        Choose your subject and difficulty level
                        to start practicing.
                    </p>
                </div>

                {/* Subject Selection */}

                <section className="practice-section">
                    <h2>1. Select Your Subject</h2>

                    <p className="practice-description">
                        Choose the subject you want to practice.
                    </p>

                    <div className="practice-subject-grid">
                        {subjects.map((subject) => (
                            <div
                                key={subject.name}
                                className={`practice-subject-card ${
                                    selectedSubject === subject.name
                                        ? "selected"
                                        : ""
                                }`}
                                role="button"
                                tabIndex={0}
                                onClick={() =>
                                    handleSubjectSelect(subject.name)
                                }
                                onKeyDown={(event) => {
                                    if (
                                        event.key === "Enter" ||
                                        event.key === " "
                                    ) {
                                        event.preventDefault();
                                        handleSubjectSelect(subject.name);
                                    }
                                }}
                            >
                                <h2>{subject.icon}</h2>

                                <h3>{subject.name}</h3>

                                <p>{subject.description}</p>

                                <small>3 Difficulty Levels</small>

                                {selectedSubject === subject.name && (
                                    <span className="practice-selected">
                                        ✓ Selected
                                    </span>
                                )}
                            </div>
                        ))}
                    </div>
                </section>

                {/* Difficulty Selection */}

                {selectedSubject && (
                    <section
                        className="practice-section"
                        ref={difficultyRef}
                        id="difficulty-section"
                    >
                        <h2>
                            2. Choose Your {selectedSubject} Difficulty Level
                        </h2>

                        <p className="practice-description">
                            Select a difficulty level to continue your test.
                        </p>

                        <div className="practice-level-grid">
                            {levels.map((level) => (
                                <div
                                    key={level.name}
                                    className={`practice-level-card ${
                                        selectedLevel === level.name
                                            ? "selected"
                                            : ""
                                    }`}
                                    role="button"
                                    tabIndex={0}
                                    onClick={() =>
                                        setSelectedLevel(level.name)
                                    }
                                    onKeyDown={(event) => {
                                        if (
                                            event.key === "Enter" ||
                                            event.key === " "
                                        ) {
                                            event.preventDefault();
                                            setSelectedLevel(level.name);
                                        }
                                    }}
                                >
                                    <h3>{level.name}</h3>

                                    <p>{level.description}</p>

                                    {selectedLevel === level.name && (
                                        <span className="practice-selected">
                                            ✓ Selected
                                        </span>
                                    )}
                                </div>
                            ))}
                        </div>

                        <div className="practice-continue">
                            <button
                                onClick={handleContinue}
                                disabled={!selectedLevel}
                            >
                                Continue to Test Configuration →
                            </button>
                        </div>
                    </section>
                )}

            </main>
        </div>
    );
}

export default PracticeTests;
