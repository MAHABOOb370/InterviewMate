
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function PracticeTestConfig() {
    const location = useLocation();
    const navigate = useNavigate();

    const { subject, level } = location.state || {};

    const [questionCount, setQuestionCount] = useState(10);
    const [duration, setDuration] = useState(10);

    const handleStartTest = () => {
        if (!subject || !level) {
            alert("Please select a subject and difficulty level first.");
            navigate("/practice-tests");
            return;
        }

        navigate("/practice-tests/test", {
            state: {
                subject,
                level,
                questionCount,
                duration
            }
        });
    };

    if (!subject || !level) {
        return (
            <div className="practice-container">
                <h2>Test configuration not found.</h2>
                <button onClick={() => navigate("/practice-tests")}>
                    Select Subject
                </button>
            </div>
        );
    }

    return (
        <div className="practice-container">
            <nav className="practice-navbar">
                <h2>InterviewMate</h2>
                <button onClick={() => navigate("/practice-tests")}>
                    Back
                </button>
            </nav>

            <main className="practice-content">
                <div className="practice-header">
                    <span className="practice-tag">CUSTOMIZE YOUR TEST</span>
                    <h1>Test Configuration ⚙️</h1>
                    <p>Set up your practice test before getting started.</p>
                </div>

                <section className="practice-section">
                    <h2>Selected Test</h2>

                    <div className="config-summary">
                        <div>
                            <span>Subject</span>
                            <h3>{subject}</h3>
                        </div>

                        <div>
                            <span>Difficulty</span>
                            <h3>{level}</h3>
                        </div>
                    </div>
                </section>

                <section className="practice-section">
                    <h2>1. Number of Questions</h2>
                    <p className="practice-description">
                        Choose how many questions you want to answer.
                    </p>

                    <div className="config-options">
                        {[10, 15, 20].map((count) => (
                            <button
                                key={count}
                                className={
                                    questionCount === count ? "config-option selected" : "config-option"
                                }
                                onClick={() => setQuestionCount(count)}
                            >
                                {count} Questions
                            </button>
                        ))}
                    </div>
                </section>

                <section className="practice-section">
                    <h2>2. Test Duration</h2>
                    <p className="practice-description">
                        Select the time available for your test.
                    </p>

                    <div className="config-options">
                        {[10, 15, 20].map((time) => (
                            <button
                                key={time}
                                className={
                                    duration === time ? "config-option selected" : "config-option"
                                }
                                onClick={() => setDuration(time)}
                            >
                                {time} Minutes
                            </button>
                        ))}
                    </div>
                </section>

                <div className="practice-continue">
                    <button onClick={handleStartTest}>
                        Start Test →
                    </button>
                </div>
            </main>
        </div>
    );
}

export default PracticeTestConfig;
