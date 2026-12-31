
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const questions = [
    // Topic 1: Advanced Data Structures
    {
        topic: "Advanced Data Structures",
        question: "Which principle does a stack follow?",
        options: ["FIFO", "LIFO", "Random Order", "Sorted Order"],
        answer: "LIFO",
        explanation: "A stack follows Last In, First Out. The last element added is removed first."
    },
    {
        topic: "Advanced Data Structures",
        question: "Which Python module provides deque?",
        options: ["heapq", "collections", "itertools", "queue"],
        answer: "collections",
        explanation: "The collections module provides deque, which supports efficient insertion and removal at both ends."
    },
    {
        topic: "Advanced Data Structures",
        question: "Which function converts a list into a heap in place?",
        options: ["heapq.push()", "heapq.sort()", "heapq.heapify()", "heapq.create()"],
        answer: "heapq.heapify()",
        explanation: "heapq.heapify() transforms a list into a min-heap in place."
    },

    // Topic 2: Decorators
    {
        topic: "Decorators",
        question: "What is the main purpose of a Python decorator?",
        options: [
            "Delete a function",
            "Extend function behavior",
            "Create a database",
            "Stop program execution"
        ],
        answer: "Extend function behavior",
        explanation: "Decorators add or modify functionality without changing the original function's code."
    },
    {
        topic: "Decorators",
        question: "Which symbol is used to apply a decorator?",
        options: ["#", "@", "$", "&"],
        answer: "@",
        explanation: "Python uses the @decorator_name syntax to apply a decorator."
    },
    {
        topic: "Decorators",
        question: "Which function from functools preserves the original function's metadata?",
        options: ["wraps()", "reduce()", "partial()", "cache()"],
        answer: "wraps()",
        explanation: "functools.wraps preserves metadata such as the original function's name and documentation."
    },

    // Topic 3: Generators and Iterators
    {
        topic: "Generators and Iterators",
        question: "Which brackets are used to create a generator expression?",
        options: ["[]", "{}", "()", "<>"],
        answer: "()",
        explanation: "Generator expressions use parentheses and produce values on demand."
    },
    {
        topic: "Generators and Iterators",
        question: "What is lazy evaluation?",
        options: [
            "Calculating all values immediately",
            "Calculating values only when needed",
            "Deleting unused values",
            "Sorting values automatically"
        ],
        answer: "Calculating values only when needed",
        explanation: "Lazy evaluation delays computation until a value is requested."
    },
    {
        topic: "Generators and Iterators",
        question: "What does yield from do?",
        options: [
            "Deletes a generator",
            "Delegates value production to another iterable",
            "Stops Python execution",
            "Creates a new class"
        ],
        answer: "Delegates value production to another iterable",
        explanation: "yield from delegates producing values to another iterable or generator."
    },

    // Topic 4: Context Managers
    {
        topic: "Context Managers",
        question: "Which statement is commonly used with a context manager?",
        options: ["if", "with", "switch", "break"],
        answer: "with",
        explanation: "The with statement manages entering and leaving a context."
    },
    {
        topic: "Context Managers",
        question: "Which method runs when entering a class-based context manager?",
        options: ["__init__()", "__enter__()", "__exit__()", "__start__()"],
        answer: "__enter__()",
        explanation: "__enter__() is called when execution enters the with block."
    },
    {
        topic: "Context Managers",
        question: "Which module provides the contextmanager decorator?",
        options: ["contextlib", "collections", "functools", "itertools"],
        answer: "contextlib",
        explanation: "The contextlib module provides contextmanager for creating context managers using generators."
    },

    // Topic 5: Advanced OOP Concepts
    {
        topic: "Advanced OOP Concepts",
        question: "Which decorator creates a class method?",
        options: ["@staticmethod", "@classmethod", "@property", "@abstractmethod"],
        answer: "@classmethod",
        explanation: "@classmethod makes the class itself the first argument, conventionally named cls."
    },
    {
        topic: "Advanced OOP Concepts",
        question: "Which function provides access to parent class methods?",
        options: ["parent()", "super()", "base()", "self()"],
        answer: "super()",
        explanation: "super() provides access to methods from a parent class."
    },
    {
        topic: "Advanced OOP Concepts",
        question: "What is method overriding?",
        options: [
            "Deleting a method",
            "Redefining an inherited method in a child class",
            "Creating a variable",
            "Importing a module"
        ],
        answer: "Redefining an inherited method in a child class",
        explanation: "Method overriding allows a child class to provide its own implementation of an inherited method."
    },

    // Topic 6: Regular Expressions
    {
        topic: "Regular Expressions",
        question: "Which Python module supports regular expressions?",
        options: ["math", "re", "os", "json"],
        answer: "re",
        explanation: "Python's re module provides regular expression operations."
    },
    {
        topic: "Regular Expressions",
        question: "Which regular expression pattern matches digits?",
        options: ["\\w", "\\s", "\\d", "\\a"],
        answer: "\\d",
        explanation: "\\d matches a digit character from 0 to 9."
    },
    {
        topic: "Regular Expressions",
        question: "Which function returns all non-overlapping matches?",
        options: ["findall()", "replace()", "matchall()", "splitall()"],
        answer: "findall()",
        explanation: "re.findall() returns all non-overlapping matches as a list."
    },

    // Topic 7: Multithreading and Multiprocessing
    {
        topic: "Multithreading and Multiprocessing",
        question: "Which Python module provides the Thread class?",
        options: ["multiprocessing", "threading", "random", "re"],
        answer: "threading",
        explanation: "The threading module provides the Thread class for creating threads."
    },
    {
        topic: "Multithreading and Multiprocessing",
        question: "Which approach uses separate processes?",
        options: [
            "Multithreading",
            "Multiprocessing",
            "Decorators",
            "Generators"
        ],
        answer: "Multiprocessing",
        explanation: "Multiprocessing runs tasks in separate processes with separate memory spaces."
    },
    {
        topic: "Multithreading and Multiprocessing",
        question: "What does join() do when called on a thread?",
        options: [
            "Starts the thread",
            "Waits for the thread to finish",
            "Deletes the thread",
            "Creates a new thread"
        ],
        answer: "Waits for the thread to finish",
        explanation: "join() blocks the calling thread until the target thread completes."
    },

    // Topic 8: Working with APIs and JSON
    {
        topic: "Working with APIs and JSON",
        question: "Which HTTP method is commonly used to retrieve data?",
        options: ["POST", "GET", "DELETE", "PATCH"],
        answer: "GET",
        explanation: "GET is commonly used to retrieve resources from a server."
    },
    {
        topic: "Working with APIs and JSON",
        question: "Which function converts Python data into a JSON string?",
        options: [
            "json.loads()",
            "json.dumps()",
            "json.read()",
            "json.convert()"
        ],
        answer: "json.dumps()",
        explanation: "json.dumps() serializes a Python object into a JSON-formatted string."
    },
    {
        topic: "Working with APIs and JSON",
        question: "Which function converts JSON text into a Python object?",
        options: [
            "json.loads()",
            "json.dumps()",
            "json.write()",
            "json.stringify()"
        ],
        answer: "json.loads()",
        explanation: "json.loads() parses JSON text into a Python object such as a dictionary or list."
    },

    // Topic 9: Python Best Practices and Optimization
    {
        topic: "Python Best Practices and Optimization",
        question: "What is PEP 8?",
        options: [
            "A database",
            "Python's style guide",
            "A web framework",
            "A compiler"
        ],
        answer: "Python's style guide",
        explanation: "PEP 8 provides recommendations for writing consistent and readable Python code."
    },
    {
        topic: "Python Best Practices and Optimization",
        question: "Why is code profiling useful?",
        options: [
            "To find performance bottlenecks",
            "To delete functions",
            "To create databases",
            "To install Python"
        ],
        answer: "To find performance bottlenecks",
        explanation: "Profiling helps identify which parts of a program consume the most execution time."
    },
    {
        topic: "Python Best Practices and Optimization",
        question: "What is the purpose of a docstring?",
        options: [
            "Delete variables",
            "Document code",
            "Start a thread",
            "Import a module"
        ],
        answer: "Document code",
        explanation: "A docstring describes the purpose and usage of a function, class or module."
    }
];

