import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function HTMLCSSAdvancedQuiz() {
    const navigate = useNavigate();

    const questions = [
        {
            question: "1. Which selector has the highest specificity?",
            options: ["Element selector", "Class selector", "ID selector", "Universal selector"],
            answer: "ID selector",
            explanation: "An ID selector has higher specificity than class, element and universal selectors."
        },
        {
            question: "2. Which CSS selector targets an element with a specific attribute?",
            options: [".class", "#id", "[type='text']", "*"],
            answer: "[type='text']",
            explanation: "Attribute selectors target elements based on their attributes and values."
        },
        {
            question: "3. What does the :not() pseudo-class do?",
            options: [
                "Selects every element",
                "Selects elements that do not match a selector",
                "Selects the first child",
                "Removes an HTML element"
            ],
            answer: "Selects elements that do not match a selector",
            explanation: ":not() excludes elements that match the selector passed to it."
        },
        {
            question: "4. Which pseudo-class selects an element when it receives keyboard focus?",
            options: [":hover", ":active", ":focus", ":visited"],
            answer: ":focus",
            explanation: ":focus applies styles when an element receives focus."
        },
        {
            question: "5. How do you declare a CSS custom property?",
            options: ["$primary: blue;", "--primary: blue;", "@primary: blue;", "var-primary: blue;"],
            answer: "--primary: blue;",
            explanation: "CSS custom properties are declared using two hyphens before their names."
        },
        {
            question: "6. Which function accesses a CSS custom property?",
            options: ["get()", "value()", "var()", "property()"],
            answer: "var()",
            explanation: "The var() function retrieves the value of a CSS custom property."
        },
        {
            question: "7. Where are global CSS variables commonly declared?",
            options: [":root", "body", "footer", ".container"],
            answer: ":root",
            explanation: ":root represents the document root and is commonly used for global CSS variables."
        },
        {
            question: "8. Which CSS property defines the columns of a Grid layout?",
            options: ["grid-column", "grid-template-columns", "grid-area", "column-count"],
            answer: "grid-template-columns",
            explanation: "grid-template-columns defines the size and number of grid columns."
        },
        {
            question: "9. What does the fr unit represent in CSS Grid?",
            options: ["Fixed pixels", "Fraction of available space", "Font ratio", "Frame size"],
            answer: "Fraction of available space",
            explanation: "The fr unit distributes available space proportionally among grid tracks."
        },
        {
            question: "10. Which function defines a minimum and maximum size for a grid track?",
            options: ["calc()", "minmax()", "repeat()", "clamp()"],
            answer: "minmax()",
            explanation: "minmax() defines a minimum and maximum size for a grid track."
        },
        {
            question: "11. What does repeat(auto-fit, minmax(200px, 1fr)) help create?",
            options: [
                "Fixed-width columns",
                "Responsive grid columns",
                "Text animations",
                "A fixed navigation bar"
            ],
            answer: "Responsive grid columns",
            explanation: "This pattern creates responsive columns that adjust to the available container space."
        },
        {
            question: "12. Which property controls the alignment of flex items along the main axis?",
            options: ["align-items", "justify-content", "align-content", "flex-wrap"],
            answer: "justify-content",
            explanation: "justify-content controls the distribution of flex items along the main axis."
        },
        {
            question: "13. Which property allows flex items to move onto multiple lines?",
            options: ["flex-direction", "flex-wrap", "flex-grow", "flex-basis"],
            answer: "flex-wrap",
            explanation: "flex-wrap: wrap allows flex items to move onto additional lines."
        },
        {
            question: "14. Which property determines how much a flex item can grow?",
            options: ["flex-grow", "flex-shrink", "flex-direction", "order"],
            answer: "flex-grow",
            explanation: "flex-grow determines how much a flex item grows relative to other flex items."
        },
        {
            question: "15. Which pseudo-element inserts generated content before an element's content?",
            options: ["::after", "::before", "::first-line", "::marker"],
            answer: "::before",
            explanation: "::before creates a generated pseudo-element before the selected element's content."
        },
        {
            question: "16. Which property is required to generate content using ::before?",
            options: ["display", "position", "content", "visibility"],
            answer: "content",
            explanation: "The content property is required for generated content using ::before and ::after."
        },
        {
            question: "17. Which property controls the duration of a CSS transition?",
            options: ["transition-delay", "transition-duration", "animation-duration", "transform"],
            answer: "transition-duration",
            explanation: "transition-duration specifies how long a transition takes."
        },
        {
            question: "18. Which CSS function rotates an element?",
            options: ["translate()", "scale()", "rotate()", "skew()"],
            answer: "rotate()",
            explanation: "rotate() rotates an element around its transform origin."
        },
        {
            question: "19. Which CSS rule defines animation stages?",
            options: ["@media", "@import", "@keyframes", "@supports"],
            answer: "@keyframes",
            explanation: "@keyframes defines the different stages of a CSS animation."
        },
        {
            question: "20. Which property controls how many times an animation repeats?",
            options: ["animation-count", "animation-iteration-count", "animation-repeat", "animation-loop"],
            answer: "animation-iteration-count",
            explanation: "animation-iteration-count defines the number of times an animation runs."
        },
        {
            question: "21. Which CSS at-rule applies styles based on viewport conditions?",
            options: ["@keyframes", "@media", "@import", "@font-face"],
            answer: "@media",
            explanation: "@media applies styles based on conditions such as screen width."
        },
        {
            question: "22. Which CSS function helps create fluid values within minimum and maximum limits?",
            options: ["repeat()", "clamp()", "rotate()", "translate()"],
            answer: "clamp()",
            explanation: "clamp() sets a preferred value between a minimum and maximum value."
        },
        {
            question: "23. Which HTML attribute provides alternative text for an image?",
            options: ["title", "src", "alt", "href"],
            answer: "alt",
            explanation: "The alt attribute provides a text alternative for an image and supports accessibility."
        },
        {
            question: "24. Which media feature detects a user's preference for reduced motion?",
            options: [
                "prefers-color-scheme",
                "prefers-reduced-motion",
                "max-width",
                "orientation"
            ],
            answer: "prefers-reduced-motion",
            explanation: "prefers-reduced-motion detects whether the user has requested reduced motion in their system settings."
        },
        {
            question: "25. Which HTML element represents the main navigation section?",
            options: ["<section>", "<nav>", "<aside>", "<footer>"],
            answer: "<nav>",
            explanation: "The nav element represents a section containing navigation links."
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
                    level: "Advanced",
                    quiz_name: "HTML & CSS Advanced Quiz",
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
                "Error saving HTML & CSS Advanced Quiz:",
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
                    onClick={() => navigate("/learning/html-css/advanced")}
                >
                    Back to Lessons
                </button>
            </nav>

            <div className="course-content">

                {!finished ? (

                    <div className="level-card">

                        <h1>HTML & CSS Advanced Quiz 🚀</h1>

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
                                ? "Excellent work! You have passed the HTML & CSS Advanced Quiz."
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
                                navigate("/learning/html-css/advanced")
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

export default HTMLCSSAdvancedQuiz;