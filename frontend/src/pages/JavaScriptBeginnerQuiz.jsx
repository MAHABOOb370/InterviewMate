
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function JavaScriptBeginnerQuiz() {
    const navigate = useNavigate();

    const questions = [
        {
            question: "1. What is JavaScript primarily used for?",
            options: [
                "Creating database tables",
                "Adding interactivity to webpages",
                "Styling webpages",
                "Managing operating systems"
            ],
            answer: "Adding interactivity to webpages",
            explanation: "JavaScript makes webpages interactive by handling events, updating content, and performing operations."
        },
        {
            question: "2. Which HTML tag is used to include JavaScript?",
            options: ["<js>", "<javascript>", "<script>", "<code>"],
            answer: "<script>",
            explanation: "The script tag is used to write or include JavaScript in an HTML document."
        },
        {
            question: "3. Which keyword declares a block-scoped variable?",
            options: ["var", "let", "define", "variable"],
            answer: "let",
            explanation: "The let keyword declares a block-scoped variable whose value can be reassigned."
        },
        {
            question: "4. Which keyword declares a variable that cannot be reassigned?",
            options: ["var", "let", "const", "static"],
            answer: "const",
            explanation: "A const variable cannot be reassigned after initialization."
        },
        {
            question: "5. Which keyword was traditionally used to declare variables in JavaScript?",
            options: ["var", "int", "string", "define"],
            answer: "var",
            explanation: "The var keyword is an older way to declare variables in JavaScript."
        },
        {
            question: "6. Which symbol is used for single-line comments in JavaScript?",
            options: ["<!-- -->", "//", "**", "##"],
            answer: "//",
            explanation: "Two forward slashes are used to write a single-line comment."
        },
        {
            question: "7. What is the output of typeof 25?",
            options: ["integer", "float", "number", "string"],
            answer: "number",
            explanation: "JavaScript uses the number type for both integer and floating-point numeric values."
        },
        {
            question: "8. Which data type represents true or false?",
            options: ["String", "Boolean", "Number", "Object"],
            answer: "Boolean",
            explanation: "The Boolean data type represents two values: true and false."
        },
        {
            question: "9. Which operator checks both value and data type equality?",
            options: ["=", "==", "===", "!="],
            answer: "===",
            explanation: "The strict equality operator checks both the value and the data type."
        },
        {
            question: "10. What is the result of 10 + 5?",
            options: ["105", "15", "5", "50"],
            answer: "15",
            explanation: "The + operator performs addition when both operands are numbers."
        },
        {
            question: "11. Which method displays a message in the browser console?",
            options: [
                "alert()",
                "console.log()",
                "document.write()",
                "prompt()"
            ],
            answer: "console.log()",
            explanation: "console.log() prints messages and values in the browser developer console."
        },
        {
            question: "12. Which method displays a popup message?",
            options: [
                "console.log()",
                "alert()",
                "write()",
                "print()"
            ],
            answer: "alert()",
            explanation: "The alert() method displays a popup dialog containing a message."
        },
        {
            question: "13. Which statement is used to make decisions in JavaScript?",
            options: ["if", "repeat", "display", "select"],
            answer: "if",
            explanation: "The if statement executes a block of code when its condition is true."
        },
        {
            question: "14. Which statement handles multiple conditions?",
            options: [
                "if...else if...else",
                "console.log",
                "function",
                "return"
            ],
            answer: "if...else if...else",
            explanation: "The if...else if...else structure checks multiple conditions and executes the matching block."
        },
        {
            question: "15. Which loop executes code while a condition is true?",
            options: ["if", "while", "switch", "return"],
            answer: "while",
            explanation: "A while loop repeatedly executes its block while the condition remains true."
        },
        {
            question: "16. Which loop is commonly used when the number of iterations is known?",
            options: ["while", "do...while", "for", "if"],
            answer: "for",
            explanation: "A for loop is commonly used when the number of iterations is known."
        },
        {
            question: "17. Which keyword declares a function?",
            options: ["method", "function", "define", "func"],
            answer: "function",
            explanation: "The function keyword is used to declare a function in JavaScript."
        },
        {
            question: "18. Which keyword sends a value back from a function?",
            options: ["break", "continue", "return", "console"],
            answer: "return",
            explanation: "The return statement sends a value back to the code that called the function."
        },
        {
            question: "19. What is a parameter in a function?",
            options: [
                "A value returned by a function",
                "A variable listed in the function definition",
                "A browser event",
                "A loop condition"
            ],
            answer: "A variable listed in the function definition",
            explanation: "A parameter is a variable listed in a function definition that receives an argument."
        },
        {
            question: "20. Which brackets are used to create an array?",
            options: ["{}", "()", "[]", "<>"],
            answer: "[]",
            explanation: "Square brackets are used to create array literals in JavaScript."
        },
        {
            question: "21. What is the index of the first element in a JavaScript array?",
            options: ["1", "-1", "0", "2"],
            answer: "0",
            explanation: "JavaScript arrays use zero-based indexing, so the first element has index 0."
        },
        {
            question: "22. Which array method adds an element to the end?",
            options: ["pop()", "push()", "shift()", "slice()"],
            answer: "push()",
            explanation: "The push() method adds one or more elements to the end of an array."
        },
        {
            question: "23. Which brackets are used to create an object literal?",
            options: ["[]", "()", "{}", "<>"],
            answer: "{}",
            explanation: "Curly braces are used to create object literals containing key-value pairs."
        },
        {
            question: "24. How can you access the name property of an object called student?",
            options: [
                "student-name",
                "student[name]",
                "student.name",
                "student->name"
            ],
            answer: "student.name",
            explanation: "Dot notation accesses an object's property using the object name followed by a dot and the property name."
        },
        {
            question: "25. Which event occurs when a user clicks an HTML element?",
            options: ["onchange", "onclick", "onload", "onmouseover"],
            answer: "onclick",
            explanation: "The click event occurs when a user clicks an element. In HTML, onclick can be used as an event handler attribute."
        }
    ];

    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState("");
    const [answers, setAnswers] = useState([]);
    const [submitted, setSubmitted] = useState(false);
    const [finished, setFinished] = useState(false);
    const [saveStatus, setSaveStatus] = useState("");

    const question = questions[currentQuestion];

    // Save quiz result in Django database
    const saveQuizResult = async (finalScore) => {
        const token = localStorage.getItem("accessToken");

        if (!token) {
            setSaveStatus("login-required");
            return;
        }

        try {
            setSaveStatus("saving");

            await API.post(
                "learning/quizzes/",
                {
                    subject: "JavaScript",
                    level: "Beginner",
                    quiz_name: "JavaScript Beginner Quiz",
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
                "Error saving JavaScript quiz:",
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
    const passed = percentage >= 70;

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
                    onClick={() => navigate("/learning/javascript/beginner")}
                >
                    Back to Lessons
                </button>
            </nav>

            <div className="course-content">

                {!finished ? (

                    <div className="level-card">

                        <h1>JavaScript Beginner Quiz 🚀</h1>

                        <p>
                            Question {currentQuestion + 1} of {questions.length}
                        </p>

                        <div className="quiz-progress">
                            <div
                                className="quiz-progress-fill"
                                style={{
                                    width: `${
                                        ((currentQuestion + 1) / questions.length) * 100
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
                                        submitted && option === question.answer
                                            ? "correct"
                                            : submitted && option === selectedAnswer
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
                                        onChange={() => setSelectedAnswer(option)}
                                    />

                                    {option}

                                </label>

                            ))}

                        </div>

                        {submitted && (

                            <div>

                                <p className={
                                    selectedAnswer === question.answer
                                        ? "correct-text"
                                        : "incorrect-text"
                                }>
                                    {selectedAnswer === question.answer
                                        ? "Correct answer! 🎉"
                                        : `Incorrect! Correct answer: ${question.answer}`}
                                </p>

                                <p>
                                    <strong>Explanation:</strong> {question.explanation}
                                </p>

                            </div>

                        )}

                        {!submitted ? (

                            <button onClick={handleSubmit}>
                                Submit Answer
                            </button>

                        ) : currentQuestion < questions.length - 1 ? (

                            <button onClick={handleNext}>
                                Next Question
                            </button>

                        ) : null}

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

                        <h2>
                            {passed
                                ? "Congratulations! You Passed! 🏆"
                                : "Keep Practising! 💪"}
                        </h2>

                        <p>
                            {passed
                                ? "Excellent work! You have passed the JavaScript Beginner Quiz."
                                : "You need at least 70% to pass. Revise the lessons and try again."}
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

                                <button onClick={() => saveQuizResult(score)}>
                                    Retry Saving
                                </button>

                            </div>

                        )}

                        {saveStatus === "login-required" && (
                            <p className="incorrect-text">
                                Login required. Please log in again.
                            </p>
                        )}

                        <button onClick={restartQuiz}>
                            Try Again
                        </button>

                        <button
                            onClick={() => navigate("/learning/javascript/beginner")}
                        >
                            Back to Lessons
                        </button>

                    </div>

                )}

            </div>

        </div>
    );
}

export default JavaScriptBeginnerQuiz;
