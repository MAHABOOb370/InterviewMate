
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const questions = [
    {
        question: "What is a closure in JavaScript?",
        options: [
            "A function that stops execution",
            "A function that remembers variables from its outer scope",
            "A method used to close objects",
            "A function without parameters"
        ],
        answer: 1,
        explanation: "A closure is created when a function retains access to variables from its lexical scope, even after the outer function has finished executing."
    },
    {
        question: "What is lexical scope?",
        options: [
            "Scope determined by where a function is written",
            "Scope determined by where a function is called",
            "Global execution only",
            "Scope created only by loops"
        ],
        answer: 0,
        explanation: "Lexical scope means variable access is determined by the location where functions and blocks are defined in the source code."
    },
    {
        question: "What will a closure allow a function to do?",
        options: [
            "Access only global variables",
            "Access variables from its outer function even after it returns",
            "Delete variables automatically",
            "Execute without a call"
        ],
        answer: 1,
        explanation: "Closures preserve access to their surrounding lexical environment after the outer function has returned."
    },
    {
        question: "What is an execution context in JavaScript?",
        options: [
            "A CSS rendering process",
            "An environment where JavaScript code is evaluated and executed",
            "A browser extension",
            "A database connection"
        ],
        answer: 1,
        explanation: "An execution context contains information required to execute code, including the variable environment and scope information."
    },
    {
        question: "Which phases are involved in creating an execution context?",
        options: [
            "Creation and execution",
            "Loading and styling",
            "Compilation and deletion",
            "Opening and closing"
        ],
        answer: 0,
        explanation: "JavaScript execution contexts generally go through a creation phase and an execution phase."
    },
    {
        question: "What is the call stack used for?",
        options: [
            "Storing CSS styles",
            "Managing function execution contexts",
            "Saving API responses",
            "Creating HTML elements"
        ],
        answer: 1,
        explanation: "The call stack tracks function calls. A new execution context is pushed when a function is called and popped when it finishes."
    },
    {
        question: "What is the event loop responsible for?",
        options: [
            "Creating JavaScript variables",
            "Managing CSS animations",
            "Coordinating asynchronous callbacks with the call stack",
            "Deleting unused objects"
        ],
        answer: 2,
        explanation: "The event loop coordinates when queued asynchronous callbacks can run after the call stack becomes available."
    },
    {
        question: "Which queue has higher priority when processing Promise callbacks compared with timer callbacks?",
        options: [
            "Task queue",
            "Microtask queue",
            "Rendering queue",
            "Call stack"
        ],
        answer: 1,
        explanation: "Promise reactions are processed as microtasks. Microtasks are processed before the next task, such as a setTimeout callback."
    },
    {
        question: "What does the map() method return?",
        options: [
            "The original array only",
            "A new array containing transformed elements",
            "A boolean value",
            "A single accumulated value"
        ],
        answer: 1,
        explanation: "map() creates a new array by applying a callback function to each element of the original array."
    },
    {
        question: "What is function composition?",
        options: [
            "Combining functions so the output of one becomes the input of another",
            "Creating multiple global variables",
            "Removing function parameters",
            "Executing functions only once"
        ],
        answer: 0,
        explanation: "Function composition combines smaller functions to create a larger operation, passing the output of one function into another."
    },
    {
        question: "What is a pure function?",
        options: [
            "A function that modifies global variables",
            "A function that always returns undefined",
            "A function that gives the same output for the same input without side effects",
            "A function that uses only loops"
        ],
        answer: 2,
        explanation: "A pure function consistently returns the same result for the same inputs and does not produce observable side effects."
    },
    {
        question: "What does immutability mean in JavaScript?",
        options: [
            "Changing the original object directly",
            "Avoiding direct modification of existing data",
            "Deleting all object properties",
            "Making every variable global"
        ],
        answer: 1,
        explanation: "Immutability means creating updated copies instead of directly modifying existing data structures."
    },
    {
        question: "What is a prototype in JavaScript?",
        options: [
            "A special CSS property",
            "An object from which another object can inherit properties and methods",
            "A type of loop",
            "A function parameter"
        ],
        answer: 1,
        explanation: "A prototype is an object that JavaScript uses for inheritance and property lookup."
    },
    {
        question: "What is the prototype chain?",
        options: [
            "A sequence of connected functions",
            "A sequence of objects JavaScript searches during property lookup",
            "A list of HTML elements",
            "A collection of promises"
        ],
        answer: 1,
        explanation: "When a property is not found on an object, JavaScript searches its prototype and continues up the prototype chain."
    },
    {
        question: "Which method can be used to create an object with a specified prototype?",
        options: [
            "Object.create()",
            "Array.create()",
            "Function.prototype()",
            "Object.make()"
        ],
        answer: 0,
        explanation: "Object.create() creates a new object using the specified object as its prototype."
    },
    {
        question: "What does the instanceof operator check?",
        options: [
            "Whether a variable is undefined",
            "Whether an object's prototype chain contains a constructor's prototype",
            "Whether two strings are equal",
            "Whether a function is asynchronous"
        ],
        answer: 1,
        explanation: "instanceof checks whether a constructor's prototype property appears in the prototype chain of an object."
    },
    {
        question: "What does Promise.all() do?",
        options: [
            "Runs promises one by one",
            "Waits for all promises to fulfill or rejects when one rejects",
            "Cancels every promise",
            "Returns only the first promise"
        ],
        answer: 1,
        explanation: "Promise.all() fulfills with an array of results when all input promises fulfill. It rejects if any input promise rejects."
    },
    {
        question: "What is the main difference between Promise.all() and Promise.allSettled()?",
        options: [
            "Both behave exactly the same",
            "Promise.allSettled() waits for every promise to settle, regardless of outcome",
            "Promise.all() only works with strings",
            "Promise.allSettled() cancels rejected promises"
        ],
        answer: 1,
        explanation: "Promise.allSettled() waits for every promise and returns each result with its status, whether fulfilled or rejected."
    },
    {
        question: "What does Promise.race() return?",
        options: [
            "The result of every promise",
            "The result of the first promise to settle",
            "Only rejected promises",
            "An array of all promises"
        ],
        answer: 1,
        explanation: "Promise.race() settles with the outcome of the first input promise that settles."
    },
    {
        question: "What happens when an async function returns a normal value?",
        options: [
            "It returns undefined",
            "It automatically returns a Promise fulfilled with that value",
            "It throws an error",
            "It returns an array"
        ],
        answer: 1,
        explanation: "An async function always returns a Promise. A normal returned value becomes the fulfillment value of that Promise."
    },
    {
        question: "What does await do inside an async function?",
        options: [
            "Stops the entire JavaScript application",
            "Pauses the async function until the awaited Promise settles",
            "Deletes the Promise",
            "Converts JavaScript into CSS"
        ],
        answer: 1,
        explanation: "await suspends the execution of the surrounding async function until the awaited value settles, without blocking the JavaScript thread."
    },
    {
        question: "What is the purpose of Promise chaining?",
        options: [
            "To connect asynchronous operations in sequence",
            "To create CSS selectors",
            "To remove function scopes",
            "To declare global variables"
        ],
        answer: 0,
        explanation: "Promise chaining allows the result of one asynchronous operation to be passed to the next using then()."
    },
    {
        question: "What is the purpose of JavaScript modules?",
        options: [
            "To organize code into reusable and separate files",
            "To replace HTML",
            "To remove all functions",
            "To prevent variable declarations"
        ],
        answer: 0,
        explanation: "Modules help organize code into separate files and allow functionality to be shared through import and export."
    },
    {
        question: "What is the difference between named exports and default exports?",
        options: [
            "There is no difference",
            "Named exports allow multiple exports; a module can have one default export",
            "Default exports only work with CSS",
            "Named exports cannot be imported"
        ],
        answer: 1,
        explanation: "A module can have multiple named exports but only one default export. Their import syntax is different."
    },
    {
        question: "What is the Singleton design pattern?",
        options: [
            "A pattern that creates a new instance every time",
            "A pattern that ensures a class or object has only one instance",
            "A pattern used only for arrays",
            "A pattern that removes constructors"
        ],
        answer: 1,
        explanation: "The Singleton pattern restricts a class or object to a single shared instance."
    }
];

function JavaScriptAdvancedQuiz() {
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
                    level: "Advanced",
                    quiz_name: "JavaScript Advanced Quiz",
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
                "Error saving Advanced quiz:",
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
                        navigate("/learning/javascript/advanced")
                    }
                >
                    Back to Advanced Course
                </button>
            </nav>

            <main className="course-content">
                <div className="course-header">
                    <span className="beginner-tag">
                        JAVASCRIPT ADVANCED
                    </span>

                    <h1>JavaScript Advanced Quiz</h1>

                    <p>
                        Test your knowledge of closures, execution context,
                        event loop, functional programming, prototypes,
                        promises, async/await, and design patterns.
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
                            You must answer all {questions.length} questions before submitting.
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
                                🎉 Congratulations! You passed the Advanced quiz.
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
                                    navigate("/learning/javascript/advanced")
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

export default JavaScriptAdvancedQuiz;
