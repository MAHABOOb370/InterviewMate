
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function PythonIntermediateQuiz() {
    const navigate = useNavigate();

    const questions = [
        {
            question: "1. Which method converts a string to uppercase?",
            options: ["upper()", "uppercase()", "toUpper()", "capital()"],
            answer: "upper()"
        },
        {
            question: "2. Which method removes whitespace from both ends of a string?",
            options: ["remove()", "strip()", "trim()", "clean()"],
            answer: "strip()"
        },
        {
            question: "3. Which data structure stores key-value pairs?",
            options: ["List", "Tuple", "Dictionary", "Set"],
            answer: "Dictionary"
        },
        {
            question: "4. Which method adds an item to a set?",
            options: ["append()", "add()", "insert()", "extend()"],
            answer: "add()"
        },
        {
            question: "5. What does a set automatically remove?",
            options: ["Strings", "Duplicate values", "Numbers", "Variables"],
            answer: "Duplicate values"
        },
        {
            question: "6. What is the output of [x * 2 for x in [1, 2, 3]]?",
            options: ["[1, 2, 3]", "[2, 4, 6]", "[1, 4, 9]", "[2, 3, 4]"],
            answer: "[2, 4, 6]"
        },
        {
            question: "7. What is list comprehension used for?",
            options: [
                "Creating lists in a concise way",
                "Deleting dictionaries",
                "Defining classes",
                "Handling exceptions"
            ],
            answer: "Creating lists in a concise way"
        },
        {
            question: "8. Which keyword is used to create an anonymous function?",
            options: ["def", "lambda", "function", "return"],
            answer: "lambda"
        },
        {
            question: "9. What does the map() function do?",
            options: [
                "Deletes list items",
                "Applies a function to each item in an iterable",
                "Creates a class",
                "Handles errors"
            ],
            answer: "Applies a function to each item in an iterable"
        },
        {
            question: "10. Which keyword is used to import a module?",
            options: ["include", "using", "import", "module"],
            answer: "import"
        },
        {
            question: "11. Which file is commonly used to identify a Python package?",
            options: ["main.py", "__init__.py", "package.txt", "index.html"],
            answer: "__init__.py"
        },
        {
            question: "12. Which block handles an exception?",
            options: ["try", "except", "finally", "All of these"],
            answer: "except"
        },
        {
            question: "13. Which keyword is used to raise an exception manually?",
            options: ["throw", "error", "raise", "except"],
            answer: "raise"
        },
        {
            question: "14. Which mode opens a file for reading?",
            options: ["'w'", "'a'", "'r'", "'x'"],
            answer: "'r'"
        },
        {
            question: "15. Which method reads the complete content of a file?",
            options: ["read()", "readline()", "write()", "open()"],
            answer: "read()"
        },
        {
            question: "16. Which keyword is used to define a class?",
            options: ["object", "class", "struct", "define"],
            answer: "class"
        },
        {
            question: "17. What is the purpose of __init__()?",
            options: [
                "To delete an object",
                "To initialize an object",
                "To import a module",
                "To stop a loop"
            ],
            answer: "To initialize an object"
        },
        {
            question: "18. What does self represent in a class?",
            options: [
                "The current object instance",
                "The parent class",
                "A global variable",
                "A module"
            ],
            answer: "The current object instance"
        },
        {
            question: "19. What is inheritance in Python?",
            options: [
                "Creating a loop",
                "A class acquiring features from another class",
                "Deleting an object",
                "Importing a package"
            ],
            answer: "A class acquiring features from another class"
        },
        {
            question: "20. Which function returns an iterator from an iterable?",
            options: ["next()", "iter()", "range()", "list()"],
            answer: "iter()"
        },
        {
            question: "21. Which function retrieves the next item from an iterator?",
            options: ["next()", "get()", "fetch()", "item()"],
            answer: "next()"
        },
        {
            question: "22. Which keyword is used to produce a value from a generator?",
            options: ["return", "yield", "generate", "send"],
            answer: "yield"
        },
        {
            question: "23. What happens when a generator function is called?",
            options: [
                "It immediately returns a list",
                "It returns a generator object",
                "It creates a class",
                "It raises an error"
            ],
            answer: "It returns a generator object"
        },
        {
            question: "24. Which method converts a string into lowercase?",
            options: ["lower()", "small()", "case()", "down()"],
            answer: "lower()"
        },
        {
            question: "25. What is the output of len({'a': 1, 'b': 2})?",
            options: ["1", "2", "3", "Error"],
            answer: "2"
        },
        {
            question: "26. Which statement is used to handle code that may cause an exception?",
            options: ["if", "for", "try", "class"],
            answer: "try"
        },
        {
            question: "27. Which file mode adds content to the end of an existing file?",
            options: ["'r'", "'w'", "'a'", "'x'"],
            answer: "'a'"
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
                    subject: "Python",
                    level: "Intermediate",
                    quiz_name: "Python Intermediate Quiz",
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
                        navigate("/learning/python/intermediate")
                    }
                >
                    Back to Lessons
                </button>
            </nav>

            <div className="course-content">
                {!finished ? (
                    <div className="level-card">
                        <h1>Python Intermediate Quiz 📝</h1>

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
                                navigate("/learning/python/intermediate")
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

export default PythonIntermediateQuiz;
