
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function DjangoAdvancedQuiz() {
    const navigate = useNavigate();

    const questions = [
        {
            question: "1. Which Django ORM method helps reduce database queries for ForeignKey relationships?",
            options: ["prefetch_related()", "select_related()", "filter()", "exclude()"],
            answer: "select_related()"
        },
        {
            question: "2. Which ORM method is commonly used to optimize ManyToMany relationships?",
            options: ["select_related()", "get()", "prefetch_related()", "create()"],
            answer: "prefetch_related()"
        },
        {
            question: "3. What is the N+1 query problem?",
            options: [
                "A problem caused by too many URL patterns",
                "Executing one query for a list and additional queries for related objects",
                "A problem caused by incorrect passwords",
                "A problem caused by missing templates"
            ],
            answer: "Executing one query for a list and additional queries for related objects"
        },
        {
            question: "4. Which ORM expression allows database fields to be referenced directly in queries?",
            options: ["Q()", "F()", "R()", "M()"],
            answer: "F()"
        },
        {
            question: "5. Which ORM method is used to add calculated values to each object in a QuerySet?",
            options: ["annotate()", "aggregate_only()", "calculate()", "values_only()"],
            answer: "annotate()"
        },
        {
            question: "6. What is the purpose of transaction.atomic()?",
            options: [
                "To create URL patterns",
                "To ensure a group of database operations succeeds or rolls back together",
                "To cache database results",
                "To serialize model data"
            ],
            answer: "To ensure a group of database operations succeeds or rolls back together"
        },
        {
            question: "7. What is the main purpose of a Django REST Framework serializer?",
            options: [
                "To convert complex data into JSON-compatible data and validate incoming data",
                "To create HTML templates",
                "To configure database connections",
                "To manage static files"
            ],
            answer: "To convert complex data into JSON-compatible data and validate incoming data"
        },
        {
            question: "8. Which serializer automatically generates fields based on a Django model?",
            options: ["BaseSerializer", "ModelSerializer", "JSONSerializer", "FormSerializer"],
            answer: "ModelSerializer"
        },
        {
            question: "9. Which serializer method is commonly overridden to define object-level validation?",
            options: ["validate()", "save_data()", "check_object()", "verify()"],
            answer: "validate()"
        },
        {
            question: "10. Which DRF class provides methods for handling HTTP requests such as GET and POST?",
            options: ["APIView", "ModelForm", "AdminSite", "TemplateView"],
            answer: "APIView"
        },
        {
            question: "11. What is a ViewSet in Django REST Framework?",
            options: [
                "A class that groups related API actions into one view",
                "A database migration file",
                "A Django template filter",
                "A static file manager"
            ],
            answer: "A class that groups related API actions into one view"
        },
        {
            question: "12. Which DRF router automatically generates URL patterns for ViewSets?",
            options: ["DefaultRouter", "StaticRouter", "ModelRouter", "TemplateRouter"],
            answer: "DefaultRouter"
        },
        {
            question: "13. Which HTTP method is normally used to partially update a resource?",
            options: ["GET", "POST", "PATCH", "DELETE"],
            answer: "PATCH"
        },
        {
            question: "14. What is the purpose of JWT authentication?",
            options: [
                "To authenticate users using signed tokens",
                "To create database tables",
                "To compress static files",
                "To generate HTML pages"
            ],
            answer: "To authenticate users using signed tokens"
        },
        {
            question: "15. What is the main difference between an access token and a refresh token?",
            options: [
                "Both are used only for database migrations",
                "An access token authorizes requests, while a refresh token can obtain a new access token",
                "A refresh token stores passwords in plain text",
                "An access token is used only for registration"
            ],
            answer: "An access token authorizes requests, while a refresh token can obtain a new access token"
        },
        {
            question: "16. Which DRF permission class allows access only to authenticated users?",
            options: ["AllowAny", "IsAdminUser", "IsAuthenticated", "ReadOnly"],
            answer: "IsAuthenticated"
        },
        {
            question: "17. Which method in a custom DRF permission class checks object-level permissions?",
            options: ["has_permission()", "has_object_permission()", "check_access()", "allow_object()"],
            answer: "has_object_permission()"
        },
        {
            question: "18. What is API throttling used for?",
            options: [
                "Limiting how frequently clients can make API requests",
                "Creating new database records",
                "Converting Python into JavaScript",
                "Generating access tokens"
            ],
            answer: "Limiting how frequently clients can make API requests"
        },
        {
            question: "19. What is the purpose of Django signals?",
            options: [
                "To allow certain actions to trigger other functions",
                "To define database column types",
                "To create frontend components",
                "To configure URL namespaces"
            ],
            answer: "To allow certain actions to trigger other functions"
        },
        {
            question: "20. Which signal is sent after a model instance has been saved?",
            options: ["pre_save", "post_save", "post_delete", "pre_init"],
            answer: "post_save"
        },
        {
            question: "21. What is Django middleware mainly used for?",
            options: [
                "Processing requests and responses globally",
                "Creating database relationships",
                "Writing SQL queries only",
                "Defining model fields"
            ],
            answer: "Processing requests and responses globally"
        },
        {
            question: "22. Which Django feature can cache the response of a view?",
            options: ["cache_page", "select_related", "ModelSerializer", "login_required"],
            answer: "cache_page"
        },
        {
            question: "23. Which technology is commonly used as a high-performance cache backend for Django?",
            options: ["Redis", "HTML", "CSS", "SQLite browser"],
            answer: "Redis"
        },
        {
            question: "24. Which tool is commonly used to run background tasks in Django applications?",
            options: ["Celery", "React", "Bootstrap", "Axios"],
            answer: "Celery"
        },
        {
            question: "25. Which DRF test class provides tools for testing API requests?",
            options: ["APITestCase", "HTMLTestCase", "ModelFormTest", "URLTestCase"],
            answer: "APITestCase"
        },
        {
            question: "26. Which Django setting should be disabled in a production environment?",
            options: ["DEBUG", "ALLOWED_HOSTS", "INSTALLED_APPS", "ROOT_URLCONF"],
            answer: "DEBUG"
        },
        {
            question: "27. Which Django management command collects static files for deployment?",
            options: [
                "python manage.py collectstatic",
                "python manage.py makemigrations",
                "python manage.py createsuperuser",
                "python manage.py startapp"
            ],
            answer: "python manage.py collectstatic"
        }
    ];

    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState("");
    const [answers, setAnswers] = useState([]);
    const [submitted, setSubmitted] = useState(false);
    const [finished, setFinished] = useState(false);
    const [saveStatus, setSaveStatus] = useState("");

    const question = questions[currentQuestion];

    const saveQuizResult = async (finalScore) => {
        const token = localStorage.getItem("accessToken");

        if (!token) {
            setSaveStatus("Login required. Please log in again.");
            return;
        }

        try {
            setSaveStatus("saving");

            await API.post(
                "learning/quizzes/",
                {
                    subject: "Django",
                    level: "Advanced",
                    quiz_name: "Django Advanced Quiz",
                    score: finalScore,
                    total_questions: questions.length
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setSaveStatus("saved");
        } catch (error) {
            console.error(
                "Error saving quiz result:",
                error.response?.data || error.message
            );
            setSaveStatus("error");
        }
    };

    const handleSubmit = () => {
        if (!selectedAnswer) {
            alert("Please select an answer!");
            return;
        }

        const updatedAnswers = [
            ...answers,
            {
                selected: selectedAnswer,
                correct: selectedAnswer === question.answer
            }
        ];

        setAnswers(updatedAnswers);
        setSubmitted(true);

        if (currentQuestion === questions.length - 1) {
            const finalScore = updatedAnswers.filter(
                item => item.correct
            ).length;

            setFinished(true);
            saveQuizResult(finalScore);
        }
    };

    const handleNext = () => {
        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
            setSelectedAnswer("");
            setSubmitted(false);
        }
    };

    const score = answers.filter(item => item.correct).length;
    const percentage = Math.round((score / questions.length) * 100);

    const restartQuiz = () => {
        setCurrentQuestion(0);
        setSelectedAnswer("");
        setAnswers([]);
        setSubmitted(false);
        setFinished(false);
        setSaveStatus("");
    };

    return (
        <div className="course-container">
            <nav className="course-navbar">
                <h2>InterviewMate</h2>

                <button
                    onClick={() =>
                        navigate("/learning/django/advanced")
                    }
                >
                    Back to Lessons
                </button>
            </nav>

            <div className="course-content">
                {!finished ? (
                    <div className="level-card">
                        <h1>Django Advanced Quiz 📝</h1>

                        <p>
                            Question {currentQuestion + 1} of {questions.length}
                        </p>

                        <div className="quiz-progress">
                            <div
                                className="quiz-progress-fill"
                                style={{
                                    width: `${
                                        ((currentQuestion + 1) /
                                            questions.length) * 100
                                    }%`
                                }}
                            ></div>
                        </div>

                        <h2>{question.question}</h2>

                        <div className="quiz-options">
                            {question.options.map((option, index) => (
                                <label
                                    key={index}
                                    className={`quiz-option ${
                                        submitted &&
                                        option === question.answer
                                            ? "correct"
                                            : submitted &&
                                              option === selectedAnswer
                                            ? "incorrect"
                                            : selectedAnswer === option
                                            ? "selected"
                                            : ""
                                    }`}
                                >
                                    <input
                                        type="radio"
                                        name="answer"
                                        value={option}
                                        checked={selectedAnswer === option}
                                        disabled={submitted}
                                        onChange={() =>
                                            setSelectedAnswer(option)
                                        }
                                    />

                                    {option}
                                </label>
                            ))}
                        </div>

                        {submitted && (
                            <p
                                className={
                                    selectedAnswer === question.answer
                                        ? "correct-text"
                                        : "incorrect-text"
                                }
                            >
                                {selectedAnswer === question.answer
                                    ? "Correct answer! 🎉"
                                    : `Incorrect! Correct answer: ${question.answer}`}
                            </p>
                        )}

                        {!submitted ? (
                            <button onClick={handleSubmit}>
                                Submit Answer
                            </button>
                        ) : (
                            <button onClick={handleNext}>
                                Next Question
                            </button>
                        )}
                    </div>
                ) : (
                    <div className="level-card quiz-result">
                        <h1>Quiz Completed! 🎉</h1>

                        <h2>
                            Your Score: {score} / {questions.length}
                        </h2>

                        <h3>
                            Percentage: {percentage}%
                        </h3>

                        <p>
                            {percentage >= 70
                                ? "Excellent work! You passed the advanced quiz. 🌟"
                                : percentage >= 50
                                ? "Good effort! Revise the advanced topics and try again. 👍"
                                : "Keep practising. Review the lessons and try again! 💪"}
                        </p>

                        {saveStatus === "saving" && (
                            <p>Saving your quiz result... ⏳</p>
                        )}

                        {saveStatus === "saved" && (
                            <p className="correct-text">
                                Quiz result saved successfully! ✅
                            </p>
                        )}

                        {saveStatus === "error" && (
                            <div>
                                <p className="incorrect-text">
                                    Unable to save your quiz result.
                                </p>

                                <button
                                    onClick={() => saveQuizResult(score)}
                                >
                                    Retry Saving
                                </button>
                            </div>
                        )}

                        {saveStatus ===
                            "Login required. Please log in again." && (
                            <p className="incorrect-text">
                                Login required. Please log in again.
                            </p>
                        )}

                        <button onClick={restartQuiz}>
                            Try Again
                        </button>

                        <button
                            onClick={() =>
                                navigate("/learning/django/advanced")
                            }
                        >
                            Back to Lessons
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default DjangoAdvancedQuiz;
