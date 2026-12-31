
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";

function PerformanceReports() {
    const navigate = useNavigate();

    const [quizAttempts, setQuizAttempts] = useState([]);
    const [lessonProgress, setLessonProgress] = useState([]);
    const [mockInterviewHistory, setMockInterviewHistory] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [selectedSubject, setSelectedSubject] = useState("All");
    const [selectedLevel, setSelectedLevel] = useState("All");

    // Fetch quiz attempts, lesson progress and mock interview history
    useEffect(() => {
        const fetchReports = async () => {
            try {
                const token = localStorage.getItem("accessToken");

                const config = {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                };

                const [
                    quizResponse,
                    progressResponse,
                    mockResponse
                ] = await Promise.all([
                    API.get("learning/quizzes/", config),
                    API.get("learning/progress/", config),
                    API.get("mock-interview/history/", config)
                ]);

                setQuizAttempts(
                    Array.isArray(quizResponse.data)
                        ? quizResponse.data
                        : quizResponse.data.results || []
                );

                setLessonProgress(
                    Array.isArray(progressResponse.data)
                        ? progressResponse.data
                        : progressResponse.data.results || []
                );

                setMockInterviewHistory(
                    Array.isArray(mockResponse.data)
                        ? mockResponse.data
                        : mockResponse.data.results || []
                );

            } catch (err) {
                console.error("Reports error:", err);

                if (err.response?.status === 401) {
                    localStorage.removeItem("accessToken");
                    localStorage.removeItem("refreshToken");
                    navigate("/login");
                } else {
                    setError("Unable to load performance reports.");
                }

            } finally {
                setLoading(false);
            }
        };

        fetchReports();
    }, [navigate]);

    // Filter quiz attempts
    const filteredQuizAttempts = quizAttempts.filter((attempt) => {
        const subjectMatch =
            selectedSubject === "All" ||
            attempt.subject === selectedSubject;

        const levelMatch =
            selectedLevel === "All" ||
            attempt.level === selectedLevel;

        return subjectMatch && levelMatch;
    });

    // Sort quiz attempts: newest first
    const sortedQuizAttempts = [...filteredQuizAttempts].sort(
        (a, b) =>
            new Date(b.attempted_at).getTime() -
            new Date(a.attempted_at).getTime()
    );

    // Filter mock interview history
    const filteredMockInterviews = mockInterviewHistory.filter((session) => {
        const subjectMatch =
            selectedSubject === "All" ||
            session.subject === selectedSubject;

        const levelMatch =
            selectedLevel === "All" ||
            session.level === selectedLevel;

        return subjectMatch && levelMatch;
    });

    // Sort mock interviews: newest first
    const sortedMockInterviews = [...filteredMockInterviews].sort(
        (a, b) =>
            new Date(b.completed_at).getTime() -
            new Date(a.completed_at).getTime()
    );

    // Mock interview summary calculations
    const totalMockInterviews = sortedMockInterviews.length;

    const averageMockScore = totalMockInterviews > 0
        ? (
            sortedMockInterviews.reduce(
                (total, session) =>
                    total + Number(session.percentage || 0),
                0
            ) / totalMockInterviews
        ).toFixed(1)
        : "0.0";

    const bestMockScore = totalMockInterviews > 0
        ? Math.max(
            ...sortedMockInterviews.map(
                (session) => Number(session.percentage || 0)
            )
        ).toFixed(1)
        : "0.0";

    const latestMockScore = totalMockInterviews > 0
        ? Number(
            sortedMockInterviews[0].percentage || 0
        ).toFixed(1)
        : "0.0";

    // Filter lesson progress
    const filteredLessonProgress = lessonProgress.filter((lesson) => {
        const subjectMatch =
            selectedSubject === "All" ||
            lesson.subject === selectedSubject;

        const levelMatch =
            selectedLevel === "All" ||
            lesson.level === selectedLevel;

        return subjectMatch && levelMatch;
    });

    // Quiz summary calculations
    const totalAttempts = sortedQuizAttempts.length;

    const averageScore = totalAttempts > 0
        ? (
            sortedQuizAttempts.reduce(
                (total, attempt) =>
                    total + Number(attempt.percentage || 0),
                0
            ) / totalAttempts
        ).toFixed(1)
        : "0.0";

    const bestScore = totalAttempts > 0
        ? Math.max(
            ...sortedQuizAttempts.map(
                (attempt) => Number(attempt.percentage || 0)
            )
        ).toFixed(1)
        : "0.0";

    const latestScore = totalAttempts > 0
        ? Number(
            sortedQuizAttempts[0].percentage || 0
        ).toFixed(1)
        : "0.0";

    // Chart data: oldest to newest
    const chartData = [...sortedQuizAttempts]
        .reverse()
        .map((attempt, index) => ({
            attempt: `Attempt ${index + 1}`,
            score: Number(attempt.percentage || 0),
            quiz: attempt.quiz_name,
            date: new Date(attempt.attempted_at).toLocaleString()
        }));

    // Lesson progress calculations
    // Both values now use the same filtered lesson records.
    const totalLessons = filteredLessonProgress.length;

    const completedLessons = filteredLessonProgress.filter(
        (lesson) => lesson.is_completed
    ).length;

    // Progress percentage
    const lessonPercentage = totalLessons > 0
        ? (completedLessons / totalLessons) * 100
        : 0;

    // Dynamic progress heading
    const progressHeading =
        selectedSubject === "All" && selectedLevel === "All"
            ? "All Subjects and Levels"
            : selectedSubject === "All"
                ? `All Subjects - ${selectedLevel}`
                : selectedLevel === "All"
                    ? `${selectedSubject} - All Levels`
                    : `${selectedSubject} - ${selectedLevel}`;

    // Loading screen
    if (loading) {
        return (
            <div className="dashboard-container">
                <h2>Loading performance reports...</h2>
            </div>
        );
    }

    // Error screen
    if (error) {
        return (
            <div className="dashboard-container">
                <h2>{error}</h2>

                <button onClick={() => navigate("/dashboard")}>
                    Back to Dashboard
                </button>
            </div>
        );
    }

    return (
        <div className="dashboard-container">

            {/* Navbar */}
            <nav className="dashboard-navbar">
                <h2>InterviewMate</h2>

                <button onClick={() => navigate("/dashboard")}>
                    Back to Dashboard
                </button>
            </nav>

            <main className="dashboard-content">

                <h1>📊 Performance Reports</h1>

                <p>
                    Track your learning progress and quiz performance.
                </p>

                {/* Subject and Level Filters */}
                <section className="dashboard-card report-filters">

                    <h2>🔍 Filter Performance</h2>

                    <div className="report-filter-controls">

                        <div>
                            <label htmlFor="subjectFilter">
                                Select Subject
                            </label>

                            <select
                                id="subjectFilter"
                                value={selectedSubject}
                                onChange={(e) =>
                                    setSelectedSubject(e.target.value)
                                }
                            >
                                <option value="All">All Subjects</option>
                                <option value="Python">Python</option>
                                <option value="Java">Java</option>
                                <option value="SQL">SQL</option>
                                <option value="HTML & CSS">HTML & CSS</option>
                                <option value="JavaScript">JavaScript</option>
                                <option value="React.js">React.js</option>
                                <option value="Django">Django</option>
                                <option value="Software Testing">
                                    Software Testing
                                </option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="levelFilter">
                                Select Level
                            </label>

                            <select
                                id="levelFilter"
                                value={selectedLevel}
                                onChange={(e) =>
                                    setSelectedLevel(e.target.value)
                                }
                            >
                                <option value="All">All Levels</option>
                                <option value="Beginner">Beginner</option>
                                <option value="Intermediate">Intermediate</option>
                                <option value="Advanced">Advanced</option>
                            </select>
                        </div>

                    </div>
                </section>

                {/* Quiz Summary Cards */}
                <div className="dashboard-grid">

                    <div className="dashboard-card">
                        <h2>📝</h2>
                        <h3>Total Quiz Attempts</h3>
                        <h2>{totalAttempts}</h2>
                    </div>

                    <div className="dashboard-card">
                        <h2>🎯</h2>
                        <h3>Average Score</h3>
                        <h2>{averageScore}%</h2>
                        <p>Includes all filtered attempts</p>
                    </div>

                    <div className="dashboard-card">
                        <h2>🏆</h2>
                        <h3>Best Score</h3>
                        <h2>{bestScore}%</h2>
                    </div>

                    <div className="dashboard-card">
                        <h2>📌</h2>
                        <h3>Latest Score</h3>
                        <h2>{latestScore}%</h2>
                    </div>

                    <div className="dashboard-card">
                        <h2>📚</h2>
                        <h3>Completed Lessons</h3>

                        <h2>
                            {completedLessons} / {totalLessons}
                        </h2>
                    </div>

                </div>

                {/* Mock Interview Summary */}
                <section className="dashboard-card">

                    <h2>🎤 Mock Interview Performance</h2>

                    <p>
                        Track your completed mock interview performance.
                    </p>

                    <div className="dashboard-grid">

                        <div className="dashboard-card">
                            <h3>Total Mock Interviews</h3>
                            <h2>{totalMockInterviews}</h2>
                        </div>

                        <div className="dashboard-card">
                            <h3>Average Score</h3>
                            <h2>{averageMockScore}%</h2>
                        </div>

                        <div className="dashboard-card">
                            <h3>Best Score</h3>
                            <h2>{bestMockScore}%</h2>
                        </div>

                        <div className="dashboard-card">
                            <h3>Latest Score</h3>
                            <h2>{latestMockScore}%</h2>
                        </div>

                    </div>

                </section>

                {/* Dynamic Learning Progress */}
                <section className="dashboard-card">

                    <h2>📚 {progressHeading} Learning Progress</h2>

                    {totalLessons === 0 ? (
                        <p>
                            No lesson progress records found for the selected
                            subject and level.
                        </p>
                    ) : (
                        <>
                            <p>
                                {completedLessons} of {totalLessons} tracked
                                lessons completed.
                            </p>

                            <div className="report-progress-bar">
                                <div
                                    className="report-progress-fill"
                                    style={{
                                        width: `${lessonPercentage}%`
                                    }}
                                />
                            </div>

                            <p>
                                {lessonPercentage.toFixed(0)}% Completed
                            </p>

                            {lessonPercentage === 100 && (
                                <h3>
                                    🎉 Congratulations! All tracked lessons
                                    completed!
                                </h3>
                            )}
                        </>
                    )}

                </section>

                {/* Quiz Score History Chart */}
                <section className="dashboard-card">

                    <h2>📈 Quiz Score History</h2>

                    {chartData.length === 0 ? (
                        <p>
                            No quiz attempts found for the selected filters.
                        </p>
                    ) : (
                        <>
                            <p>
                                Showing {chartData.length} quiz attempts
                                from oldest to newest.
                            </p>

                            <div
                                style={{
                                    width: "100%",
                                    height: "360px",
                                    marginTop: "20px"
                                }}
                            >
                                <ResponsiveContainer width="100%" height="100%">

                                    <LineChart
                                        data={chartData}
                                        margin={{
                                            top: 10,
                                            right: 25,
                                            left: 10,
                                            bottom: 65
                                        }}
                                    >

                                        <CartesianGrid
                                            strokeDasharray="3 3"
                                            stroke="#334155"
                                        />

                                        <XAxis
                                            dataKey="attempt"
                                            stroke="#cbd5e1"
                                            interval={0}
                                            angle={-35}
                                            textAnchor="end"
                                            height={75}
                                            tick={{ fontSize: 11 }}
                                        />

                                        <YAxis
                                            domain={[0, 100]}
                                            stroke="#cbd5e1"
                                            tickFormatter={(value) =>
                                                `${value}%`
                                            }
                                        />

                                        <Tooltip
                                            formatter={(value) => [
                                                `${value}%`,
                                                "Score"
                                            ]}
                                            labelFormatter={(label) => label}
                                            contentStyle={{
                                                backgroundColor: "#ffffff",
                                                border: "1px solid #ddd",
                                                borderRadius: "8px"
                                            }}
                                            labelStyle={{
                                                color: "#111827",
                                                fontWeight: "bold"
                                            }}
                                            itemStyle={{
                                                color: "#16a34a"
                                            }}
                                        />

                                        <Line
                                            type="monotone"
                                            dataKey="score"
                                            stroke="#22c55e"
                                            strokeWidth={3}
                                            dot={{ r: 5 }}
                                            activeDot={{ r: 8 }}
                                        />

                                    </LineChart>

                                </ResponsiveContainer>
                            </div>
                        </>
                    )}

                </section>

                {/* Quiz Attempt History */}
                <section className="dashboard-card">

                    <h2>📋 Quiz Attempt History</h2>

                    {sortedQuizAttempts.length === 0 ? (
                        <p>
                            No quiz attempts found for the selected filters.
                        </p>
                    ) : (
                        <div className="report-table-wrapper">

                            <table className="report-table">

                                <thead>
                                    <tr>
                                        <th>Quiz Name</th>
                                        <th>Subject</th>
                                        <th>Level</th>
                                        <th>Score</th>
                                        <th>Percentage</th>
                                        <th>Attempt Date</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {sortedQuizAttempts.map((attempt) => (
                                        <tr key={attempt.id}>

                                            <td>{attempt.quiz_name}</td>
                                            <td>{attempt.subject}</td>
                                            <td>{attempt.level}</td>

                                            <td>
                                                {attempt.score} / {attempt.total_questions}
                                            </td>

                                            <td>
                                                {Number(attempt.percentage).toFixed(1)}%
                                            </td>

                                            <td>
                                                {new Date(
                                                    attempt.attempted_at
                                                ).toLocaleString()}
                                            </td>

                                        </tr>
                                    ))}
                                </tbody>

                            </table>

                        </div>
                    )}

                </section>

                {/* Mock Interview History */}
                <section className="dashboard-card">

                    <h2>🎤 Mock Interview History</h2>

                    {sortedMockInterviews.length === 0 ? (
                        <p>
                            No completed mock interviews found for the
                            selected filters.
                        </p>
                    ) : (
                        <div className="report-table-wrapper">

                            <table className="report-table">

                                <thead>
                                    <tr>
                                        <th>Session ID</th>
                                        <th>Subject</th>
                                        <th>Level</th>
                                        <th>Mode</th>
                                        <th>Score</th>
                                        <th>Percentage</th>
                                        <th>Completed Date</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {sortedMockInterviews.map((session) => (
                                        <tr key={session.session_id}>

                                            <td>{session.session_id}</td>
                                            <td>{session.subject}</td>
                                            <td>{session.level}</td>
                                            <td>{session.interview_mode}</td>

                                            <td>
                                                {session.total_score} / {session.maximum_score}
                                            </td>

                                            <td>
                                                {Number(session.percentage).toFixed(1)}%
                                            </td>

                                            <td>
                                                {session.completed_at
                                                    ? new Date(
                                                        session.completed_at
                                                    ).toLocaleString()
                                                    : "N/A"}
                                            </td>

                                        </tr>
                                    ))}
                                </tbody>

                            </table>

                        </div>
                    )}

                </section>

            </main>
        </div>
    );
}

export default PerformanceReports;
