
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function HTMLCSSIntermediateQuiz() {
    const navigate = useNavigate();

    const questions = [
        {
            question: "1. Which CSS property is used to create a flexible container?",
            options: ["display: block", "display: flex", "position: flex", "flex: display"],
            answer: "display: flex",
            explanation: "display: flex creates a flex container and enables Flexbox layout."
        },
        {
            question: "2. Which property aligns flex items along the main axis?",
            options: ["align-items", "align-content", "justify-content", "flex-direction"],
            answer: "justify-content",
            explanation: "justify-content controls alignment along the main axis."
        },
        {
            question: "3. Which property aligns flex items along the cross axis?",
            options: ["justify-content", "align-items", "flex-wrap", "order"],
            answer: "align-items",
            explanation: "align-items aligns flex items along the cross axis."
        },
        {
            question: "4. Which CSS property changes the direction of flex items?",
            options: ["flex-direction", "flex-wrap", "flex-flow", "direction"],
            answer: "flex-direction",
            explanation: "flex-direction controls whether items are arranged in a row or column."
        },
        {
            question: "5. Which value allows flex items to move onto multiple lines?",
            options: ["nowrap", "wrap", "multiple", "break"],
            answer: "wrap",
            explanation: "flex-wrap: wrap allows flex items to move onto additional lines."
        },
        {
            question: "6. Which CSS property creates a grid layout?",
            options: ["display: grid", "position: grid", "grid: display", "layout: grid"],
            answer: "display: grid",
            explanation: "display: grid creates a CSS Grid container."
        },
        {
            question: "7. Which property defines the columns in CSS Grid?",
            options: ["grid-column", "grid-template-columns", "grid-row", "column-count"],
            answer: "grid-template-columns",
            explanation: "grid-template-columns defines the number and size of grid columns."
        },
        {
            question: "8. What does 1fr represent in CSS Grid?",
            options: ["One pixel", "One fixed row", "One fraction of available space", "One percentage"],
            answer: "One fraction of available space",
            explanation: "The fr unit represents a fraction of the available grid container space."
        },
        {
            question: "9. Which function repeats grid track definitions?",
            options: ["repeat()", "responsive()", "flex()", "column()"],
            answer: "repeat()",
            explanation: "The repeat() function repeats column or row definitions in CSS Grid."
        },
        {
            question: "10. Which CSS property adds space between grid items?",
            options: ["padding", "margin", "gap", "spacing"],
            answer: "gap",
            explanation: "The gap property creates spacing between grid rows and columns."
        },
        {
            question: "11. Which position value keeps an element in normal document flow?",
            options: ["absolute", "fixed", "relative", "static"],
            answer: "static",
            explanation: "static is the default positioning value and keeps elements in normal document flow."
        },
        {
            question: "12. An absolutely positioned element is positioned relative to what?",
            options: [
                "Always the browser window",
                "Its nearest positioned ancestor",
                "The footer",
                "The previous element"
            ],
            answer: "Its nearest positioned ancestor",
            explanation: "An absolute element is positioned relative to its nearest positioned ancestor. If none exists, it uses the initial containing block."
        },
        {
            question: "13. Which position value keeps an element fixed relative to the viewport?",
            options: ["relative", "absolute", "fixed", "sticky"],
            answer: "fixed",
            explanation: "position: fixed positions an element relative to the viewport."
        },
        {
            question: "14. Which property controls the stacking order of positioned elements?",
            options: ["stack-order", "z-index", "layer", "position-index"],
            answer: "z-index",
            explanation: "z-index controls the stacking order of elements within their stacking context."
        },
        {
            question: "15. Which position value can make an element stick while scrolling?",
            options: ["static", "absolute", "sticky", "fixed"],
            answer: "sticky",
            explanation: "position: sticky allows an element to stick when it reaches a specified scrolling position."
        },
        {
            question: "16. Which CSS rule applies styles based on screen size?",
            options: ["@screen", "@responsive", "@media", "@device"],
            answer: "@media",
            explanation: "@media applies CSS rules based on media conditions such as viewport width."
        },
        {
            question: "17. What is the purpose of a media query?",
            options: [
                "Add animations",
                "Create responsive designs",
                "Connect databases",
                "Change HTML elements"
            ],
            answer: "Create responsive designs",
            explanation: "Media queries help webpages adapt to different screen sizes and devices."
        },
        {
            question: "18. Which viewport meta tag setting helps mobile responsive layouts?",
            options: [
                "width=device-width, initial-scale=1.0",
                "height=device-height",
                "responsive=true",
                "mobile=enabled"
            ],
            answer: "width=device-width, initial-scale=1.0",
            explanation: "This setting makes the viewport width match the device width and sets the initial zoom level."
        },
        {
            question: "19. Which unit is relative to the root element's font size?",
            options: ["em", "rem", "px", "vh"],
            answer: "rem",
            explanation: "rem is relative to the root HTML element's font size."
        },
        {
            question: "20. Which CSS unit is relative to the viewport width?",
            options: ["vh", "rem", "vw", "em"],
            answer: "vw",
            explanation: "1vw represents one percent of the viewport width."
        },
        {
            question: "21. Which property controls the duration of a CSS transition?",
            options: ["animation-duration", "transition-duration", "transform-time", "delay-duration"],
            answer: "transition-duration",
            explanation: "transition-duration defines how long a CSS transition takes."
        },
        {
            question: "22. Which CSS property rotates, scales or moves an element?",
            options: ["transition", "animation", "transform", "position"],
            answer: "transform",
            explanation: "The transform property supports rotate(), scale(), translate() and other transformations."
        },
        {
            question: "23. Which CSS rule defines animation stages?",
            options: ["@media", "@keyframes", "@animation", "@frames"],
            answer: "@keyframes",
            explanation: "@keyframes defines the stages and styles of a CSS animation."
        },
        {
            question: "24. Which CSS pseudo-class selects an element when the mouse is over it?",
            options: [":active", ":focus", ":hover", ":visited"],
            answer: ":hover",
            explanation: ":hover applies styles when the pointer is positioned over an element."
        },
        {
            question: "25. Which selector has the highest specificity among these options?",
            options: ["Element selector", "Class selector", "ID selector", "Universal selector"],
            answer: "ID selector",
            explanation: "An ID selector has higher specificity than class, element and universal selectors."
        }
    ];

    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState("");
    const [answers, setAnswers] = useState([]);
    const [submitted, setSubmitted] = useState(false);
    const [finished, setFinished] = useState(false);
    const [saveStatus, setSaveStatus] = useState("");

    const question = questions[currentQuestion];

    const score = answers.filter(item => item.correct).length;
    const percentage = Math.round((score / questions.length) * 100);
    const passed = percentage >= 70;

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
                    subject: "HTML & CSS",
                    level: "Intermediate",
                    quiz_name: "HTML & CSS Intermediate Quiz",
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
                "Error saving HTML & CSS Intermediate Quiz:",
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
                    onClick={() => navigate("/learning/html-css/intermediate")}
                >
                    Back to Lessons
                </button>
            </nav>

            <div className="course-content">

                {!finished ? (

                    <div className="level-card">

                        <h1>HTML & CSS Intermediate Quiz 🎨</h1>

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

                        <h2>
                            {passed
                                ? "Congratulations! You Passed! 🏆"
                                : "Keep Practising! 💪"}
                        </h2>

                        <p>
                            {passed
                                ? "Excellent work! You have passed the HTML & CSS Intermediate Quiz."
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
                            onClick={() =>
                                navigate("/learning/html-css/intermediate")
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

export default HTMLCSSIntermediateQuiz;
