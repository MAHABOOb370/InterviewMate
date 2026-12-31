
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const intermediateQuestions = [
    {
        question: "Which method compares the contents of two strings?",
        options: ["==", "equals()", "compare()", "same()"],
        answer: "equals()"
    },
    {
        question: "Which method returns the number of characters in a string?",
        options: ["size()", "count()", "length()", "total()"],
        answer: "length()"
    },
    {
        question: "Which class allows mutable string operations?",
        options: ["String", "StringBuilder", "Character", "Scanner"],
        answer: "StringBuilder"
    },
    {
        question: "What is the starting index of a Java array?",
        options: ["1", "0", "-1", "2"],
        answer: "0"
    },
    {
        question: "Which collection can grow dynamically?",
        options: ["Array", "ArrayList", "int", "String"],
        answer: "ArrayList"
    },
    {
        question: "Which method returns the number of elements in an ArrayList?",
        options: ["length", "count()", "size()", "getSize()"],
        answer: "size()"
    },
    {
        question: "Which keyword sends a value back from a method?",
        options: ["break", "return", "continue", "static"],
        answer: "return"
    },
    {
        question: "What is method overloading?",
        options: [
            "Deleting methods",
            "Same method name with different parameters",
            "Using no methods",
            "Changing only the return type"
        ],
        answer: "Same method name with different parameters"
    },
    {
        question: "Which return type indicates no value?",
        options: ["null", "int", "void", "empty"],
        answer: "void"
    },
    {
        question: "What is the main purpose of a constructor?",
        options: [
            "Delete an object",
            "Initialize an object",
            "Import a package",
            "Return a value"
        ],
        answer: "Initialize an object"
    },
    {
        question: "Which keyword refers to the current object?",
        options: ["super", "static", "this", "new"],
        answer: "this"
    },
    {
        question: "Does a constructor have a return type?",
        options: ["Yes, int", "Yes, void", "No", "Yes, String"],
        answer: "No"
    },
    {
        question: "Which keyword is used to inherit a class?",
        options: ["implements", "extends", "inherits", "super"],
        answer: "extends"
    },
    {
        question: "Which keyword refers to the immediate parent class?",
        options: ["this", "parent", "super", "base"],
        answer: "super"
    },
    {
        question: "Can a Java class directly extend multiple classes?",
        options: ["Yes", "No", "Only two", "Only abstract classes"],
        answer: "No"
    },
    {
        question: "Which concept allows a child class to redefine an inherited method?",
        options: ["Overloading", "Overriding", "Encapsulation", "Compilation"],
        answer: "Overriding"
    },
    {
        question: "Which type of polymorphism is method overloading?",
        options: ["Runtime", "Compile-time", "Dynamic only", "None"],
        answer: "Compile-time"
    },
    {
        question: "What happens when an overridden method is called through a parent reference holding a child object?",
        options: [
            "Parent method always runs",
            "Child implementation runs",
            "Program always fails",
            "No method runs"
        ],
        answer: "Child implementation runs"
    },
    {
        question: "Which access modifier restricts direct access to the declaring class?",
        options: ["public", "protected", "private", "default"],
        answer: "private"
    },
    {
        question: "Which method is commonly used to read a private field?",
        options: ["Setter", "Getter", "Constructor only", "Main"],
        answer: "Getter"
    },
    {
        question: "Which keyword declares an abstract class?",
        options: ["interface", "virtual", "abstract", "private"],
        answer: "abstract"
    },
    {
        question: "Which keyword declares an interface?",
        options: ["class", "interface", "implements", "package"],
        answer: "interface"
    },
    {
        question: "Which keyword connects a class to an interface?",
        options: ["extends", "inherits", "implements", "import"],
        answer: "implements"
    },
    {
        question: "Which keyword accesses types from another package?",
        options: ["include", "import", "using", "package"],
        answer: "import"
    },
    {
        question: "Which block handles an exception?",
        options: ["try", "catch", "finally", "throw"],
        answer: "catch"
    },
    {
        question: "Which keyword explicitly throws an exception?",
        options: ["throws", "catch", "throw", "finally"],
        answer: "throw"
    },
    {
        question: "Which Java feature automatically closes supported resources?",
        options: [
            "Inheritance",
            "Overloading",
            "try-with-resources",
            "Method overriding"
        ],
        answer: "try-with-resources"
    }
];

