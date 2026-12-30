
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function DjangoIntermediateQuiz() {
    const navigate = useNavigate();

    const questions = [
        {
            question: "1. Which Django field is used to create a one-to-many relationship?",
            options: ["OneToOneField", "ForeignKey", "ManyToManyField", "CharField"],
            answer: "ForeignKey"
        },
        {
            question: "2. Which field creates a many-to-many relationship?",
            options: ["ForeignKey", "OneToOneField", "ManyToManyField", "IntegerField"],
            answer: "ManyToManyField"
        },
        {
            question: "3. Which field creates a one-to-one relationship?",
            options: ["OneToOneField", "ForeignKey", "ManyToManyField", "EmailField"],
            answer: "OneToOneField"
        },
        {
            question: "4. Which command creates database migration files?",
            options: ["python manage.py migrate", "python manage.py makemigrations", "python manage.py runserver", "python manage.py startapp"],
            answer: "python manage.py makemigrations"
        },
        {
            question: "5. Which command applies migrations to the database?",
            options: ["makemigrations", "migrate", "createsuperuser", "check"],
            answer: "migrate"
        },
        {
            question: "6. Which Django ORM method retrieves all records?",
            options: ["get()", "filter()", "all()", "create()"],
            answer: "all()"
        },
        {
            question: "7. Which ORM method filters records based on conditions?",
            options: ["filter()", "save()", "delete()", "count()"],
            answer: "filter()"
        },
        {
            question: "8. What does get() return when exactly one matching record exists?",
            options: ["A list", "A QuerySet", "A model instance", "A dictionary"],
            answer: "A model instance"
        },
        {
            question: "9. Which ORM method creates and saves a new database record?",
            options: ["filter()", "create()", "all()", "exclude()"],
            answer: "create()"
        },
        {
            question: "10. Which method excludes records matching a condition?",
            options: ["exclude()", "remove()", "skip()", "ignore()"],
            answer: "exclude()"
        },
        {
            question: "11. What is a ModelForm used for?",
            options: [
                "Creating forms from Django models",
                "Creating URL patterns",
                "Managing static files",
                "Starting a server"
            ],
            answer: "Creating forms from Django models"
        },
        {
            question: "12. Which method validates a Django form?",
            options: ["save()", "is_valid()", "clean()", "validate_form()"],
            answer: "is_valid()"
        },
        {
            question: "13. Which attribute specifies model fields in a ModelForm?",
            options: ["fields", "columns", "attributes", "variables"],
            answer: "fields"
        },
        {
            question: "14. What is a Class-Based View (CBV)?",
            options: [
                "A view written using a Python class",
                "A database table",
                "A template file",
                "A URL configuration"
            ],
            answer: "A view written using a Python class"
        },
        {
            question: "15. Which method commonly handles GET requests in a class-based view?",
            options: ["get()", "fetch()", "retrieve()", "read()"],
            answer: "get()"
        },
        {
            question: "16. Which Django class displays a list of objects?",
            options: ["DetailView", "ListView", "CreateView", "DeleteView"],
            answer: "ListView"
        },
        {
            question: "17. Which Django class displays one object's details?",
            options: ["ListView", "DetailView", "FormView", "TemplateView"],
            answer: "DetailView"
        },
        {
            question: "18. Which template tag is used to include another template?",
            options: ["{% extends %}", "{% include %}", "{% block %}", "{% load %}"],
            answer: "{% include %}"
        },
        {
            question: "19. Which template tag is used for template inheritance?",
            options: ["{% extends %}", "{% include %}", "{% for %}", "{% if %}"],
            answer: "{% extends %}"
        },
        {
            question: "20. Which Django component manages user authentication?",
            options: ["django.contrib.auth", "django.contrib.staticfiles", "django.urls", "django.template"],
            answer: "django.contrib.auth"
        },
        {
            question: "21. Which decorator restricts a view to authenticated users?",
            options: ["@login_required", "@staff_member", "@auth_only", "@user_required"],
            answer: "@login_required"
        },
        {
            question: "22. What is a Django session commonly used for?",
            options: [
                "Storing user-specific data across requests",
                "Creating database tables",
                "Defining URL patterns",
                "Loading CSS files"
            ],
            answer: "Storing user-specific data across requests"
        },
        {
            question: "23. Which Django framework component provides temporary messages to users?",
            options: ["Messages framework", "ORM", "Admin panel", "Static files"],
            answer: "Messages framework"
        },
        {
            question: "24. Which Django REST Framework class is commonly used to convert model instances into JSON-compatible data?",
            options: ["Serializer", "Template", "Middleware", "ModelForm"],
            answer: "Serializer"
        },
        {
            question: "25. Which HTTP method is commonly used to update an existing resource completely?",
            options: ["GET", "POST", "PUT", "DELETE"],
            answer: "PUT"
        },
        {
            question: "26. Which HTTP status code represents a successful resource creation?",
            options: ["200", "201", "400", "404"],
            answer: "201"
        },
        {
            question: "27. What is pagination used for in Django applications?",
            options: [
                "Displaying records across multiple pages",
                "Deleting database records",
                "Creating user accounts",
                "Connecting URL patterns"
            ],
            answer: "Displaying records across multiple pages"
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
                    level: "Intermediate",
                    quiz_name: "Django Intermediate Quiz",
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
                        navigate("/learning/django/intermediate")
                    }
                >
                    Back to Lessons
                </button>
            </nav>

            <div className="course-content">
                {!finished ? (
                    <div className="level-card">
                        <h1>Django Intermediate Quiz 📝</h1>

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
                            Percentage:{" "}
                            {Math.round(
                                (score / questions.length) * 100
                            )}%
                        </h3>

                        <p>
                            {score >= 22
                                ? "Excellent work! Keep learning. 🌟"
                                : score >= 14
                                ? "Good effort! Revise the topics and try again. 👍"
                                : "Keep practising. You can improve! 💪"}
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
                                navigate("/learning/django/intermediate")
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

export default DjangoIntermediateQuiz;
