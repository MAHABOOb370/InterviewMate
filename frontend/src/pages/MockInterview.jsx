import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./MockInterview.css";

const subjects = [
    { name: "Python", icon: "🐍", description: "Python fundamentals, OOP and programming." },
    { name: "Java", icon: "☕", description: "Java programming and object-oriented concepts." },
    { name: "SQL", icon: "🗄️", description: "Database concepts, queries and optimization." },
    { name: "HTML & CSS", icon: "🎨", description: "Web structure, styling and responsive design." },
    { name: "JavaScript", icon: "⚡", description: "JavaScript fundamentals and advanced concepts." },
    { name: "Django", icon: "🌐", description: "Django, REST APIs and backend development." },
    { name: "React", icon: "⚛️", description: "React components, hooks and state management." },
    { name: "Software Testing", icon: "🧪", description: "Manual testing, automation and QA concepts." }
];

const interviewModes = [
    {
        name: "Text Interview",
        icon: "💬",
        description: "Type your answers to each interview question.",
        value: "text"
    },
    {
        name: "Voice Interview",
        icon: "🎙️",
        description: "Speak your answers using your microphone.",
        value: "voice"
    }
];

function MockInterview() {
    const navigate = useNavigate();

    const [selectedSubject, setSelectedSubject] = useState("");
    const [selectedMode, setSelectedMode] = useState("");

    const handleSubjectSelect = (subject) => {
        setSelectedSubject(subject);
        setSelectedMode("");
    };

    const handleChangeSubject = () => {
        setSelectedSubject("");
        setSelectedMode("");
    };

    const handleStartInterview = () => {
        if (!selectedSubject || !selectedMode) return;

        navigate("/mock-interview/session", {
            state: {
                subject: selectedSubject,
                mode: selectedMode
            }
        });
    };

    return (
        <div className="mock-interview-page">
            <nav className="mock-navbar">
                <h2>InterviewMate</h2>

                <button
                    className="mock-back-button"
                    onClick={() => navigate("/dashboard")}
                >
                    ← Back to Dashboard
                </button>
            </nav>

            <main className="mock-interview-container">
                <section className="mock-interview-header">
                    <span className="mock-tag">
                        YOUR PERSONAL INTERVIEW PRACTICE
                    </span>

                    <h1>Mock Interview 🎯</h1>

                    <p>
                        Practice real-world interviews, improve your confidence
                        and prepare yourself for your dream job.
                    </p>
                </section>

                {!selectedSubject && (
                    <section className="mock-selection-section">
                        <div className="mock-section-heading">
                            <span>STEP 01</span>
                            <h2>Select Your Interview Subject</h2>
                            <p>
                                Choose the subject you want to be interviewed on.
                            </p>
                        </div>

                        <div className="mock-subject-grid">
                            {subjects.map((subject) => (
                                <button
                                    key={subject.name}
                                    type="button"
                                    className="mock-subject-card"
                                    onClick={() => handleSubjectSelect(subject.name)}
                                >
                                    <div className="mock-subject-icon">
                                        {subject.icon}
                                    </div>

                                    <div className="mock-subject-info">
                                        <h3>{subject.name}</h3>
                                        <p>{subject.description}</p>
                                    </div>

                                    <span className="mock-card-arrow">→</span>
                                </button>
                            ))}
                        </div>

                        <div className="mock-selection-note">
                            <span>💡</span>
                            Select any one subject to continue to interview mode.
                        </div>
                    </section>
                )}

                {selectedSubject && (
                    <section className="mock-mode-step">
                        <div className="mock-step-top">
                            <div className="mock-section-heading">
                                <span>STEP 02</span>
                                <h2>Choose Your Interview Mode</h2>
                                <p>
                                    Select how you want to answer the interview questions.
                                </p>
                            </div>

                            <button
                                className="mock-change-subject"
                                onClick={handleChangeSubject}
                            >
                                ← Change Subject
                            </button>
                        </div>

                        <div className="mock-selected-subject">
                            <span>Selected Subject</span>
                            <h3>
                                {subjects.find(
                                    (subject) => subject.name === selectedSubject
                                )?.icon}{" "}
                                {selectedSubject}
                            </h3>
                        </div>

                        <div className="mock-mode-grid">
                            {interviewModes.map((mode) => (
                                <button
                                    key={mode.value}
                                    type="button"
                                    className={`mock-mode-card ${
                                        selectedMode === mode.value ? "selected" : ""
                                    }`}
                                    onClick={() => setSelectedMode(mode.value)}
                                >
                                    <div className="mock-mode-icon">
                                        {mode.icon}
                                    </div>

                                    <div className="mock-mode-info">
                                        <h3>{mode.name}</h3>
                                        <p>{mode.description}</p>
                                    </div>

                                    {selectedMode === mode.value && (
                                        <span className="mock-selected-mark">✓</span>
                                    )}
                                </button>
                            ))}
                        </div>

                        <div className="mock-info-card">
                            <div className="mock-info-icon">📋</div>

                            <div>
                                <h3>Structured Interview Practice</h3>

                                <p>
                                    Your interview contains 10 predefined questions
                                    covering Beginner, Intermediate and Advanced
                                    difficulty levels. Each answer is automatically
                                    evaluated using predefined keywords and
                                    evaluation criteria.
                                </p>

                                <div className="mock-info-points">
                                    <span>✓ 10 questions, one at a time</span>
                                    <span>✓ Automatic answer evaluation</span>
                                    <span>✓ Score and improvement suggestions</span>
                                </div>
                            </div>
                        </div>

                        {selectedMode && (
                            <div className="mock-start-section">
                                <p>
                                    Ready to start your {selectedSubject}{" "}
                                    {selectedMode === "text"
                                        ? "Text Interview"
                                        : "Voice Interview"}?
                                </p>

                                <button
                                    className="mock-start-button"
                                    onClick={handleStartInterview}
                                >
                                    Start Mock Interview →
                                </button>
                            </div>
                        )}
                    </section>
                )}
            </main>
        </div>
    );
}

export default MockInterview;