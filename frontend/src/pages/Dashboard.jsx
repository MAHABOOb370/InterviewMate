
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Dashboard() {
    const navigate = useNavigate();

    const [profile, setProfile] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;

        const fetchProfile = async () => {
            const token = localStorage.getItem("accessToken");

            // Check whether the user is logged in
            if (!token) {
                navigate("/login", { replace: true });
                return;
            }

            try {
                const response = await API.get("profile/", {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (isMounted) {
                    setProfile(response.data);
                    setError("");
                }

            } catch (err) {
                console.error(
                    "Profile error:",
                    err.response?.data || err.message
                );

                if (!isMounted) return;

                if (err.response?.status === 401) {
                    // Token is invalid or expired
                    localStorage.removeItem("accessToken");
                    localStorage.removeItem("refreshToken");

                    navigate("/login", { replace: true });
                } else {
                    setError("Unable to load your profile. Please try again.");
                }

            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchProfile();

        return () => {
            isMounted = false;
        };

    }, [navigate]);

    // Logout
    const handleLogout = async () => {
        try {
            const refreshToken = localStorage.getItem("refreshToken");

            if (refreshToken) {
                await API.post(
                    "logout/",
                    {
                        refresh: refreshToken,
                    },
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
                        },
                    }
                );
            }

        } catch (err) {
            console.error(
                "Logout error:",
                err.response?.data || err.message
            );

        } finally {
            localStorage.removeItem("accessToken");
            localStorage.removeItem("refreshToken");

            navigate("/login", { replace: true });
        }
    };

    // Loading
    if (loading) {
        return (
            <div className="dashboard-container">
                <h2>Loading your dashboard...</h2>
            </div>
        );
    }

    // Error
    if (error) {
        return (
            <div className="dashboard-container">
                <h2>{error}</h2>

                <button onClick={() => window.location.reload()}>
                    Try Again
                </button>
            </div>
        );
    }

    // Profile not available
    if (!profile) {
        return null;
    }

    return (
        <div className="dashboard-container">

            <nav className="dashboard-navbar">
                <h2>InterviewMate</h2>

                <button onClick={handleLogout}>
                    Logout
                </button>
            </nav>

            <main className="dashboard-content">

                <h1>Welcome, {profile.full_name}! 👋</h1>

                <p>
                    Your personal platform for learning and interview preparation.
                </p>

                <div className="dashboard-grid">

                    {/* Learning Center */}
                    <div className="dashboard-card">
                        <h2>📚</h2>
                        <h3>Learning Center</h3>
                        <p>
                            Learn programming, web development, SQL and testing.
                        </p>
                        <button onClick={() => navigate("/learning")}>
                            Explore Learning
                        </button>
                    </div>

                    {/* Mock Interview */}
                    <div className="dashboard-card">
                        <h2>🤖</h2>
                        <h3>Mock Interview</h3>
                        <p>
                            Practice interviews with AI using text and voice.
                        </p>
                        <button onClick={() => navigate("/mock-interview")}>
                            Start Interview
                        </button>
                    </div>

                    {/* Practice Tests */}
                    <div className="dashboard-card">
                        <h2>📝</h2>
                        <h3>Practice Tests</h3>
                        <p>
                            Test your knowledge with subject-wise questions.
                        </p>
                        <button onClick={() => navigate("/practice-tests")}>
                            Start Practice
                        </button>
                    </div>

                    {/* Performance Reports */}
                    <div className="dashboard-card">
                        <h2>📊</h2>
                        <h3>Performance Reports</h3>
                        <p>
                            Track your scores, strengths and improvement areas.
                        </p>
                        <button onClick={() => navigate("/reports")}>
                            View Reports
                        </button>
                    </div>

                </div>
            </main>
        </div>
    );
}

export default Dashboard;
