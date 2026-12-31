
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const questions = [
    {
        question: "Which syntax creates an arrow function?",
        options: ["function =>", "=>", "->", "::"],
        answer: 1,
        explanation: "Arrow functions use the => operator."
    },
    {
        question: "What is a callback function?",
        options: [
            "A function passed as an argument to another function",
            "A function without parameters",
            "A function that runs only once",
            "A function used only in loops"
        ],
        answer: 0,
        explanation: "A callback is a function passed to another function to be executed later or at a particular point."
    },
    {
        question: "What does a default parameter provide?",
        options: [
            "A random value",
            "A fallback value when an argument is missing or undefined",
            "A global variable",
            "A return statement"
        ],
        answer: 1,
        explanation: "Default parameters provide fallback values when an argument is missing or undefined."
    },
    {
        question: "Which array method creates a new array by transforming each element?",
        options: ["filter()", "reduce()", "map()", "find()"],
        answer: 2,
        explanation: "map() applies a callback to every element and returns a new array."
    },
    {
        question: "Which method selects array elements that satisfy a condition?",
        options: ["filter()", "map()", "push()", "pop()"],
        answer: 0,
        explanation: "filter() returns a new array containing elements that pass the condition."
    },
    {
        question: "Which method is commonly used to calculate the total of an array?",
        options: ["find()", "reduce()", "some()", "shift()"],
        answer: 1,
        explanation: "reduce() combines array elements into one accumulated result."
    },
    {
        question: "What does forEach() return?",
        options: [
            "A new array",
            "The first element",
            "undefined",
            "A boolean"
        ],
        answer: 2,
        explanation: "forEach() returns undefined. It is used to perform an action for each element."
    },
    {
        question: "Which method returns the first element that matches a condition?",
        options: ["find()", "map()", "reduce()", "sort()"],
        answer: 0,
        explanation: "find() returns the first matching element, or undefined if none is found."
    },
    {
        question: "What is object destructuring used for?",
        options: [
            "Deleting an object",
            "Extracting properties into variables",
            "Sorting object properties",
            "Creating a loop"
        ],
        answer: 1,
        explanation: "Object destructuring extracts properties from an object into variables."
    },
    {
        question: "Which syntax represents the spread operator?",
        options: ["...", "===", "&&", "=>"],
        answer: 0,
        explanation: "Three dots (...) represent spread syntax."
    },
    {
        question: "How do you access a nested object property?",
        options: [
            "student->address",
            "student.address.city",
            "student/address/city",
            "student:address:city"
        ],
        answer: 1,
        explanation: "Dot notation can be chained to access nested object properties."
    },
    {
        question: "What does DOM stand for?",
        options: [
            "Data Object Management",
            "Document Object Model",
            "Digital Output Method",
            "Document Oriented Module"
        ],
        answer: 1,
        explanation: "DOM stands for Document Object Model."
    },
    {
        question: "Which method selects the first element matching a CSS selector?",
        options: [
            "getElementById()",
            "querySelector()",
            "querySelectorAll()",
            "createElement()"
        ],
        answer: 1,
        explanation: "querySelector() returns the first element matching a CSS selector."
    },
    {
        question: "Which method registers an event handler?",
        options: [
            "addEventListener()",
            "appendChild()",
            "getElementById()",
            "map()"
        ],
        answer: 0,
        explanation: "addEventListener() registers a callback for an event."
    },
    {
        question: "Which property updates the text content of an HTML element?",
        options: ["innerStyle", "textContent", "classList", "src"],
        answer: 1,
        explanation: "textContent reads or updates the text content of an element."
    },
    {
        question: "Which characters are used for template literals?",
        options: [
            "Single quotes",
            "Double quotes",
            "Backticks",
            "Parentheses"
        ],
        answer: 2,
        explanation: "Template literals use backticks and support embedded expressions."
    },
    {
        question: "What does a rest parameter do?",
        options: [
            "Expands an array",
            "Collects multiple function arguments into an array",
            "Deletes an object",
            "Stops a function"
        ],
        answer: 1,
        explanation: "Rest parameters collect remaining function arguments into an array."
    },
    {
        question: "What is the difference between spread and rest syntax?",
        options: [
            "There is no difference",
            "Spread expands values; rest collects values",
            "Spread creates functions; rest creates objects",
            "Rest only works with strings"
        ],
        answer: 1,
        explanation: "Spread expands an iterable or object properties. Rest collects multiple values into an array or object."
    },
    {
        question: "How many main states does a JavaScript Promise have?",
        options: ["One", "Two", "Three", "Four"],
        answer: 2,
        explanation: "A Promise has three states: pending, fulfilled, and rejected."
    },
    {
        question: "Which method handles a rejected Promise?",
        options: ["then()", "catch()", "map()", "forEach()"],
        answer: 1,
        explanation: "catch() handles promise rejection."
    },
    {
        question: "Which Promise method runs after it settles, regardless of the outcome?",
        options: ["finally()", "filter()", "reduce()", "push()"],
        answer: 0,
        explanation: "finally() runs after a promise settles, whether fulfilled or rejected."
    },
    {
        question: "Which keyword declares an asynchronous function?",
        options: ["await", "async", "promise", "fetch"],
        answer: 1,
        explanation: "The async keyword declares an asynchronous function."
    },
    {
        question: "What does fetch() return?",
        options: [
            "An array",
            "A string",
            "A Promise",
            "A boolean"
        ],
        answer: 2,
        explanation: "fetch() returns a Promise that resolves to a Response object."
    },
    {
        question: "Why should response.ok be checked after fetch()?",
        options: [
            "To convert CSS",
            "To detect HTTP error status responses",
            "To create an array",
            "To stop JavaScript"
        ],
        answer: 1,
        explanation: "fetch() does not automatically reject for HTTP errors such as 404. Check response.ok."
    },
    {
        question: "Which method parses a JSON response body?",
        options: [
            "response.textContent()",
            "response.json()",
            "response.parse()",
            "response.convert()"
        ],
        answer: 1,
        explanation: "response.json() reads and parses the response body as JSON and returns a Promise."
    },
    {
        question: "Which block is commonly used to handle errors with async/await?",
        options: [
            "if...else",
            "try...catch",
            "switch",
            "for...of"
        ],
        answer: 1,
        explanation: "try...catch handles errors and rejected promises when using async/await."
    }
];