const advancedQuestions = [
    {
        question: "Which collection stores unique elements?",
        options: ["ArrayList", "HashSet", "LinkedList", "Vector"],
        answer: "HashSet"
    },
    {
        question: "Which collection stores key-value pairs?",
        options: ["HashMap", "HashSet", "ArrayList", "TreeSet"],
        answer: "HashMap"
    },
    {
        question: "Which collection maintains elements in sorted order?",
        options: ["HashSet", "ArrayList", "TreeSet", "HashMap"],
        answer: "TreeSet"
    },
    {
        question: "Which symbol is commonly used as a generic type parameter?",
        options: ["T", "?", "#", "&"],
        answer: "T"
    },
    {
        question: "What is a major benefit of generics?",
        options: [
            "Slower execution",
            "Compile-time type safety",
            "No classes needed",
            "Automatic database connection"
        ],
        answer: "Compile-time type safety"
    },
    {
        question: "Which symbol represents an unknown generic type?",
        options: ["T", "K", "?", "V"],
        answer: "?"
    },
    {
        question: "Which operator is used in lambda expressions?",
        options: ["=>", "->", "::", "=="],
        answer: "->"
    },
    {
        question: "How many abstract methods does a functional interface have?",
        options: ["Zero", "Exactly one", "Two", "Unlimited"],
        answer: "Exactly one"
    },
    {
        question: "Which functional interface returns a boolean result?",
        options: ["Consumer", "Supplier", "Predicate", "Runnable"],
        answer: "Predicate"
    },
    {
        question: "Which Stream method filters elements based on a condition?",
        options: ["map()", "filter()", "count()", "sorted()"],
        answer: "filter()"
    },
    {
        question: "Which method transforms stream elements?",
        options: ["map()", "count()", "distinct()", "forEach()"],
        answer: "map()"
    },
    {
        question: "Which Stream operation is terminal?",
        options: ["filter()", "map()", "sorted()", "collect()"],
        answer: "collect()"
    },
    {
        question: "Which method starts a new thread?",
        options: ["run()", "start()", "execute()", "begin()"],
        answer: "start()"
    },
    {
        question: "Which interface is commonly used to define a thread task?",
        options: ["Serializable", "Runnable", "Comparable", "Cloneable"],
        answer: "Runnable"
    },
    {
        question: "Which method waits for another thread to finish?",
        options: ["sleep()", "wait()", "join()", "stop()"],
        answer: "join()"
    },
    {
        question: "Which interface manages a pool of worker threads?",
        options: ["ExecutorService", "Runnable", "Serializable", "Comparator"],
        answer: "ExecutorService"
    },
    {
        question: "Which interface can return a result from a task?",
        options: ["Runnable", "Callable", "Thread", "Lock"],
        answer: "Callable"
    },
    {
        question: "Which class provides a thread-safe integer?",
        options: ["String", "ArrayList", "AtomicInteger", "HashSet"],
        answer: "AtomicInteger"
    },
    {
        question: "What does JDBC stand for?",
        options: [
            "Java Database Connectivity",
            "Java Data Code",
            "Joint Database Connection",
            "Java Driver Control"
        ],
        answer: "Java Database Connectivity"
    },
    {
        question: "Which JDBC object supports parameterized SQL?",
        options: ["ResultSet", "PreparedStatement", "Connection only", "DriverManager"],
        answer: "PreparedStatement"
    },
    {
        question: "Which method is commonly used for INSERT, UPDATE and DELETE?",
        options: ["executeQuery()", "executeUpdate()", "next()", "getConnection()"],
        answer: "executeUpdate()"
    },
    {
        question: "Which design pattern ensures a class has one shared instance?",
        options: ["Factory", "Observer", "Singleton", "Strategy"],
        answer: "Singleton"
    },
    {
        question: "Which pattern centralizes object creation?",
        options: ["Factory", "Observer", "Strategy", "Builder only"],
        answer: "Factory"
    },
    {
        question: "Which pattern allows interchangeable algorithms?",
        options: ["Singleton", "Strategy", "Observer", "Adapter"],
        answer: "Strategy"
    },
    {
        question: "Which naming style is commonly used for Java class names?",
        options: ["camelCase", "PascalCase", "UPPERCASE", "lowercase"],
        answer: "PascalCase"
    },
    {
        question: "Which approach helps prevent SQL injection?",
        options: [
            "String concatenation",
            "PreparedStatement",
            "Hardcoded SQL passwords",
            "Ignoring input"
        ],
        answer: "PreparedStatement"
    },
    {
        question: "Which feature automatically closes supported resources?",
        options: [
            "Inheritance",
            "Method overloading",
            "try-with-resources",
            "Polymorphism"
        ],
        answer: "try-with-resources"
    }
];

