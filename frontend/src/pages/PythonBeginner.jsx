
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const topics = [
    {
        title: "Introduction to Python",
        description: "Understand Python, its history, features, applications and how to write your first program.",
        explanation: [
            { heading: "1. What is Python?", content: "Python is a high-level, general-purpose programming language. Its syntax is simple, readable and easy to learn. Programmers use Python to build applications, automate tasks, work with data and develop AI solutions." },
            { heading: "2. History of Python", content: "Python was created by Guido van Rossum. Its development started in the late 1980s, and the first public release appeared in 1991." },
            { heading: "3. Features of Python", content: "Python has simple syntax, interpreted execution, dynamic typing, object-oriented programming support, a large standard library and cross-platform compatibility." },
            { heading: "4. Applications of Python", content: "Python is used in web development, artificial intelligence, machine learning, data science, automation, scientific computing and software development." },
            { heading: "5. Advantages of Python", content: "Python is beginner-friendly, has a large community, provides many libraries, supports rapid development and works across operating systems." },
            { heading: "6. Limitations of Python", content: "Python can be slower than some compiled languages for certain CPU-intensive tasks. It may also consume more memory in some applications." },
            { heading: "7. Python Installation", content: "Install Python from the official Python website. During Windows installation, select Add Python to PATH. Check installation using python --version in your terminal." },
            { heading: "8. How Python Executes Code", content: "Python source code is processed by the Python interpreter. You can write Python code in an editor and execute it using the Python command." },
            { heading: "9. Python Comments", content: "Comments explain code to developers. Python ignores comments during normal program execution. A single-line comment begins with the # symbol." }
        ],
        syntax: `print("Your message")`,
        example: `# My first Python program

print("Hello, World!")
print("Welcome to Python")
print("I am learning programming")`,
        output: `Hello, World!
Welcome to Python
I am learning programming`,
        realWorld: "Python can automate repetitive office tasks, process Excel files, build websites, analyze data and power AI applications.",
        keyPoints: [
            "Python was created by Guido van Rossum.",
            "The first public release was in 1991.",
            "Python is a high-level programming language.",
            "Python is interpreted and dynamically typed.",
            "Python supports object-oriented programming.",
            "Python uses indentation to define code blocks.",
            "The print() function displays output.",
            "The # symbol starts a single-line comment."
        ],
        practice: [
            { question: "Write a program to display your name.", code: `print("My name is Basha")`, output: "My name is Basha" },
            { question: "Display your name, age and city on separate lines.", code: `print("Basha")
print(22)
print("Bengaluru")`, output: `Basha
22
Bengaluru` },
            { question: "Display three reasons why you want to learn Python.", code: `print("Easy to learn")
print("Useful for AI")
print("Useful for web development")`, output: `Easy to learn
Useful for AI
Useful for web development` }
        ],
        questions: [
            { question: "Who developed Python?", options: ["James Gosling", "Guido van Rossum", "Dennis Ritchie", "Bjarne Stroustrup"], answer: "Guido van Rossum", explanation: "Guido van Rossum created Python." },
            { question: "When was Python first publicly released?", options: ["1985", "1991", "2000", "2010"], answer: "1991", explanation: "Python's first public release was in 1991." },
            { question: "Which symbol is used for a single-line comment?", options: ["//", "#", "/*", "$"], answer: "#", explanation: "Python uses # for single-line comments." },
            { question: "Which function displays output in Python?", options: ["input()", "display()", "print()", "show()"], answer: "print()", explanation: "print() displays information on the screen." },
            { question: "What type of programming language is Python?", options: ["High-level language", "Machine language", "Assembly language", "Markup language"], answer: "High-level language", explanation: "Python is a high-level general-purpose programming language." }
        ]
    },
    {
        title: "Variables",
        description: "Learn how to store, name and update data using variables.",
        explanation: [
            { heading: "1. What is a Variable?", content: "A variable is a name that refers to a value stored by a program. Variables help us store information and reuse it." },
            { heading: "2. Creating Variables", content: "Use the assignment operator = to assign a value. Python does not require you to declare a variable type separately." },
            { heading: "3. Variable Naming Rules", content: "Names can contain letters, numbers and underscores. They cannot start with a number or contain spaces. Python variable names are case-sensitive." },
            { heading: "4. Updating Variables", content: "You can assign a new value to an existing variable. Python uses the latest assigned value." }
        ],
        syntax: `variable_name = value`,
        example: `name = "Basha"
age = 22
city = "Bengaluru"

print(name)
print(age)
print(city)`,
        output: `Basha
22
Bengaluru`,
        realWorld: "A student management system stores student names, roll numbers, marks and email addresses using variables.",
        keyPoints: [
            "Variables store values.",
            "Use = for assignment.",
            "Names cannot start with numbers.",
            "Variable names are case-sensitive.",
            "Python is dynamically typed."
        ],
        practice: [
            { question: "Create variables for your name and age.", code: `name = "Basha"
age = 22
print(name)
print(age)`, output: `Basha
22` }
        ],
        questions: [
            { question: "Which operator assigns a value to a variable?", options: ["==", "=", "!=", "+"], answer: "=", explanation: "The = operator assigns a value." },
            { question: "Which is a valid variable name?", options: ["2name", "my name", "my_name", "class"], answer: "my_name", explanation: "Underscores are allowed in variable names. Python keywords such as class cannot be used as variable names." }
        ]
    },
    {
        title: "Data Types",
        description: "Understand the different types of values in Python.",
        explanation: [
            { heading: "1. What are Data Types?", content: "Data types describe the kind of value stored in a variable." },
            { heading: "2. Integer (int)", content: "int stores whole numbers such as 10, 25 and -5." },
            { heading: "3. Float", content: "float stores decimal numbers such as 10.5 and 3.14." },
            { heading: "4. String (str)", content: "str stores text written inside single or double quotation marks." },
            { heading: "5. Boolean (bool)", content: "bool stores either True or False." },
            { heading: "6. Checking Data Types", content: "Use type() to identify the data type of a value." }
        ],
        syntax: `variable = value
print(type(variable))`,
        example: `name = "Basha"
age = 22
height = 5.8
is_student = True

print(type(name))
print(type(age))
print(type(height))
print(type(is_student))`,
        output: `<class 'str'>
<class 'int'>
<class 'float'>
<class 'bool'>`,
        realWorld: "An online store uses strings for product names, integers for stock quantities, floats for prices and booleans for availability.",
        keyPoints: [
            "int stores whole numbers.",
            "float stores decimal values.",
            "str stores text.",
            "bool stores True or False.",
            "type() checks the data type."
        ],
        practice: [
            { question: "Create one variable for each basic data type and print its type.", code: `a = 100
b = 12.5
c = "Python"
d = True

print(type(a))
print(type(b))
print(type(c))
print(type(d))`, output: `<class 'int'>
<class 'float'>
<class 'str'>
<class 'bool'>` }
        ],
        questions: [
            { question: "Which data type stores text?", options: ["int", "float", "str", "bool"], answer: "str", explanation: "str represents string values." }
        ]
    },
    {
        title: "Input and Output",
        description: "Receive information from users and display results.",
        explanation: [
            { heading: "1. Output using print()", content: "The print() function displays values and messages on the screen." },
            { heading: "2. Input using input()", content: "The input() function receives information entered by a user. By default, it returns a string." },
            { heading: "3. Type Conversion", content: "Use int() to convert suitable input into an integer and float() to convert it into a decimal number." },
            { heading: "4. Combining Input and Output", content: "You can collect information, process it and display the result using print()." }
        ],
        syntax: `name = input("Enter name: ")
print(name)`,
        example: `name = input("Enter your name: ")
age = int(input("Enter your age: "))

print("Welcome", name)
print("Your age is", age)`,
        output: `Enter your name: Basha
Enter your age: 22
Welcome Basha
Your age is 22`,
        realWorld: "Registration forms collect user information and display confirmation messages.",
        keyPoints: [
            "input() receives information.",
            "print() displays information.",
            "input() returns a string.",
            "int() converts suitable values to integers.",
            "float() converts suitable values to decimals."
        ],
        practice: [
            { question: "Write a program to add two numbers entered by the user.", code: `a = int(input("Enter first number: "))
b = int(input("Enter second number: "))

print("Total:", a + b)`, output: `Enter first number: 10
Enter second number: 20
Total: 30` }
        ],
        questions: [
            { question: "What does input() return by default?", options: ["int", "float", "str", "bool"], answer: "str", explanation: "input() returns a string by default." }
        ]
    },
    {
        title: "Operators",
        description: "Perform calculations and comparisons using Python operators.",
        explanation: [
            { heading: "1. Arithmetic Operators", content: "Arithmetic operators perform calculations. Examples include +, -, *, /, //, % and **." },
            { heading: "2. Comparison Operators", content: "Comparison operators compare values and return True or False. Examples include ==, !=, >, <, >= and <=." },
            { heading: "3. Logical Operators", content: "and, or and not combine or reverse conditions." },
            { heading: "4. Assignment Operators", content: "Assignment operators assign or update values. Examples include =, +=, -= and *=." }
        ],
        syntax: `result = value1 + value2`,
        example: `a = 10
b = 5

print(a + b)
print(a - b)
print(a * b)
print(a / b)
print(a % b)
print(a > b)`,
        output: `15
5
50
2.0
0
True`,
        realWorld: "Shopping applications use operators to calculate totals, discounts, taxes and compare product stock.",
        keyPoints: [
            "+ addition",
            "- subtraction",
            "* multiplication",
            "/ division",
            "// floor division",
            "% modulus",
            "** exponentiation",
            "== equality comparison",
            "and, or, not logical operators"
        ],
        practice: [
            { question: "Calculate the total and average of three marks.", code: `a = 80
b = 90
c = 70

total = a + b + c
average = total / 3

print("Total:", total)
print("Average:", average)`, output: `Total: 240
Average: 80.0` }
        ],
        questions: [
            { question: "Which operator calculates the remainder?", options: ["/", "//", "%", "**"], answer: "%", explanation: "% is the modulus operator. For example, 10 % 3 returns 1." }
        ]
    },
    {
        title: "Conditional Statements",
        description: "Make decisions using if, elif and else.",
        explanation: [
            { heading: "1. What are Conditions?", content: "Conditions allow a program to choose what to execute based on whether an expression is True or False." },
            { heading: "2. if Statement", content: "The if statement executes a block when its condition is True." },
            { heading: "3. else Statement", content: "The else statement executes when the if condition is False." },
            { heading: "4. elif Statement", content: "elif checks additional conditions when previous conditions are False." },
            { heading: "5. Indentation", content: "Python uses indentation to identify blocks of code. Consistent indentation is important." }
        ],
        syntax: `if condition:
    statement
elif another_condition:
    statement
else:
    statement`,
        example: `age = 20

if age >= 18:
    print("Eligible to vote")
else:
    print("Not eligible")`,
        output: `Eligible to vote`,
        realWorld: "A login system checks whether credentials are valid before allowing access to an account.",
        keyPoints: [
            "if checks a condition.",
            "elif checks another condition.",
            "else handles remaining cases.",
            "Indentation defines code blocks.",
            "Conditions usually return True or False."
        ],
        practice: [
            { question: "Check whether a number is positive, negative or zero.", code: `number = 10

if number > 0:
    print("Positive")
elif number < 0:
    print("Negative")
else:
    print("Zero")`, output: "Positive" }
        ],
        questions: [
            { question: "Which keyword checks another condition?", options: ["else", "elif", "for", "def"], answer: "elif", explanation: "elif means else if. It checks another condition if previous conditions are False." }
        ]
    },
    {
        title: "Loops",
        description: "Repeat statements using for and while loops.",
        explanation: [
            { heading: "1. What is a Loop?", content: "A loop executes a block of code repeatedly. Loops reduce repeated code." },
            { heading: "2. for Loop", content: "A for loop iterates over a sequence such as a list, string or range." },
            { heading: "3. range()", content: "range() generates a sequence of numbers. The ending value is excluded." },
            { heading: "4. while Loop", content: "A while loop repeats as long as its condition remains True." },
            { heading: "5. break and continue", content: "break exits a loop. continue skips the current iteration and moves to the next one." }
        ],
        syntax: `for variable in sequence:
    statements

while condition:
    statements`,
        example: `for i in range(1, 6):
    print(i)

count = 1

while count <= 3:
    print("Hello")
    count += 1`,
        output: `1
2
3
4
5
Hello
Hello
Hello`,
        realWorld: "A library application uses loops to display all available books or process multiple student records.",
        keyPoints: [
            "for iterates over sequences.",
            "while repeats while a condition is True.",
            "range() generates number sequences.",
            "break exits a loop.",
            "continue skips an iteration."
        ],
        practice: [
            { question: "Print multiplication table of 5.", code: `for i in range(1, 11):
    print(5, "x", i, "=", 5 * i)`, output: `5 x 1 = 5
5 x 2 = 10
5 x 3 = 15
...
5 x 10 = 50` }
        ],
        questions: [
            { question: "Which keyword exits a loop?", options: ["skip", "stop", "break", "continue"], answer: "break", explanation: "break immediately exits the loop." }
        ]
    },
    {
        title: "Functions",
        description: "Create reusable blocks of code using functions.",
        explanation: [
            { heading: "1. What is a Function?", content: "A function is a reusable block of code designed to perform a particular task." },
            { heading: "2. Defining Functions", content: "Use the def keyword followed by a function name and parentheses." },
            { heading: "3. Parameters and Arguments", content: "Parameters are names defined in a function. Arguments are actual values passed when calling it." },
            { heading: "4. return Statement", content: "return sends a result back to the code that called the function." }
        ],
        syntax: `def function_name(parameters):
    statements
    return result`,
        example: `def add(a, b):
    result = a + b
    return result

answer = add(10, 20)
print(answer)`,
        output: "30",
        realWorld: "An online shopping application can use a calculate_total() function to calculate order amounts whenever required.",
        keyPoints: [
            "def defines a function.",
            "Functions help reuse code.",
            "Parameters receive arguments.",
            "return sends back a result.",
            "A function runs when called."
        ],
        practice: [
            { question: "Create a function to calculate the square of a number.", code: `def square(number):
    return number * number

print(square(5))`, output: "25" }
        ],
        questions: [
            { question: "Which keyword defines a function?", options: ["function", "def", "create", "return"], answer: "def", explanation: "Python uses def to define functions." }
        ]
    },
    {
        title: "Lists and Tuples",
        description: "Store multiple values using lists and tuples.",
        explanation: [
            { heading: "1. What is a List?", content: "A list stores multiple values in a single variable. Lists use square brackets and are mutable." },
            { heading: "2. List Indexing", content: "List indexing starts at zero. The first element has index 0, the second has index 1 and so on." },
            { heading: "3. List Methods", content: "append() adds an item, remove() removes a matching item and pop() removes an item by index or the last item." },
            { heading: "4. What is a Tuple?", content: "A tuple stores multiple values using parentheses. Tuples are immutable, so their elements cannot be reassigned." },
            { heading: "5. List vs Tuple", content: "Lists are useful for collections that change. Tuples are useful for fixed collections of values." }
        ],
        syntax: `my_list = [value1, value2]
my_tuple = (value1, value2)`,
        example: `fruits = ["Apple", "Mango", "Orange"]

fruits.append("Banana")

colors = ("Red", "Green", "Blue")

print(fruits)
print(fruits[0])
print(colors[1])`,
        output: `['Apple', 'Mango', 'Orange', 'Banana']
Apple
Green`,
        realWorld: "An online store can use lists to maintain products and tuples to store fixed coordinate values.",
        keyPoints: [
            "Lists use square brackets [].",
            "Tuples use parentheses ().",
            "Lists are mutable.",
            "Tuples are immutable.",
            "Indexing starts from zero.",
            "append() adds an element to a list."
        ],
        practice: [
            { question: "Create a list of five subjects and print the first subject.", code: `subjects = ["Python", "Java", "SQL", "HTML", "React"]

print(subjects[0])`, output: "Python" }
        ],
        questions: [
            { question: "Which collection is mutable?", options: ["Tuple", "List", "Both are immutable", "Neither"], answer: "List", explanation: "List elements can be modified, while tuples are immutable." }
        ]
    }
];