function JavaScriptIntermediateQuiz() {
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

    const passed = percentage >= 70;

    const selectAnswer = answerIndex => {
        if (submitted) return;

        setSelectedAnswers(previous => ({
            ...previous,
            [currentQuestion]: answerIndex
        }));
    };

    const saveQuizResult = async () => {
        if (saving || saved) return;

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
                    subject: "JavaScript",
                    level: "Intermediate",
                    quiz_name: "JavaScript Intermediate Quiz",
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
                "Error saving Intermediate quiz:",
                error.response?.data || error.message
            );

            setSaveError(
                error.response?.data?.detail ||
                "Unable to save quiz result. Please try again."
            );
        } finally {
            setSaving(false);
        }
    };

    const submitQuiz = async () => {
        if (
            Object.keys(selectedAnswers).length !== questions.length ||
            submitted
        ) return;

        setSubmitted(true);
        await saveQuizResult();
    };

    const retrySave = async () => {
        if (!saving && !saved) {
            await saveQuizResult();
        }
    };

    const restartQuiz = () => {
        setCurrentQuestion(0);
        setSelectedAnswers({});
        setSubmitted(false);
        setSaving(false);
        setSaved(false);
        setSaveError("");
    };

    const progress = Math.round(
        (Object.keys(selectedAnswers).length / questions.length) * 100
    );

    return (
        <div className="course-container">
            <nav className="course-navbar">
                <h2>InterviewMate</h2>

                <button
                    onClick={() =>
                        navigate("/learning/javascript/intermediate")
                    }
                >
                    Back to Intermediate Course
                </button>
            </nav>

            <main className="course-content">
                <div className="course-header">
                    <span className="beginner-tag">
                        JAVASCRIPT INTERMEDIATE
                    </span>

                    <h1>JavaScript Intermediate Quiz</h1>

                    <p>
                        Test your knowledge of functions, array methods,
                        objects, DOM, ES6, promises, and async/await.
                    </p>
                </div>

                {!submitted ? (
                    <div className="level-card">
                        <div className="quiz-top-info">
                            <span>
                                Question {currentQuestion + 1} of {questions.length}
                            </span>

                            <span>
                                {Object.keys(selectedAnswers).length} answered
                            </span>
                        </div>

                        <div className="quiz-progress">
                            <div
                                className="quiz-progress-fill"
                                style={{ width: `${progress}%` }}
                            />
                        </div>

                        <h2>
                            {currentQuestion + 1}. {question.question}
                        </h2>

                        <div className="quiz-options">
                            {question.options.map((option, index) => (
                                <label
                                    key={index}
                                    className={`quiz-option ${
                                        selectedAnswers[currentQuestion] === index
                                            ? "selected"
                                            : ""
                                    }`}
                                >
                                    <input
                                        type="radio"
                                        name={`question-${currentQuestion}`}
                                        checked={
                                            selectedAnswers[currentQuestion] === index
                                        }
                                        onChange={() => selectAnswer(index)}
                                    />

                                    <span>
                                        {String.fromCharCode(65 + index)}. {option}
                                    </span>
                                </label>
                            ))}
                        </div>

                        <div className="quiz-navigation">
                            <button
                                className="previous-btn"
                                disabled={currentQuestion === 0}
                                onClick={() =>
                                    setCurrentQuestion(previous => previous - 1)
                                }
                            >
                                Previous
                            </button>

                            {currentQuestion < questions.length - 1 ? (
                                <button
                                    className="next-btn"
                                    disabled={
                                        selectedAnswers[currentQuestion] === undefined
                                    }
                                    onClick={() =>
                                        setCurrentQuestion(previous => previous + 1)
                                    }
                                >
                                    Next Question
                                </button>
                            ) : (
                                <button
                                    className="complete-btn"
                                    disabled={
                                        Object.keys(selectedAnswers).length !==
                                        questions.length
                                    }
                                    onClick={submitQuiz}
                                >
                                    Submit Quiz
                                </button>
                            )}
                        </div>

                        <p className="quiz-hint">
                            You must answer all 25 questions before submitting.
                            Passing score: 70%.
                        </p>
                    </div>
                ) : (
                    <div className="level-card quiz-result">
                        <h2>Quiz Completed!</h2>

                        <h1>{percentage}%</h1>

                        <h3>
                            Your Score: {score} / {questions.length}
                        </h3>

                        {passed ? (
                            <p className="correct-text">
                                🎉 Congratulations! You passed the Intermediate quiz.
                            </p>
                        ) : (
                            <p className="incorrect-text">
                                Keep practicing! You need at least 70% to pass.
                            </p>
                        )}

                        {saving && <p>Saving your quiz result...</p>}

                        {saved && (
                            <p className="correct-text">
                                ✓ Quiz result saved successfully.
                            </p>
                        )}

                        {saveError && (
                            <div>
                                <p className="incorrect-text">{saveError}</p>

                                <button
                                    className="complete-btn"
                                    onClick={retrySave}
                                    disabled={saving || saved}
                                >
                                    Retry Saving Result
                                </button>
                            </div>
                        )}

                        <div className="quiz-review">
                            <h2>Answer Review</h2>

                            {questions.map((item, index) => {
                                const correct =
                                    selectedAnswers[index] === item.answer;

                                return (
                                    <div
                                        className="knowledge-question"
                                        key={index}
                                    >
                                        <h3>
                                            {index + 1}. {item.question}
                                        </h3>

                                        <p>
                                            Your Answer:{" "}
                                            {item.options[selectedAnswers[index]]}
                                        </p>

                                        <p>
                                            Correct Answer:{" "}
                                            {item.options[item.answer]}
                                        </p>

                                        <p
                                            className={
                                                correct
                                                    ? "correct-text"
                                                    : "incorrect-text"
                                            }
                                        >
                                            {correct ? "✓ Correct" : "✗ Incorrect"}
                                        </p>

                                        <p>{item.explanation}</p>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="quiz-navigation">
                            <button
                                className="previous-btn"
                                onClick={restartQuiz}
                            >
                                Retake Quiz
                            </button>

                            <button
                                className="complete-btn"
                                onClick={() =>
                                    navigate("/learning/javascript/intermediate")
                                }
                            >
                                Back to Lessons
                            </button>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}

export default JavaScriptIntermediateQuiz;
