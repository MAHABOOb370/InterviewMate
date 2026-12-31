
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const topics = [
    {
        title: "CSS Flexbox",
        description: "Learn to create flexible layouts and align elements easily using CSS Flexbox.",
        explanation: [
            { heading: "1. What is Flexbox?", content: "Flexbox is a CSS layout system used to arrange elements in rows or columns. It makes alignment and spacing easier." },
            { heading: "2. display: flex", content: "The display: flex property turns an element into a flex container. Its direct children become flex items." },
            { heading: "3. justify-content", content: "justify-content aligns flex items along the main axis. Common values are center, space-between, space-around, and flex-start." },
            { heading: "4. align-items and flex-direction", content: "align-items controls alignment along the cross axis. flex-direction decides whether items appear in a row or column." }
        ],
        syntax: `.container {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    gap: 20px;
}`,
        example: `<!DOCTYPE html>
<html>
<head>
<style>
.container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: lightblue;
    padding: 20px;
}
.box {
    background: navy;
    color: white;
    padding: 20px;
}
</style>
</head>
<body>
<div class="container">
    <div class="box">One</div>
    <div class="box">Two</div>
    <div class="box">Three</div>
</div>
</body>
</html>`,
        output: "Three boxes appear in one row with equal space distributed between them.",
        realWorld: "Navigation bars, card layouts, login forms, and website headers commonly use Flexbox.",
        keyPoints: [
            "display: flex creates a flex container.",
            "flex-direction controls the layout direction.",
            "justify-content aligns items on the main axis.",
            "align-items controls cross-axis alignment.",
            "gap adds space between flex items.",
            "flex-wrap allows items to move to another line."
        ],
        practice: [
            {
                question: "Create a Flexbox container that centers three boxes horizontally and vertically.",
                code: `.container {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 15px;
    min-height: 200px;
}`,
                output: "The three boxes are centered horizontally and vertically inside the container."
            },
            {
                question: "Arrange items vertically using Flexbox.",
                code: `.container {
    display: flex;
    flex-direction: column;
    gap: 10px;
}`,
                output: "The child elements appear one below another."
            }
        ],
        questions: [
            {
                question: "Which property creates a Flexbox container?",
                options: ["position: flex", "display: flex", "flex: display", "layout: flex"],
                answer: 1,
                explanation: "display: flex activates Flexbox on an element."
            },
            {
                question: "Which property aligns items along the main axis?",
                options: ["align-items", "flex-wrap", "justify-content", "flex-grow"],
                answer: 2,
                explanation: "justify-content controls alignment along the main axis."
            },
            {
                question: "Which property changes the direction of flex items?",
                options: ["flex-direction", "align-items", "gap", "position"],
                answer: 0,
                explanation: "flex-direction controls row or column arrangement."
            }
        ]
    },
    {
        title: "CSS Grid",
        description: "Create professional two-dimensional layouts using rows and columns.",
        explanation: [
            { heading: "1. What is CSS Grid?", content: "CSS Grid is a two-dimensional layout system. It allows developers to arrange elements using rows and columns." },
            { heading: "2. display: grid", content: "The display: grid property creates a grid container. Its direct children become grid items." },
            { heading: "3. grid-template-columns", content: "This property defines the number and size of columns. For example, repeat(3, 1fr) creates three equal-width columns." },
            { heading: "4. gap and grid-template-rows", content: "gap controls the spacing between grid items. grid-template-rows defines the size of grid rows." }
        ],
        syntax: `.container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: auto;
    gap: 20px;
}`,
        example: `<!DOCTYPE html>
<html>
<head>
<style>
.container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 15px;
}
.box {
    background: teal;
    color: white;
    padding: 30px;
    text-align: center;
}
</style>
</head>
<body>
<div class="container">
    <div class="box">One</div>
    <div class="box">Two</div>
    <div class="box">Three</div>
    <div class="box">Four</div>
    <div class="box">Five</div>
    <div class="box">Six</div>
</div>
</body>
</html>`,
        output: "Six boxes appear in a grid with three columns and two rows.",
        realWorld: "CSS Grid is useful for product galleries, dashboards, photo galleries, and complete website layouts.",
        keyPoints: [
            "display: grid creates a grid container.",
            "Grid supports rows and columns.",
            "grid-template-columns defines column sizes.",
            "grid-template-rows defines row sizes.",
            "gap adds spacing between grid items.",
            "The fr unit distributes available space."
        ],
        practice: [
            {
                question: "Create a two-column grid with equal-width columns.",
                code: `.container {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
}`,
                output: "The grid displays two equal-width columns."
            },
            {
                question: "Create a four-column responsive grid.",
                code: `.container {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 15px;
}`,
                output: "The container displays four equal-width columns on sufficiently wide screens."
            }
        ],
        questions: [
            {
                question: "Which CSS property creates a Grid layout?",
                options: ["display: block", "display: grid", "position: grid", "grid: display"],
                answer: 1,
                explanation: "display: grid creates a grid formatting context."
            },
            {
                question: "What does 1fr represent?",
                options: ["One fixed pixel", "One percentage", "One fraction of available space", "One row"],
                answer: 2,
                explanation: "The fr unit distributes available space proportionally."
            },
            {
                question: "Which property controls spacing between grid items?",
                options: ["gap", "float", "z-index", "overflow"],
                answer: 0,
                explanation: "gap defines spacing between grid rows and columns."
            }
        ]
    },
    {
        title: "CSS Positioning",
        description: "Control the exact placement of elements using CSS positioning properties.",
        explanation: [
            { heading: "1. What is Positioning?", content: "CSS positioning controls where an element appears on a webpage." },
            { heading: "2. Relative Position", content: "position: relative moves an element relative to its normal position. The original space remains reserved." },
            { heading: "3. Absolute Position", content: "position: absolute removes an element from normal document flow and positions it relative to its nearest positioned ancestor." },
            { heading: "4. Fixed and Sticky", content: "Fixed elements remain positioned relative to the viewport. Sticky elements behave normally until they reach a specified scroll position." },
            { heading: "5. z-index", content: "z-index controls the stacking order of positioned elements and certain other stacking-context participants." }
        ],
        syntax: `.parent {
    position: relative;
}

.child {
    position: absolute;
    top: 10px;
    right: 10px;
}

.header {
    position: sticky;
    top: 0;
    z-index: 100;
}`,
        example: `<!DOCTYPE html>
<html>
<head>
<style>
.container {
    position: relative;
    width: 300px;
    height: 180px;
    background: lightblue;
}
.badge {
    position: absolute;
    top: 10px;
    right: 10px;
    background: red;
    color: white;
    padding: 10px;
}
</style>
</head>
<body>
<div class="container">
    Product Card
    <span class="badge">Sale</span>
</div>
</body>
</html>`,
        output: "A blue product card appears with a red Sale badge positioned at its top-right corner.",
        realWorld: "Positioning is used for notification badges, sticky navigation bars, floating buttons, and pop-up labels.",
        keyPoints: [
            "static is the default position.",
            "relative moves an element from its normal position.",
            "absolute uses a positioned ancestor when available.",
            "fixed positions an element relative to the viewport.",
            "sticky combines normal and fixed-like scrolling behavior.",
            "z-index controls stacking order within stacking contexts."
        ],
        practice: [
            {
                question: "Position a notification badge at the top-right corner of a card.",
                code: `.card {
    position: relative;
}

.badge {
    position: absolute;
    top: 0;
    right: 0;
}`,
                output: "The badge appears at the top-right corner of the card."
            },
            {
                question: "Create a navigation bar that sticks to the top while scrolling.",
                code: `.navbar {
    position: sticky;
    top: 0;
    z-index: 100;
}`,
                output: "The navigation bar sticks to the top after reaching the viewport's top edge."
            }
        ],
        questions: [
            {
                question: "Which position value places an element relative to the viewport?",
                options: ["relative", "absolute", "fixed", "static"],
                answer: 2,
                explanation: "position: fixed positions an element relative to the viewport."
            },
            {
                question: "Which property controls stacking order?",
                options: ["display", "z-index", "float", "overflow"],
                answer: 1,
                explanation: "z-index controls the stacking order within stacking contexts."
            },
            {
                question: "Which position value is useful for a sticky navbar?",
                options: ["sticky", "static", "inherit", "none"],
                answer: 0,
                explanation: "position: sticky allows an element to stick at a specified scroll position."
            }
        ]
    },
    {
        title: "Responsive Web Design",
        description: "Build websites that adapt to desktops, tablets, and mobile devices.",
        explanation: [
            { heading: "1. What is Responsive Design?", content: "Responsive web design makes webpages adjust to different screen sizes and devices." },
            { heading: "2. Viewport Meta Tag", content: "The viewport meta tag helps mobile browsers use the device width as the layout viewport." },
            { heading: "3. Flexible Layouts", content: "Use percentages, flexible containers, Flexbox, and Grid instead of relying only on fixed pixel widths." },
            { heading: "4. Responsive Images", content: "Images should scale within their containers. max-width: 100% prevents images from overflowing their parent." }
        ],
        syntax: `/* Viewport tag in HTML */
<meta name="viewport"
content="width=device-width, initial-scale=1.0">

/* Flexible image */
img {
    max-width: 100%;
    height: auto;
}

/* Flexible container */
.container {
    width: 90%;
    max-width: 1200px;
    margin: auto;
}`,
        example: `<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
.container {
    width: 90%;
    max-width: 1000px;
    margin: auto;
    background: lightblue;
    padding: 20px;
}
img {
    max-width: 100%;
    height: auto;
}
</style>
</head>
<body>
<div class="container">
    <h2>Responsive Website</h2>
    <p>This container adjusts to the available screen width.</p>
</div>
</body>
</html>`,
        output: "The container adjusts to the screen width while staying within its maximum width.",
        realWorld: "Responsive design helps users access shopping websites, learning platforms, and banking applications on mobile phones and computers.",
        keyPoints: [
            "Responsive design supports different screen sizes.",
            "Use the viewport meta tag.",
            "Prefer flexible widths where suitable.",
            "Use max-width: 100% for responsive images.",
            "Flexbox and Grid help create flexible layouts.",
            "Test layouts at different viewport sizes."
        ],
        practice: [
            {
                question: "Make an image responsive.",
                code: `img {
    max-width: 100%;
    height: auto;
}`,
                output: "The image scales down to fit its parent without losing its proportions."
            },
            {
                question: "Create a centered container with a maximum width.",
                code: `.container {
    width: 90%;
    max-width: 1100px;
    margin: 0 auto;
}`,
                output: "The container uses 90% of available width until reaching 1100px and stays centered."
            }
        ],
        questions: [
            {
                question: "Which HTML tag helps configure the mobile viewport?",
                options: ["meta viewport", "footer", "section", "script"],
                answer: 0,
                explanation: "The viewport meta tag configures the layout viewport on mobile browsers."
            },
            {
                question: "Which CSS property helps prevent image overflow?",
                options: ["max-width: 100%", "position: fixed", "z-index: 10", "display: none"],
                answer: 0,
                explanation: "max-width: 100% limits the image width to its containing element."
            },
            {
                question: "What is the main goal of responsive design?",
                options: ["Use only desktop screens", "Adapt layouts to different screen sizes", "Remove all images", "Disable CSS"],
                answer: 1,
                explanation: "Responsive design adapts the layout to different devices and screen sizes."
            }
        ]
    },
    {
        title: "CSS Media Queries",
        description: "Apply different CSS styles based on screen size and device characteristics.",
        explanation: [
            { heading: "1. What are Media Queries?", content: "Media queries allow CSS rules to apply only when certain conditions are true, such as a minimum or maximum viewport width." },
            { heading: "2. max-width", content: "max-width applies styles when the viewport width is equal to or smaller than the specified value." },
            { heading: "3. min-width", content: "min-width applies styles when the viewport width is equal to or greater than the specified value." },
            { heading: "4. Mobile-first Design", content: "Mobile-first design starts with styles for smaller screens and adds enhancements for wider screens using min-width queries." }
        ],
        syntax: `/* Mobile styles */
.container {
    grid-template-columns: 1fr;
}

/* Tablet and larger */
@media (min-width: 768px) {
    .container {
        grid-template-columns: repeat(2, 1fr);
    }
}

/* Desktop */
@media (min-width: 1024px) {
    .container {
        grid-template-columns: repeat(3, 1fr);
    }
}`,
        example: `<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
.container {
    display: grid;
    grid-template-columns: 1fr;
    gap: 15px;
}
.box {
    background: teal;
    color: white;
    padding: 30px;
}
@media (min-width: 600px) {
    .container {
        grid-template-columns: repeat(2, 1fr);
    }
}
@media (min-width: 900px) {
    .container {
        grid-template-columns: repeat(3, 1fr);
    }
}
</style>
</head>
<body>
<div class="container">
    <div class="box">One</div>
    <div class="box">Two</div>
    <div class="box">Three</div>
</div>
</body>
</html>`,
        output: "The boxes appear in one column on small screens, two columns at widths of 600px or more, and three columns at widths of 900px or more.",
        realWorld: "Media queries help a website change its navigation, product grids, text sizes, and spacing based on screen width.",
        keyPoints: [
            "@media starts a media query.",
            "max-width targets smaller or equal viewport widths.",
            "min-width targets larger or equal viewport widths.",
            "Mobile-first design starts with smaller screens.",
            "Media queries can change layout, spacing, and typography.",
            "Choose breakpoints based on the content and layout."
        ],
        practice: [
            {
                question: "Change a two-column layout into one column below 600px.",
                code: `.container {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
}

@media (max-width: 600px) {
    .container {
        grid-template-columns: 1fr;
    }
}`,
                output: "The layout changes to one column when the viewport is 600px wide or smaller."
            },
            {
                question: "Increase the heading size on desktop screens.",
                code: `h1 {
    font-size: 24px;
}

@media (min-width: 1024px) {
    h1 {
        font-size: 40px;
    }
}`,
                output: "The heading becomes 40px when the viewport is at least 1024px wide."
            }
        ],
        questions: [
            {
                question: "Which keyword starts a CSS media query?",
                options: ["@screen", "@responsive", "@media", "@device"],
                answer: 2,
                explanation: "@media is used to define CSS media queries."
            },
            {
                question: "What does max-width: 600px mean?",
                options: ["Only widths above 600px", "Widths equal to or below 600px", "Exactly 600px only", "All screen heights"],
                answer: 1,
                explanation: "max-width applies when the viewport is no wider than 600px."
            },
            {
                question: "Which approach starts with styles for smaller screens?",
                options: ["Desktop-first", "Mobile-first", "Print-first", "Grid-first"],
                answer: 1,
                explanation: "Mobile-first starts with small-screen styles and enhances them for larger screens."
            }
        ]
    },
    {
        title: "CSS Transitions and Animations",
        description: "Make webpages more interactive with smooth transitions and keyframe animations.",
        explanation: [
            { heading: "1. What is a Transition?", content: "A CSS transition smoothly changes a property value over a specified duration when its value changes." },
            { heading: "2. transition-duration", content: "transition-duration specifies how long the transition takes." },
            { heading: "3. CSS Animations", content: "CSS animations can create sequences of style changes using @keyframes." },
            { heading: "4. animation properties", content: "animation-name, animation-duration, animation-delay, animation-iteration-count, and animation-timing-function control animation behavior." }
        ],
        syntax: `.button {
    background: blue;
    transition: background 0.3s ease,
                transform 0.3s ease;
}

.button:hover {
    background: darkblue;
    transform: scale(1.05);
}

@keyframes slide {
    from {
        transform: translateX(0);
    }
    to {
        transform: translateX(100px);
    }
}

.box {
    animation: slide 2s ease infinite alternate;
}`,
        example: `<!DOCTYPE html>
<html>
<head>
<style>
.button {
    padding: 15px 25px;
    background: royalblue;
    color: white;
    border: none;
    transition: transform 0.3s ease,
                background 0.3s ease;
}
.button:hover {
    background: navy;
    transform: scale(1.1);
}
@keyframes move {
    from { transform: translateX(0); }
    to { transform: translateX(100px); }
}
.box {
    width: 50px;
    height: 50px;
    background: tomato;
    animation: move 2s infinite alternate;
}
</style>
</head>
<body>
<button class="button">Hover Me</button>
<div class="box"></div>
</body>
</html>`,
        output: "Hovering over the button smoothly changes its background and size. The colored box moves from side to side.",
        realWorld: "Transitions and animations are used for interactive buttons, loading indicators, banners, menus, and visual feedback.",
        keyPoints: [
            "transition creates smooth property changes.",
            "transition-duration controls transition time.",
            ":hover applies styles when a pointer hovers over an element.",
            "@keyframes defines animation stages.",
            "animation-duration controls animation length.",
            "Use animation carefully to avoid distracting users."
        ],
        practice: [
            {
                question: "Create a button that grows slightly on hover.",
                code: `.button {
    transition: transform 0.3s ease;
}

.button:hover {
    transform: scale(1.1);
}`,
                output: "The button smoothly grows to 110% of its original size when hovered."
            },
            {
                question: "Create a simple infinite animation.",
                code: `@keyframes fade {
    from { opacity: 0; }
    to { opacity: 1; }
}

.box {
    animation: fade 2s infinite alternate;
}`,
                output: "The box repeatedly fades between transparent and fully visible."
            }
        ],
        questions: [
            {
                question: "Which property controls the time taken by a transition?",
                options: ["transition-duration", "animation-name", "display", "z-index"],
                answer: 0,
                explanation: "transition-duration defines how long a transition takes."
            },
            {
                question: "Which rule defines CSS animation stages?",
                options: ["@media", "@keyframes", "@import", "@font-face"],
                answer: 1,
                explanation: "@keyframes defines the stages of an animation."
            },
            {
                question: "Which pseudo-class applies styles when hovering?",
                options: [":active", ":focus", ":hover", ":visited"],
                answer: 2,
                explanation: ":hover applies styles when the pointer is over an element."
            }
        ]
    },
    {
        title: "Advanced Forms and Styling",
        description: "Build attractive, accessible, and professional forms using modern HTML and CSS.",
        explanation: [
            { heading: "1. HTML Form Structure", content: "HTML forms collect user information using elements such as form, label, input, select, textarea, and button." },
            { heading: "2. Labels and Accessibility", content: "A label connected to an input using the for and id attributes helps users understand the purpose of each field and improves accessibility." },
            { heading: "3. Form Validation", content: "HTML attributes such as required, minlength, maxlength, min, max, and type help validate user input in the browser." },
            { heading: "4. Professional Form Styling", content: "CSS properties such as padding, border, border-radius, box-shadow, width, and :focus help create clear and attractive forms." }
        ],
        syntax: `<form>
    <label for="email">Email</label>
    <input
        type="email"
        id="email"
        required
    >

    <label for="password">Password</label>
    <input
        type="password"
        id="password"
        minlength="8"
        required
    >

    <button type="submit">Register</button>
</form>

input:focus {
    outline: 2px solid royalblue;
    border-color: royalblue;
}`,
        example: `<!DOCTYPE html>
<html>
<head>
<style>
.form-card {
    max-width: 350px;
    margin: 30px auto;
    padding: 25px;
    background: white;
    box-shadow: 0 4px 15px #ccc;
    border-radius: 12px;
}
input {
    width: 100%;
    padding: 12px;
    margin: 8px 0 15px;
    box-sizing: border-box;
    border: 1px solid #ccc;
    border-radius: 6px;
}
input:focus {
    outline: 2px solid royalblue;
}
button {
    width: 100%;
    padding: 12px;
    background: royalblue;
    color: white;
    border: none;
    border-radius: 6px;
}
</style>
</head>
<body>
<form class="form-card">
    <h2>Register</h2>

    <label for="name">Full Name</label>
    <input type="text" id="name" required>

    <label for="email">Email</label>
    <input type="email" id="email" required>

    <button type="submit">Register</button>
</form>
</body>
</html>`,
        output: "A centered registration form appears with styled input fields and a blue button. The browser checks that required fields are filled and the email has a valid format.",
        realWorld: "Registration pages, login screens, job applications, contact forms, and online checkout pages use these techniques.",
        keyPoints: [
            "Use form to collect user input.",
            "Connect labels and inputs using for and id.",
            "Use required to make fields mandatory.",
            "Use suitable input types such as email and password.",
            "Use :focus to make active fields clear.",
            "Use box-sizing: border-box for predictable sizing.",
            "Client-side validation does not replace server-side validation."
        ],
        practice: [
            {
                question: "Create a required email field with a connected label.",
                code: `<label for="email">Email Address</label>
<input
    type="email"
    id="email"
    name="email"
    required
>`,
                output: "The browser requires an email value and checks its basic email format before a normal form submission."
            },
            {
                question: "Style an input field with rounded corners and a focus effect.",
                code: `input {
    padding: 12px;
    border: 1px solid #ccc;
    border-radius: 8px;
}

input:focus {
    outline: 2px solid royalblue;
    border-color: royalblue;
}`,
                output: "The input has rounded corners and a visible blue focus indicator when selected."
            }
        ],
        questions: [
            {
                question: "Which attribute makes an input mandatory?",
                options: ["checked", "required", "selected", "disabled"],
                answer: 1,
                explanation: "The required attribute prevents normal form submission when the field is empty."
            },
            {
                question: "Which input type provides basic email format validation?",
                options: ["text", "number", "email", "password"],
                answer: 2,
                explanation: "type=email provides built-in browser validation for email-like input."
            },
            {
                question: "Which CSS pseudo-class styles a selected input?",
                options: [":hover", ":visited", ":focus", ":first-child"],
                answer: 2,
                explanation: ":focus applies styles when an element receives focus."
            }
        ]
    }
];