function PythonBeginner() {
    const navigate = useNavigate();

    const [activeTopic, setActiveTopic] = useState(0);
    const [completedTopics, setCompletedTopics] = useState([]);
    const [loadingProgress, setLoadingProgress] = useState(true);
    const [savingProgress, setSavingProgress] = useState(false);

    const [selectedAnswers, setSelectedAnswers] = useState({});
    const [quizSubmitted, setQuizSubmitted] = useState(false);
    const [savingQuiz, setSavingQuiz] = useState(false);
    const [quizSaved, setQuizSaved] = useState(false);
    const [quizSaveError, setQuizSaveError] = useState("");
    const [autoCompletionError, setAutoCompletionError] = useState("");

    const topic = topics[activeTopic];

    // Load saved lesson progress
    useEffect(() => {
        let isMounted = true;

        const fetchProgress = async () => {
            try {
                const token = localStorage.getItem("accessToken");

                if (!token) return;

                const response = await API.get("learning/progress/", {
                    params: {
                        subject: "Python",
                        level: "Beginner"
                    },
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                if (!isMounted) return;

                const completed = response.data
                    .filter(item => item.is_completed)
                    .map(item => {
                        const match = (item.topic_key || "").match(
                            /^python-beginner-(\d+)$/
                        );

                        return match ? Number(match[1]) - 1 : -1;
                    })
                    .filter(index => index >= 0 && index < topics.length);

                const completedSet = [...new Set(completed)];

                setCompletedTopics(completedSet);

                const firstIncomplete = topics.findIndex(
                    (_, index) => !completedSet.includes(index)
                );

                setActiveTopic(
                    firstIncomplete === -1
                        ? topics.length - 1
                        : firstIncomplete
                );

            } catch (error) {
                console.error(
                    "Error loading lesson progress:",
                    error.response?.data || error.message
                );
            } finally {
                if (isMounted) {
                    setLoadingProgress(false);
                }
            }
        };

        fetchProgress();

        return () => {
            isMounted = false;
        };
    }, []);

    // Save lesson completion
    const saveLessonCompletion = async (topicIndex = activeTopic) => {
        if (completedTopics.includes(topicIndex)) {
            return true;
        }

        const token = localStorage.getItem("accessToken");

        if (!token) {
            navigate("/login");
            return false;
        }

        try {
            setSavingProgress(true);

            await API.post(
                "learning/progress/",
                {
                    subject: "Python",
                    level: "Beginner",
                    topic_key: `python-beginner-${topicIndex + 1}`,
                    topic_title: topics[topicIndex].title,
                    is_completed: true
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setCompletedTopics(previous =>
                [...new Set([...previous, topicIndex])]
            );

            return true;

        } catch (error) {
            console.error(
                "Error saving lesson progress:",
                error.response?.data || error.message
            );

            return false;

        } finally {
            setSavingProgress(false);
        }
    };

    // Manual completion
    const markCompleted = async () => {
        if (
            completedTopics.includes(activeTopic) ||
            savingProgress ||
            savingQuiz ||
            loadingProgress
        ) {
            return;
        }

        const saved = await saveLessonCompletion(activeTopic);

        if (!saved) {
            alert("Unable to save lesson progress. Please try again.");
        }
    };

    // Reset quiz
    const resetLessonQuiz = () => {
        setSelectedAnswers({});
        setQuizSubmitted(false);
        setSavingQuiz(false);
        setQuizSaved(false);
        setQuizSaveError("");
        setAutoCompletionError("");
    };

    // Change lesson
    const changeTopic = (index) => {
        if (index < 0 || index >= topics.length) return;

        setActiveTopic(index);
        resetLessonQuiz();
    };

    const goNext = () => {
        if (activeTopic < topics.length - 1) {
            changeTopic(activeTopic + 1);
        }
    };

    const goPrevious = () => {
        if (activeTopic > 0) {
            changeTopic(activeTopic - 1);
        }
    };

    // Calculate score
    const score = topic.questions.filter(
        (item, index) => selectedAnswers[index] === item.answer
    ).length;

    const percentage = Math.round(
        (score / topic.questions.length) * 100
    );

    // Submit quiz and automatically complete passed lesson
    const submitQuiz = async () => {
        if (
            Object.keys(selectedAnswers).length !== topic.questions.length ||
            savingQuiz ||
            savingProgress ||
            (quizSubmitted && !quizSaveError)
        ) {
            return;
        }

        const token = localStorage.getItem("accessToken");

        setQuizSubmitted(true);
        setQuizSaveError("");
        setAutoCompletionError("");

        if (!token) {
            setQuizSaveError("Please login to save your quiz result.");
            return;
        }

        try {
            setSavingQuiz(true);

            await API.post(
                "learning/quizzes/",
                {
                    subject: "Python",
                    level: "Beginner",
                    quiz_name: `${topic.title} Knowledge Check`,
                    score,
                    total_questions: topic.questions.length,
                    percentage
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setQuizSaved(true);

            // 70% or above automatically completes the lesson
            if (
                percentage >= 70 &&
                !completedTopics.includes(activeTopic)
            ) {
                const saved = await saveLessonCompletion(activeTopic);

                if (!saved) {
                    setAutoCompletionError(
                        "You passed the quiz, but lesson progress could not be saved. Please retry."
                    );
                }
            }

        } catch (error) {
            console.error(
                "Error saving quiz result:",
                error.response?.data || error.message
            );

            setQuizSaveError(
                "Your answers were evaluated, but the quiz result could not be saved. Please try again."
            );

        } finally {
            setSavingQuiz(false);
        }
    };

    // Retry lesson completion only
    const retryLessonCompletion = async () => {
        if (savingProgress || savingQuiz) return;

        const saved = await saveLessonCompletion(activeTopic);

        if (saved) {
            setAutoCompletionError("");
        } else {
            setAutoCompletionError(
                "Unable to save lesson progress. Please try again."
            );
        }
    };

    // Overall progress
    const progress = Math.round(
        (completedTopics.length / topics.length) * 100
    );

    return (
        <div className="beginner-container">

            <nav className="beginner-navbar">
                <h2>InterviewMate</h2>

                <button onClick={() => navigate("/learning/python")}>
                    Back to Python Course
                </button>
            </nav>

            <div className="beginner-header">
                <div>
                    <span className="beginner-tag">
                        PYTHON LEARNING PATH
                    </span>

                    <h1>Python Beginner Course 🐍</h1>

                    <p>
                        Learn Python step by step with practical examples.
                    </p>
                </div>

                <div className="beginner-progress">
                    <h3>{progress}% Completed</h3>

                    <div className="beginner-progress-track">
                        <div
                            className="beginner-progress-fill"
                            style={{ width: `${progress}%` }}
                        />
                    </div>

                    <small>
                        {completedTopics.length} of {topics.length} lessons completed
                    </small>

                    {loadingProgress && (
                        <small>Loading saved progress...</small>
                    )}
                </div>
            </div>

            <div className="beginner-layout">

                <aside className="beginner-sidebar">
                    <h3>Course Contents</h3>

                    {topics.map((item, index) => (
                        <button
                            key={index}
                            className={`beginner-topic ${
                                activeTopic === index ? "active" : ""
                            }`}
                            onClick={() => changeTopic(index)}
                        >
                            <span>
                                {completedTopics.includes(index)
                                    ? "✓"
                                    : index + 1}
                            </span>

                            {item.title}
                        </button>
                    ))}

                    <div className="beginner-quiz-link">
                        <h4>Ready to test yourself?</h4>

                        <p>Take the Python Beginner assessment.</p>

                        <button
                            onClick={() =>
                                navigate("/learning/python/beginner/quiz")
                            }
                        >
                            Start Beginner Quiz
                        </button>

                        <button
                            onClick={() =>
                                navigate("/learning/python/beginner/editor")
                            }
                        >
                            Open Python Code Editor
                        </button>
                    </div>
                </aside>

                <main className="beginner-lesson">

                    <span className="lesson-label">
                        LESSON {activeTopic + 1} OF {topics.length}
                    </span>

                    <h1>{topic.title}</h1>

                    <p className="lesson-description">
                        {topic.description}
                    </p>

                    <div className="lesson-section">
                        <h2>📖 Detailed Explanation</h2>

                        {topic.explanation.map((item, index) => (
                            <div key={index}>
                                <h3>{item.heading}</h3>
                                <p>{item.content}</p>
                            </div>
                        ))}
                    </div>

                    <div className="lesson-section">
                        <h2>📝 Syntax</h2>
                        <pre><code>{topic.syntax}</code></pre>
                    </div>

                    <div className="lesson-section">
                        <h2>💻 Practical Code Example</h2>
                        <pre><code>{topic.example}</code></pre>
                    </div>

                    <div className="lesson-section">
                        <h2>🖥️ Expected Output</h2>
                        <pre><code>{topic.output}</code></pre>
                    </div>

                    <div className="lesson-section real-world-section">
                        <h2>🌍 Real-World Application</h2>
                        <p>{topic.realWorld}</p>
                    </div>

                    <div className="lesson-section">
                        <h2>⭐ Important Key Points</h2>

                        <ul>
                            {topic.keyPoints.map((point, index) => (
                                <li key={index}>{point}</li>
                            ))}
                        </ul>
                    </div>

                    <div className="lesson-section">
                        <h2>🎯 Practice Programs</h2>

                        {topic.practice.map((item, index) => (
                            <div key={index}>
                                <h3>Practice {index + 1}</h3>
                                <p>{item.question}</p>

                                <pre><code>{item.code}</code></pre>

                                <details>
                                    <summary>Show expected output</summary>
                                    <pre><code>{item.output}</code></pre>
                                </details>
                            </div>
                        ))}
                    </div>

                    {/* Knowledge Check */}
                    <div className="lesson-section">
                        <h2>🧠 Knowledge Check</h2>

                        <p>
                            Answer all questions and submit to see your score.
                        </p>

                        <p>
                            Questions answered:{" "}
                            {Object.keys(selectedAnswers).length}
                            {" / "}
                            {topic.questions.length}
                        </p>

                        {topic.questions.map((item, index) => (
                            <div
                                key={index}
                                className="knowledge-question"
                                style={{
                                    padding: "18px",
                                    marginBottom: "20px",
                                    borderRadius: "10px",
                                    border: "1px solid #334155"
                                }}
                            >
                                <h3>
                                    {index + 1}. {item.question}
                                </h3>

                                {item.options.map((option, optionIndex) => {
                                    const isCorrect = option === item.answer;
                                    const isSelected =
                                        selectedAnswers[index] === option;

                                    let background = "#172238";
                                    let border = "1px solid #334155";

                                    if (quizSubmitted && isCorrect) {
                                        background = "#14532d";
                                        border = "2px solid #22c55e";
                                    } else if (
                                        quizSubmitted &&
                                        isSelected &&
                                        !isCorrect
                                    ) {
                                        background = "#7f1d1d";
                                        border = "2px solid #ef4444";
                                    } else if (isSelected) {
                                        background = "#3730a3";
                                        border = "2px solid #818cf8";
                                    }

                                    return (
                                        <label
                                            key={optionIndex}
                                            style={{
                                                display: "block",
                                                padding: "12px",
                                                margin: "8px 0",
                                                borderRadius: "8px",
                                                cursor: quizSubmitted
                                                    ? "default"
                                                    : "pointer",
                                                border,
                                                background
                                            }}
                                        >
                                            <input
                                                type="radio"
                                                name={`question-${activeTopic}-${index}`}
                                                value={option}
                                                checked={isSelected}
                                                disabled={quizSubmitted}
                                                onChange={() =>
                                                    setSelectedAnswers(previous => ({
                                                        ...previous,
                                                        [index]: option
                                                    }))
                                                }
                                            />

                                            {" "}
                                            {String.fromCharCode(65 + optionIndex)}. {option}

                                            {quizSubmitted && isCorrect && (
                                                <strong> ✓ Correct</strong>
                                            )}

                                            {quizSubmitted &&
                                                isSelected &&
                                                !isCorrect && (
                                                    <strong> ✗ Incorrect</strong>
                                                )}
                                        </label>
                                    );
                                })}

                                {quizSubmitted && (
                                    <div
                                        style={{
                                            marginTop: "15px",
                                            padding: "12px",
                                            borderRadius: "8px",
                                            background: "#0f172a"
                                        }}
                                    >
                                        <p>
                                            <strong>
                                                {selectedAnswers[index] === item.answer
                                                    ? "✓ Correct Answer!"
                                                    : "✗ Incorrect Answer"}
                                            </strong>
                                        </p>

                                        <p>
                                            <strong>Correct Answer:</strong>{" "}
                                            {item.answer}
                                        </p>

                                        <p>{item.explanation}</p>
                                    </div>
                                )}
                            </div>
                        ))}

                        {!quizSubmitted ? (
                            <button
                                onClick={submitQuiz}
                                disabled={
                                    Object.keys(selectedAnswers).length !==
                                        topic.questions.length ||
                                    savingQuiz ||
                                    savingProgress
                                }
                            >
                                {savingQuiz
                                    ? "Saving Quiz..."
                                    : "Submit Answers"}
                            </button>
                        ) : (
                            <div style={{ marginTop: "20px" }}>

                                <h3>
                                    Your Score: {score} / {topic.questions.length}
                                </h3>

                                <h3>Percentage: {percentage}%</h3>

                                <p>
                                    {score === topic.questions.length
                                        ? "Excellent! Perfect score. 🎉"
                                        : score >= topic.questions.length / 2
                                            ? "Good work! Keep practising. 👍"
                                            : "Keep learning and try again. 💪"}
                                </p>

                                {percentage >= 70 ? (
                                    <p style={{ color: "#22c55e", fontWeight: "bold" }}>
                                        🎯 You passed! Required score: 70%
                                    </p>
                                ) : (
                                    <p style={{ color: "#f59e0b" }}>
                                        You need at least 70% to complete this lesson.
                                    </p>
                                )}

                                {savingQuiz && (
                                    <p>Saving your quiz result...</p>
                                )}

                                {quizSaved && (
                                    <p style={{ color: "#22c55e" }}>
                                        ✓ Quiz result saved successfully!
                                    </p>
                                )}

                                {quizSaved &&
                                    percentage >= 70 &&
                                    completedTopics.includes(activeTopic) && (
                                        <p style={{ color: "#22c55e", fontWeight: "bold" }}>
                                            🎉 Congratulations! Lesson completed automatically!
                                        </p>
                                    )}

                                {quizSaveError && (
                                    <div>
                                        <p style={{ color: "#ef4444" }}>
                                            {quizSaveError}
                                        </p>

                                        <button
                                            onClick={submitQuiz}
                                            disabled={savingQuiz || savingProgress}
                                        >
                                            {savingQuiz
                                                ? "Retrying..."
                                                : "Retry Saving Quiz Result"}
                                        </button>
                                    </div>
                                )}

                                {autoCompletionError && (
                                    <div>
                                        <p style={{ color: "#ef4444" }}>
                                            {autoCompletionError}
                                        </p>

                                        <button
                                            onClick={retryLessonCompletion}
                                            disabled={savingProgress || savingQuiz}
                                        >
                                            {savingProgress
                                                ? "Saving..."
                                                : "Retry Lesson Completion"}
                                        </button>
                                    </div>
                                )}

                                <button
                                    onClick={resetLessonQuiz}
                                    disabled={savingQuiz || savingProgress}
                                    style={{ marginTop: "12px" }}
                                >
                                    ↻ Retake Quiz
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Lesson Navigation */}
                    <div className="lesson-actions">

                        <button
                            className="previous-btn"
                            onClick={goPrevious}
                            disabled={activeTopic === 0}
                        >
                            ← Previous
                        </button>

                        <button
                            className="complete-btn"
                            onClick={markCompleted}
                            disabled={
                                completedTopics.includes(activeTopic) ||
                                savingProgress ||
                                savingQuiz ||
                                loadingProgress
                            }
                        >
                            {savingProgress
                                ? "Saving..."
                                : completedTopics.includes(activeTopic)
                                    ? "✓ Completed"
                                    : "Mark as Completed"}
                        </button>

                        <button
                            className="next-btn"
                            onClick={goNext}
                            disabled={activeTopic === topics.length - 1}
                        >
                            Next Lesson →
                        </button>

                    </div>

                </main>
            </div>
        </div>
    );
}

export default PythonBeginner;