function JavaPracticeQuiz({ level }) {
    const navigate = useNavigate();

    const questions =
        level === "Intermediate"
            ? intermediateQuestions
            : advancedQuestions;

    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState("");
    const [answers, setAnswers] = useState([]);
    const [submitted, setSubmitted] = useState(false);
    const [finished, setFinished] = useState(false);
    const [saveStatus, setSaveStatus] = useState("");
    const [saveError, setSaveError] = useState("");

    const question = questions[currentQuestion];

    const score = answers.filter(
        item => item.selected === item.correct
    ).length;

    const percentage = Math.round(
        (score / questions.length) * 100
    );

    const saveQuizResult = async (finalAnswers) => {
        const token = localStorage.getItem("accessToken");

        if (!token) {
            setSaveStatus("login");
            return;
        }

        const finalScore = finalAnswers.filter(
            item => item.selected === item.correct
        ).length;

        try {
            setSaveStatus("saving");
            setSaveError("");

            await API.post(
                "learning/quizzes/",
                {
                    subject: "Java",
                    level,
                    quiz_name: `Java ${level} Practice Quiz`,
                    score: finalScore,
                    total_questions: questions.length,
                    percentage: Math.round(
                        (finalScore / questions.length) * 100
                    )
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
                "Error saving Java quiz:",
                error.response?.data || error.message
            );

            setSaveStatus("error");
            setSaveError(
                "Your score was calculated, but the result could not be saved."
            );
        }
    };

    const handleSubmit = () => {
        if (!selectedAnswer || submitted) return;

        const newAnswer = {
            selected: selectedAnswer,
            correct: question.answer
        };

        const updatedAnswers = [...answers, newAnswer];

        setAnswers(updatedAnswers);
        setSubmitted(true);

        if (currentQuestion === questions.length - 1) {
            setFinished(true);
            saveQuizResult(updatedAnswers);
        }
    };

    const handleNext = () => {
        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(previous => previous + 1);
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
        setSaveError("");
    };

    const retrySave = () => {
        saveQuizResult(answers);
    };

    return (
        <div className="course-container">
            <nav className="course-navbar">
                <h2>InterviewMate</h2>

                <button
                    onClick={() =>
                        navigate(`/learning/java/${level.toLowerCase()}`)
                    }
                >
                    Back to Lessons
                </button>
            </nav>

            <div className="course-content">
                <div className="level-card">
                    <h1>Java {level} Practice Quiz ☕</h1>

                    <p>
                        Test your Java {level.toLowerCase()} knowledge
                        with {questions.length} multiple-choice questions.
                    </p>

                    {!finished ? (
                        <>
                            <div className="quiz-progress">
                                <div className="quiz-progress-fill"
                                    style={{
                                        width: `${((currentQuestion + 1) / questions.length) * 100}%`
                                    }}
                                />
                            </div>

                            <p>
                                Question {currentQuestion + 1} of {questions.length}
                            </p>

                            <h2>{question.question}</h2>

                            <div className="quiz-options">
                                {question.options.map((option, index) => (
                                    <label
                                        key={index}
                                        className={`quiz-option ${
                                            selectedAnswer === option ? "selected" : ""
                                        } ${
                                            submitted && option === question.answer
                                                ? "correct"
                                                : ""
                                        } ${
                                            submitted &&
                                            selectedAnswer === option &&
                                            selectedAnswer !== question.answer
                                                ? "incorrect"
                                                : ""
                                        }`}
                                    >
                                        <input
                                            type="radio"
                                            name="java-answer"
                                            value={option}
                                            checked={selectedAnswer === option}
                                            disabled={submitted}
                                            onChange={() => setSelectedAnswer(option)}
                                        />

                                        {String.fromCharCode(65 + index)}. {option}
                                    </label>
                                ))}
                            </div>

                            {submitted && (
                                <div>
                                    {selectedAnswer === question.answer ? (
                                        <p className="correct-text">
                                            ✓ Correct Answer!
                                        </p>
                                    ) : (
                                        <p className="incorrect-text">
                                            ✗ Incorrect Answer.
                                            Correct answer: {question.answer}
                                        </p>
                                    )}
                                </div>
                            )}

                            {!submitted ? (
                                <button
                                    onClick={handleSubmit}
                                    disabled={!selectedAnswer}
                                >
                                    Submit Answer
                                </button>
                            ) : currentQuestion < questions.length - 1 ? (
                                <button onClick={handleNext}>
                                    Next Question →
                                </button>
                            ) : null}
                        </>
                    ) : (
                        <div className="quiz-result">
                            <h2>Quiz Completed! 🎉</h2>

                            <h3>
                                Your Score: {score} / {questions.length}
                            </h3>

                            <h3>Percentage: {percentage}%</h3>

                            <p>
                                {percentage >= 70
                                    ? "Excellent work! You passed the quiz. 🎯"
                                    : "Keep practising and improve your score. 💪"}
                            </p>

                            <p>
                                Correct Answers: {score}
                            </p>

                            <p>
                                Incorrect Answers: {questions.length - score}
                            </p>

                            {saveStatus === "saving" && (
                                <p>Saving your quiz result...</p>
                            )}

                            {saveStatus === "saved" && (
                                <p className="correct-text">
                                    ✓ Quiz result saved successfully!
                                </p>
                            )}

                            {saveStatus === "login" && (
                                <p className="incorrect-text">
                                    Please login to save your quiz result.
                                </p>
                            )}

                            {saveStatus === "error" && (
                                <div>
                                    <p className="incorrect-text">
                                        {saveError}
                                    </p>

                                    <button onClick={retrySave}>
                                        Retry Saving Result
                                    </button>
                                </div>
                            )}

                            <button onClick={restartQuiz}>
                                ↻ Retake Quiz
                            </button>

                            <button
                                onClick={() =>
                                    navigate(`/learning/java/${level.toLowerCase()}`)
                                }
                            >
                                Back to Lessons
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default JavaPracticeQuiz;