function PythonAdvancedQuiz() {
    const navigate = useNavigate();

    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedAnswers, setSelectedAnswers] = useState({});
    const [submitted, setSubmitted] = useState(false);
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);
    const [saveError, setSaveError] = useState("");

    const question = questions[currentQuestion];

    const score = questions.filter(
        (item, index) => selectedAnswers[index] === item.answer
    ).length;

    const percentage = Math.round(
        (score / questions.length) * 100
    );

    const answeredCount = Object.keys(selectedAnswers).length;

    const selectAnswer = (option) => {
        if (submitted) return;

        setSelectedAnswers(previous => ({
            ...previous,
            [currentQuestion]: option
        }));
    };

    const saveQuizResult = async () => {
        const token = localStorage.getItem("accessToken");

        if (!token) {
            setSaveError("Please login to save your quiz result.");
            return;
        }

        try {
            setSaving(true);
            setSaveError("");

            await API.post(
                "learning/quizzes/",
                {
                    subject: "Python",
                    level: "Advanced",
                    quiz_name: "Python Advanced Practice Quiz",
                    score,
                    total_questions: questions.length,
                    percentage
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setSaved(true);

        } catch (error) {
            console.error(
                "Error saving Python Advanced quiz:",
                error.response?.data || error.message
            );

            setSaveError(
                "Your score was calculated, but the result could not be saved. Please try again."
            );

        } finally {
            setSaving(false);
        }
    };

    const submitQuiz = async () => {
        if (answeredCount !== questions.length || submitted || saving) {
            return;
        }

        setSubmitted(true);
        await saveQuizResult();
    };

    const nextQuestion = () => {
        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(previous => previous + 1);
        }
    };

    const previousQuestion = () => {
        if (currentQuestion > 0) {
            setCurrentQuestion(previous => previous - 1);
        }
    };

    const retakeQuiz = () => {
        setCurrentQuestion(0);
        setSelectedAnswers({});
        setSubmitted(false);
        setSaving(false);
        setSaved(false);
        setSaveError("");
    };

    return (
        <div className="beginner-container">

            {/* Navbar */}
            <nav className="beginner-navbar">
                <h2>InterviewMate</h2>

                <button
                    onClick={() => navigate("/learning/python/advanced")}
                >
                    Back to Advanced Lessons
                </button>
            </nav>

            {/* Header */}
            <div className="beginner-header">
                <div>
                    <span className="beginner-tag">
                        PYTHON LEARNING PATH
                    </span>

                    <h1>Python Advanced Practice Quiz 🐍</h1>

                    <p>
                        Test your knowledge of advanced Python concepts
                        with 27 multiple-choice questions.
                    </p>
                </div>

                <div className="beginner-progress">
                    <h3>{answeredCount} / {questions.length} Answered</h3>

                    <div className="beginner-progress-track">
                        <div
                            className="beginner-progress-fill"
                            style={{
                                width: `${(answeredCount / questions.length) * 100}%`
                            }}
                        />
                    </div>

                    <small>
                        Passing score: 70%
                    </small>
                </div>
            </div>

            {/* Quiz */}
            <main className="beginner-lesson">

                {!submitted ? (
                    <>
                        <div className="lesson-section">

                            <span className="lesson-label">
                                QUESTION {currentQuestion + 1} OF {questions.length}
                            </span>

                            <h2>{question.topic}</h2>

                            <h3 style={{ marginTop: "20px" }}>
                                {currentQuestion + 1}. {question.question}
                            </h3>

                            <div style={{ marginTop: "20px" }}>
                                {question.options.map((option, index) => {
                                    const isSelected =
                                        selectedAnswers[currentQuestion] === option;

                                    return (
                                        <label
                                            key={index}
                                            style={{
                                                display: "block",
                                                padding: "15px",
                                                marginBottom: "12px",
                                                borderRadius: "10px",
                                                border: isSelected
                                                    ? "2px solid #818cf8"
                                                    : "1px solid #334155",
                                                background: isSelected
                                                    ? "#3730a3"
                                                    : "#172238",
                                                cursor: "pointer"
                                            }}
                                        >
                                            <input
                                                type="radio"
                                                name={`question-${currentQuestion}`}
                                                checked={isSelected}
                                                onChange={() => selectAnswer(option)}
                                            />

                                            {" "}
                                            <strong>
                                                {String.fromCharCode(65 + index)}.
                                            </strong>{" "}
                                            {option}
                                        </label>
                                    );
                                })}
                            </div>

                        </div>

                        {/* Navigation */}
                        <div className="lesson-actions">

                            <button
                                className="previous-btn"
                                onClick={previousQuestion}
                                disabled={currentQuestion === 0}
                            >
                                ← Previous
                            </button>

                            {currentQuestion < questions.length - 1 ? (
                                <button
                                    className="next-btn"
                                    onClick={nextQuestion}
                                    disabled={
                                        selectedAnswers[currentQuestion] === undefined
                                    }
                                >
                                    Next Question →
                                </button>
                            ) : (
                                <button
                                    className="complete-btn"
                                    onClick={submitQuiz}
                                    disabled={
                                        answeredCount !== questions.length || saving
                                    }
                                >
                                    Submit Quiz
                                </button>
                            )}

                        </div>

                        <p style={{ marginTop: "20px", textAlign: "center" }}>
                            {answeredCount === questions.length
                                ? "All questions answered. You can submit your quiz."
                                : `Please answer all ${questions.length} questions before submitting.`}
                        </p>
                    </>
                ) : (
                    /* Result */
                    <div className="lesson-section">

                        <h1>🎉 Python Advanced Quiz Result</h1>

                        <h2 style={{ marginTop: "25px" }}>
                            Your Score: {score} / {questions.length}
                        </h2>

                        <h2>Percentage: {percentage}%</h2>

                        <div className="beginner-progress-track">
                            <div
                                className="beginner-progress-fill"
                                style={{ width: `${percentage}%` }}
                            />
                        </div>

                        {percentage >= 70 ? (
                            <h3 style={{ color: "#22c55e", marginTop: "20px" }}>
                                ✓ Congratulations! You passed the quiz.
                            </h3>
                        ) : (
                            <h3 style={{ color: "#f59e0b", marginTop: "20px" }}>
                                Keep practising! You need at least 70% to pass.
                            </h3>
                        )}

                        {saving && (
                            <p>Saving your quiz result...</p>
                        )}

                        {saved && (
                            <p style={{ color: "#22c55e", marginTop: "15px" }}>
                                ✓ Your quiz result has been saved successfully!
                            </p>
                        )}

                        {saveError && (
                            <div style={{ marginTop: "15px" }}>
                                <p style={{ color: "#ef4444" }}>
                                    {saveError}
                                </p>

                                <button
                                    onClick={saveQuizResult}
                                    disabled={saving}
                                >
                                    {saving ? "Saving..." : "Retry Saving Result"}
                                </button>
                            </div>
                        )}

                        <div style={{ marginTop: "30px" }}>
                            <h2>Review Your Answers</h2>

                            {questions.map((item, index) => {
                                const isCorrect =
                                    selectedAnswers[index] === item.answer;

                                return (
                                    <div
                                        key={index}
                                        style={{
                                            padding: "18px",
                                            marginTop: "15px",
                                            borderRadius: "10px",
                                            border: "1px solid #334155",
                                            background: "#172238"
                                        }}
                                    >
                                        <h3>
                                            {index + 1}. {item.question}
                                        </h3>

                                        <p style={{ marginTop: "10px" }}>
                                            Your Answer:{" "}
                                            <strong
                                                style={{
                                                    color: isCorrect
                                                        ? "#22c55e"
                                                        : "#ef4444"
                                                }}
                                            >
                                                {selectedAnswers[index]}
                                            </strong>
                                        </p>

                                        {!isCorrect && (
                                            <p>
                                                Correct Answer:{" "}
                                                <strong style={{ color: "#22c55e" }}>
                                                    {item.answer}
                                                </strong>
                                            </p>
                                        )}

                                        <p style={{ marginTop: "10px" }}>
                                            <strong>Explanation:</strong>{" "}
                                            {item.explanation}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="lesson-actions">
                            <button
                                className="previous-btn"
                                onClick={() => navigate("/learning/python/advanced")}
                            >
                                Back to Lessons
                            </button>

                            <button
                                className="complete-btn"
                                onClick={retakeQuiz}
                                disabled={saving}
                            >
                                ↻ Retake Quiz
                            </button>
                        </div>

                    </div>
                )}

            </main>
        </div>
    );
}

export default PythonAdvancedQuiz;