function HTMLCSSIntermediate() {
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

    useEffect(() => {
        let isMounted = true;

        const fetchProgress = async () => {
            const token = localStorage.getItem("accessToken");

            if (!token) {
                navigate("/login");
                return;
            }

            try {
                const response = await API.get("learning/progress/", {
                    params: {
                        subject: "HTML & CSS",
                        level: "Intermediate"
                    },
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                if (!isMounted) return;

                const progressData = Array.isArray(response.data)
                    ? response.data
                    : response.data.results || [];

                const completed = progressData
                    .filter(item => item.is_completed)
                    .map(item => {
                        const match = (item.topic_key || "").match(
                            /^html-css-intermediate-(\d+)$/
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
                    "Error loading HTML & CSS Intermediate progress:",
                    error.response?.data || error.message
                );
            } finally {
                if (isMounted) setLoadingProgress(false);
            }
        };

        fetchProgress();

        return () => {
            isMounted = false;
        };
    }, [navigate]);

    const saveLessonCompletion = async (topicIndex = activeTopic) => {
        if (completedTopics.includes(topicIndex)) return true;

        const token = localStorage.getItem("accessToken");

        if (!token) {
            navigate("/login");
            return false;
        }

        try {
            setSavingProgress(true);
            setAutoCompletionError("");

            await API.post(
                "learning/progress/",
                {
                    subject: "HTML & CSS",
                    level: "Intermediate",
                    topic_key: `html-css-intermediate-${topicIndex + 1}`,
                    topic_title: topics[topicIndex].title,
                    is_completed: true
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setCompletedTopics(previous => [
                ...new Set([...previous, topicIndex])
            ]);

            return true;
        } catch (error) {
            console.error(
                "Error saving HTML & CSS Intermediate progress:",
                error.response?.data || error.message
            );

            setAutoCompletionError(
                error.response?.data?.detail ||
                "Unable to save lesson progress. Please try again."
            );

            return false;
        } finally {
            setSavingProgress(false);
        }
    };

    const markCompleted = async () => {
        if (
            completedTopics.includes(activeTopic) ||
            savingProgress ||
            savingQuiz ||
            loadingProgress
        ) return;

        await saveLessonCompletion(activeTopic);
    };

    const resetLessonQuiz = () => {
        setSelectedAnswers({});
        setQuizSubmitted(false);
        setSavingQuiz(false);
        setQuizSaved(false);
        setQuizSaveError("");
        setAutoCompletionError("");
    };

    const changeTopic = index => {
        if (index < 0 || index >= topics.length) return;

        setActiveTopic(index);
        resetLessonQuiz();
    };

    const score = topic.questions.filter(
        (question, index) => selectedAnswers[index] === question.answer
    ).length;

    const percentage = Math.round(
        (score / topic.questions.length) * 100
    );

    const submitQuiz = async () => {
        if (
            Object.keys(selectedAnswers).length !== topic.questions.length ||
            savingQuiz ||
            savingProgress ||
            (quizSubmitted && !quizSaveError)
        ) return;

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
                    subject: "HTML & CSS",
                    level: "Intermediate",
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
                "Error saving HTML & CSS Intermediate quiz:",
                error.response?.data || error.message
            );

            setQuizSaveError(
                error.response?.data?.detail ||
                "Your answers were evaluated, but the quiz result could not be saved. Please try again."
            );
        } finally {
            setSavingQuiz(false);
        }
    };

    const retryQuizSave = async () => {
        if (savingQuiz) return;

        setQuizSaveError("");
        setQuizSubmitted(false);
        await submitQuiz();
    };

    const retryLessonCompletion = async () => {
        if (savingProgress || savingQuiz) return;

        const saved = await saveLessonCompletion(activeTopic);

        setAutoCompletionError(
            saved
                ? ""
                : "Unable to save lesson progress. Please try again."
        );
    };

    const progress = Math.round(
        (completedTopics.length / topics.length) * 100
    );

    if (loadingProgress) {
        return (
            <div className="beginner-container">
                <p>Loading your HTML & CSS course...</p>
            </div>
        );
    }

    return (
        <div className="beginner-container">
            <nav className="beginner-navbar">
                <h2>InterviewMate</h2>

                <button onClick={() => navigate("/learning/html-css")}>
                    Back to HTML & CSS Course
                </button>
            </nav>

            <header className="beginner-header">
                <div>
                    <span className="beginner-tag">
                        HTML & CSS LEARNING PATH
                    </span>

                    <h1>HTML & CSS Intermediate Course</h1>

                    <p>
                        Master Flexbox, Grid, positioning, responsive design,
                        media queries, animations, and professional forms.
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
                </div>
            </header>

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

                        <p>
                            Take the HTML & CSS Intermediate assessment.
                        </p>

                        <button
                            onClick={() =>
                                navigate("/learning/html-css/intermediate/quiz")
                            }
                        >
                            Start Intermediate Quiz
                        </button>

                        <button
                            onClick={() =>
                                navigate("/learning/html-css/intermediate/editor")
                            }
                        >
                            Open HTML & CSS Editor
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
                        <h2>📝 HTML & CSS Syntax</h2>
                        <pre><code>{topic.syntax}</code></pre>
                    </div>

                    <div className="lesson-section">
                        <h2>💻 Practical Example</h2>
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

                    <div className="lesson-section">
                        <h2>🧠 Knowledge Check</h2>

                        <p>
                            Answer all questions. You need at least 70% to pass.
                        </p>

                        <p>
                            Questions answered: {Object.keys(selectedAnswers).length} / {topic.questions.length}
                        </p>

                        {topic.questions.map((item, index) => (
                            <div
                                key={index}
                                className="knowledge-question"
                            >
                                <h3>
                                    {index + 1}. {item.question}
                                </h3>

                                <div className="quiz-options">
                                    {item.options.map((option, optionIndex) => {
                                        const isCorrect = optionIndex === item.answer;
                                        const isSelected = selectedAnswers[index] === optionIndex;

                                        let optionClass = "quiz-option";

                                        if (quizSubmitted && isCorrect) {
                                            optionClass += " correct";
                                        } else if (
                                            quizSubmitted &&
                                            isSelected &&
                                            !isCorrect
                                        ) {
                                            optionClass += " incorrect";
                                        } else if (isSelected) {
                                            optionClass += " selected";
                                        }

                                        return (
                                            <label
                                                key={optionIndex}
                                                className={optionClass}
                                            >
                                                <input
                                                    type="radio"
                                                    name={`html-css-intermediate-${activeTopic}-${index}`}
                                                    value={optionIndex}
                                                    checked={isSelected}
                                                    disabled={quizSubmitted}
                                                    onChange={() =>
                                                        setSelectedAnswers(previous => ({
                                                            ...previous,
                                                            [index]: optionIndex
                                                        }))
                                                    }
                                                />

                                                <span>
                                                    {String.fromCharCode(65 + optionIndex)}. {option}
                                                </span>

                                                {quizSubmitted && isCorrect && (
                                                    <strong> ✓ Correct</strong>
                                                )}

                                                {quizSubmitted && isSelected && !isCorrect && (
                                                    <strong> ✗ Incorrect</strong>
                                                )}
                                            </label>
                                        );
                                    })}
                                </div>

                                {quizSubmitted && (
                                    <div className="quiz-feedback">
                                        <p>
                                            <strong>
                                                {selectedAnswers[index] === item.answer
                                                    ? "✓ Correct Answer!"
                                                    : "✗ Incorrect Answer"}
                                            </strong>
                                        </p>

                                        <p>
                                            <strong>Correct Answer:</strong>{" "}
                                            {item.options[item.answer]}
                                        </p>

                                        <p>{item.explanation}</p>
                                    </div>
                                )}
                            </div>
                        ))}

                        {!quizSubmitted ? (
                            <button
                                className="complete-btn"
                                onClick={submitQuiz}
                                disabled={
                                    Object.keys(selectedAnswers).length !== topic.questions.length ||
                                    savingQuiz ||
                                    savingProgress
                                }
                            >
                                {savingQuiz ? "Saving Quiz..." : "Submit Quiz"}
                            </button>
                        ) : (
                            <div className="quiz-result">
                                <h3>
                                    Your Score: {score} / {topic.questions.length}
                                </h3>

                                <h3>Percentage: {percentage}%</h3>

                                {percentage >= 70 ? (
                                    <p>
                                        🎉 Congratulations! You passed this lesson quiz.
                                    </p>
                                ) : (
                                    <p>
                                        Keep practicing. You need at least 70% to complete
                                        this lesson through the quiz.
                                    </p>
                                )}

                                {quizSaved && (
                                    <p>✓ Quiz result saved successfully.</p>
                                )}

                                {quizSaveError && (
                                    <div>
                                        <p>{quizSaveError}</p>

                                        <button
                                            onClick={retryQuizSave}
                                            disabled={savingQuiz}
                                        >
                                            Retry Saving Quiz
                                        </button>
                                    </div>
                                )}

                                {autoCompletionError && (
                                    <div>
                                        <p>{autoCompletionError}</p>

                                        <button
                                            onClick={retryLessonCompletion}
                                            disabled={savingProgress}
                                        >
                                            Retry Lesson Completion
                                        </button>
                                    </div>
                                )}

                                <button onClick={resetLessonQuiz}>
                                    Retake Quiz
                                </button>
                            </div>
                        )}
                    </div>

                    {autoCompletionError && !quizSubmitted && (
                        <div className="lesson-section">
                            <p>{autoCompletionError}</p>

                            <button
                                onClick={retryLessonCompletion}
                                disabled={savingProgress}
                            >
                                Retry Saving Progress
                            </button>
                        </div>
                    )}

                    <div className="lesson-actions">
                        <button
                            className="previous-btn"
                            onClick={() => changeTopic(activeTopic - 1)}
                            disabled={activeTopic === 0}
                        >
                            Previous Lesson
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
                            {completedTopics.includes(activeTopic)
                                ? "✓ Completed"
                                : savingProgress
                                    ? "Saving..."
                                    : "Mark as Completed"}
                        </button>

                        <button
                            className="next-btn"
                            onClick={() => changeTopic(activeTopic + 1)}
                            disabled={activeTopic === topics.length - 1}
                        >
                            Next Lesson
                        </button>
                    </div>

                    {completedTopics.length === topics.length && (
                        <div className="lesson-section">
                            <h2>🎉 HTML & CSS Intermediate Course Completed!</h2>

                            <p>
                                Congratulations! You have completed all seven
                                HTML & CSS Intermediate lessons.
                            </p>

                            <button
                                className="complete-btn"
                                onClick={() => navigate("/learning/html-css")}
                            >
                                Back to HTML & CSS Course
                            </button>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}

export default HTMLCSSIntermediate;
