import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function HTMLCSSBeginnerQuiz() {
    const navigate = useNavigate();

    const questions = [
        {
            question: "1. What does HTML stand for?",
            options: [
                "Hyper Text Markup Language",
                "High Text Machine Language",
                "Hyper Tool Multi Language",
                "Home Text Markup Language"
            ],
            answer: "Hyper Text Markup Language",
            explanation: "HTML stands for Hyper Text Markup Language. It defines the structure of webpages."
        },
        {
            question: "2. Which tag is used to create a heading?",
            options: ["<head>", "<h1>", "<p>", "<title>"],
            answer: "<h1>",
            explanation: "The h1 tag creates the largest and most important heading."
        },
        {
            question: "3. Which tag is used to create a paragraph?",
            options: ["<text>", "<para>", "<p>", "<h2>"],
            answer: "<p>",
            explanation: "The p tag is used to write paragraph content."
        },
        {
            question: "4. Which tag creates a hyperlink?",
            options: ["<link>", "<a>", "<href>", "<url>"],
            answer: "<a>",
            explanation: "The anchor tag creates hyperlinks using the href attribute."
        },
        {
            question: "5. Which attribute specifies an image location?",
            options: ["href", "alt", "src", "link"],
            answer: "src",
            explanation: "The src attribute specifies the path or URL of an image."
        },
        {
            question: "6. Which tag creates an unordered list?",
            options: ["<ol>", "<li>", "<ul>", "<list>"],
            answer: "<ul>",
            explanation: "The ul tag creates a bulleted list."
        },
        {
            question: "7. Which tag creates a numbered list?",
            options: ["<ul>", "<ol>", "<li>", "<dl>"],
            answer: "<ol>",
            explanation: "The ol tag creates an ordered, numbered list."
        },
        {
            question: "8. Which tag creates a line break?",
            options: ["<break>", "<lb>", "<br>", "<hr>"],
            answer: "<br>",
            explanation: "The br tag moves the following content to a new line."
        },
        {
            question: "9. Which tag defines the main content of an HTML document's metadata?",
            options: ["<body>", "<head>", "<footer>", "<main>"],
            answer: "<head>",
            explanation: "The head element contains metadata, title, and linked resources."
        },
        {
            question: "10. Which HTML attribute provides alternative text for an image?",
            options: ["title", "src", "alt", "name"],
            answer: "alt",
            explanation: "The alt attribute provides alternative text if an image cannot load and supports accessibility."
        },
        {
            question: "11. Which tag creates an HTML form?",
            options: ["<input>", "<form>", "<button>", "<fieldset>"],
            answer: "<form>",
            explanation: "The form element groups input controls used to collect user information."
        },
        {
            question: "12. Which input type is used for an email address?",
            options: ['type="text"', 'type="email"', 'type="number"', 'type="password"'],
            answer: 'type="email"',
            explanation: "The email input type accepts email addresses and provides basic browser validation."
        },
        {
            question: "13. Which tag creates a table row?",
            options: ["<td>", "<th>", "<tr>", "<table>"],
            answer: "<tr>",
            explanation: "The tr tag defines a row inside an HTML table."
        },
        {
            question: "14. Which declaration defines an HTML5 document?",
            options: ["<html>", "<doctype>", "<!DOCTYPE html>", "<head>"],
            answer: "<!DOCTYPE html>",
            explanation: "The DOCTYPE declaration tells the browser to use HTML5 standards mode."
        },
        {
            question: "15. Which language is used to style HTML webpages?",
            options: ["Python", "SQL", "CSS", "Java"],
            answer: "CSS",
            explanation: "CSS controls the appearance and layout of HTML elements."
        },
        {
            question: "16. Which CSS property changes text color?",
            options: ["background", "font-style", "color", "text-align"],
            answer: "color",
            explanation: "The color property sets the foreground color of text."
        },
        {
            question: "17. Which CSS property changes the background color?",
            options: ["background-color", "font-color", "text-color", "color"],
            answer: "background-color",
            explanation: "The background-color property sets an element's background color."
        },
        {
            question: "18. Which CSS selector targets an element by its ID?",
            options: [".", "#", "*", "&"],
            answer: "#",
            explanation: "The # symbol selects an element by its unique ID."
        },
        {
            question: "19. Which CSS selector targets elements by class?",
            options: ["#", ".", "*", "$"],
            answer: ".",
            explanation: "The dot symbol selects elements that have a particular class."
        },
        {
            question: "20. Which CSS property changes the text size?",
            options: ["font-weight", "font-size", "text-style", "size"],
            answer: "font-size",
            explanation: "The font-size property controls the size of text."
        },
        {
            question: "21. What are the four main parts of the CSS box model?",
            options: [
                "Content, Padding, Border, Margin",
                "Text, Image, Color, Width",
                "Height, Width, Font, Color",
                "Header, Body, Footer, Main"
            ],
            answer: "Content, Padding, Border, Margin",
            explanation: "The CSS box model consists of content, padding, border, and margin."
        },
        {
            question: "22. Which CSS property creates space inside an element's border?",
            options: ["margin", "padding", "border", "gap"],
            answer: "padding",
            explanation: "Padding creates space between the content and the border."
        },
        {
            question: "23. Which CSS property enables Flexbox?",
            options: [
                "position: flex",
                "display: flex",
                "flex: display",
                "layout: flex"
            ],
            answer: "display: flex",
            explanation: "Setting display: flex makes an element a flex container."
        },
        {
            question: "24. Which CSS property is used to create a grid layout?",
            options: [
                "display: block",
                "display: inline",
                "display: grid",
                "position: grid"
            ],
            answer: "display: grid",
            explanation: "Setting display: grid creates a CSS Grid container."
        },
        {
            question: "25. Which CSS feature is commonly used to create responsive designs?",
            options: [
                "JavaScript loops",
                "Media queries",
                "HTML comments",
                "Table rows"
            ],
            answer: "Media queries",
            explanation: "Media queries apply CSS rules based on screen size and other device conditions."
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
                    subject: "HTML & CSS",
                    level: "Beginner",
                    quiz_name: "HTML & CSS Beginner Quiz",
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
                "Error saving HTML & CSS quiz:",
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
                    onClick={() => navigate("/learning/html-css/beginner")}
                >
                    Back to Lessons
                </button>
            </nav>

            <div className="course-content">

                {!finished ? (

                    <div className="level-card">

                        <h1>HTML & CSS Beginner Quiz 🎨</h1>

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
                            {passed ? "Congratulations! You Passed! 🏆" : "Keep Practising! 💪"}
                        </h2>

                        <p>
                            {passed
                                ? "Excellent work! You have passed the HTML & CSS Beginner Quiz."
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
                            onClick={() => navigate("/learning/html-css/beginner")}
                        >
                            Back to Lessons
                        </button>

                    </div>

                )}

            </div>

        </div>
    );
}

export default HTMLCSSBeginnerQuiz;