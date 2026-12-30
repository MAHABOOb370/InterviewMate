
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const topics = [
    {
        title: "Advanced CSS Selectors and Specificity",
        description: "Master advanced selectors and understand how CSS decides which styles to apply.",
        explanation: [
            { heading: "1. Attribute Selectors", content: "Attribute selectors target HTML elements based on their attributes and values. For example, input[type='email'] selects email input fields." },
            { heading: "2. Advanced Pseudo-classes", content: ":nth-child(), :first-child(), :last-child(), :not(), and :focus-within help target elements based on their position or state." },
            { heading: "3. Pseudo-elements", content: "::before and ::after create decorative content. ::first-letter and ::first-line target specific parts of text." },
            { heading: "4. CSS Specificity", content: "Specificity determines which CSS declaration wins. IDs have higher specificity than classes, and classes have higher specificity than element selectors." },
            { heading: "5. !important", content: "!important overrides normal declarations in the cascade, but excessive use makes styles difficult to maintain." }
        ],
        syntax: `/* Attribute selector */
input[type="email"] {
    border: 2px solid blue;
}

/* Pseudo-class */
li:nth-child(2) {
    color: red;
}

/* Pseudo-element */
h2::before {
    content: "★ ";
}

/* Excluding a class */
p:not(.special) {
    color: gray;
}`,
        example: `<!DOCTYPE html>
<html>
<head>
<style>
li:nth-child(odd) {
    background: #e0ecff;
}

li:nth-child(even) {
    background: #f0f0f0;
}

li {
    padding: 12px;
}

h2::before {
    content: "★ ";
    color: orange;
}

input[type="email"] {
    border: 2px solid royalblue;
    padding: 10px;
}
</style>
</head>
<body>
<h2>CSS Selectors</h2>

<ul>
    <li>HTML</li>
    <li>CSS</li>
    <li>JavaScript</li>
    <li>React</li>
</ul>

<input type="email" placeholder="Enter email">
</body>
</html>`,
        output: "The heading displays a star. List items have alternating backgrounds, and the email input has a blue border.",
        realWorld: "Advanced selectors are used in navigation menus, forms, dashboards, interactive components, and large design systems.",
        keyPoints: [
            "Attribute selectors target elements by attributes.",
            ":nth-child() selects elements by position.",
            ":not() excludes matching elements.",
            "::before and ::after create pseudo-elements.",
            "IDs have greater specificity than classes.",
            "Avoid unnecessary use of !important."
        ],
        practice: [
            {
                question: "Select all password input fields and give them a border.",
                code: `input[type="password"] {
    border: 2px solid royalblue;
    padding: 10px;
}`,
                output: "All password input fields receive a blue border."
            },
            {
                question: "Give every second table row a different background.",
                code: `tr:nth-child(even) {
    background: #e0ecff;
}`,
                output: "Even-numbered table rows receive a light blue background."
            }
        ],
        questions: [
            {
                question: "Which selector targets elements with a specific attribute?",
                options: ["Attribute selector", "Universal selector", "Element selector", "Group selector"],
                answer: 0,
                explanation: "Attribute selectors target elements based on their attributes."
            },
            {
                question: "Which pseudo-class selects an element by its position?",
                options: [":hover", ":nth-child()", "::before", ":visited"],
                answer: 1,
                explanation: ":nth-child() selects elements based on their position among siblings."
            },
            {
                question: "Which selector generally has the highest specificity?",
                options: ["Element selector", "Class selector", "ID selector", "Universal selector"],
                answer: 2,
                explanation: "An ID selector has higher specificity than a class or element selector."
            }
        ]
    },
    {
        title: "CSS Variables and Custom Properties",
        description: "Create reusable design values and build maintainable CSS themes.",
        explanation: [
            { heading: "1. What are CSS Variables?", content: "CSS custom properties allow you to store reusable values such as colors, spacing, shadows, and font sizes." },
            { heading: "2. Declaring Variables", content: "Variables are declared using names that begin with two hyphens, such as --primary-color." },
            { heading: "3. The :root Selector", content: ":root is commonly used to declare global variables that can be accessed throughout the document." },
            { heading: "4. The var() Function", content: "Use var(--variable-name) to access a variable. You can also provide a fallback value." },
            { heading: "5. Theme Management", content: "Changing a few CSS variables can update the colors and appearance of an entire website." }
        ],
        syntax: `:root {
    --primary: #2563eb;
    --secondary: #0f172a;
    --spacing: 20px;
    --radius: 12px;
}

.card {
    background: var(--primary);
    padding: var(--spacing);
    border-radius: var(--radius);
}

button {
    background: var(--primary, blue);
}`,
        example: `<!DOCTYPE html>
<html>
<head>
<style>
:root {
    --primary: #2563eb;
    --background: #f1f5f9;
    --radius: 12px;
}

body {
    background: var(--background);
    font-family: Arial;
}

.card {
    background: white;
    padding: 25px;
    border-radius: var(--radius);
}

button {
    background: var(--primary);
    color: white;
    padding: 12px 20px;
    border: none;
    border-radius: var(--radius);
}
</style>
</head>
<body>
<div class="card">
    <h2>CSS Variables</h2>
    <p>Reusable design values.</p>
    <button>Explore</button>
</div>
</body>
</html>`,
        output: "A card and button appear with consistent colors and rounded corners controlled by CSS variables.",
        realWorld: "CSS variables are useful for dark mode, company branding, reusable components, and large website design systems.",
        keyPoints: [
            "Custom properties begin with --.",
            ":root is useful for global variables.",
            "Use var() to access variables.",
            "Fallback values can be provided in var().",
            "Variables reduce repeated CSS values.",
            "CSS variables can be changed dynamically."
        ],
        practice: [
            {
                question: "Create reusable primary and secondary colors.",
                code: `:root {
    --primary: #2563eb;
    --secondary: #0f172a;
}

h1 {
    color: var(--primary);
}

footer {
    background: var(--secondary);
}`,
                output: "The heading uses the primary color and the footer uses the secondary color."
            },
            {
                question: "Create a reusable border-radius variable.",
                code: `:root {
    --radius: 15px;
}

.card {
    border-radius: var(--radius);
}

button {
    border-radius: var(--radius);
}`,
                output: "Both the card and button have the same rounded corners."
            }
        ],
        questions: [
            {
                question: "Which prefix is used to declare CSS custom properties?",
                options: ["$", "@", "--", "#"],
                answer: 2,
                explanation: "CSS custom properties are declared with two hyphens."
            },
            {
                question: "Which function accesses a CSS variable?",
                options: ["get()", "var()", "value()", "property()"],
                answer: 1,
                explanation: "The var() function reads the value of a custom property."
            },
            {
                question: "Which selector is commonly used for global CSS variables?",
                options: [":hover", ":root", "::after", ":empty"],
                answer: 1,
                explanation: ":root represents the document root and is commonly used for global variables."
            }
        ]
    },
    {
        title: "Advanced Flexbox Layouts",
        description: "Build complex, flexible layouts using advanced Flexbox properties.",
        explanation: [
            { heading: "1. Flex Container", content: "display: flex creates a flex container. Its direct children become flex items." },
            { heading: "2. flex-grow and flex-shrink", content: "flex-grow controls how items use extra space. flex-shrink controls how items shrink when space is insufficient." },
            { heading: "3. flex-basis", content: "flex-basis defines the initial main size of a flex item before available space is distributed." },
            { heading: "4. align-self", content: "align-self allows one flex item to override the alignment defined by its container." },
            { heading: "5. flex-wrap and order", content: "flex-wrap allows items to move to another line. order changes their visual order." }
        ],
        syntax: `.container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 20px;
}

.item {
    flex: 1 1 200px;
}

.special {
    align-self: flex-start;
    order: 2;
}`,
        example: `<!DOCTYPE html>
<html>
<head>
<style>
.container {
    display: flex;
    flex-wrap: wrap;
    gap: 15px;
}

.card {
    flex: 1 1 180px;
    padding: 25px;
    background: #dbeafe;
    text-align: center;
}
</style>
</head>
<body>
<div class="container">
    <div class="card">Dashboard</div>
    <div class="card">Profile</div>
    <div class="card">Settings</div>
</div>
</body>
</html>`,
        output: "Three flexible cards appear in a row when space is available and wrap onto additional rows when necessary.",
        realWorld: "Advanced Flexbox is useful for dashboards, responsive navigation, toolbars, pricing cards, and application interfaces.",
        keyPoints: [
            "flex-grow distributes additional space.",
            "flex-shrink controls shrinking.",
            "flex-basis sets the initial main size.",
            "align-self overrides individual alignment.",
            "order changes visual ordering.",
            "flex-wrap allows items to wrap."
        ],
        practice: [
            {
                question: "Create three flexible cards that wrap when space is limited.",
                code: `.container {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
}

.card {
    flex: 1 1 200px;
}`,
                output: "Cards share available space and wrap onto new lines when necessary."
            },
            {
                question: "Make one flex item align itself to the top of the cross axis.",
                code: `.special-item {
    align-self: flex-start;
}`,
                output: "The selected flex item aligns to the start of the cross axis."
            }
        ],
        questions: [
            {
                question: "Which property controls how much an item grows?",
                options: ["flex-grow", "flex-basis", "flex-direction", "flex-wrap"],
                answer: 0,
                explanation: "flex-grow determines how available positive space is distributed."
            },
            {
                question: "Which property overrides container alignment for one item?",
                options: ["justify-content", "align-self", "flex-shrink", "order"],
                answer: 1,
                explanation: "align-self controls the cross-axis alignment of an individual flex item."
            },
            {
                question: "Which property changes the visual order of flex items?",
                options: ["gap", "flex-basis", "order", "flex-wrap"],
                answer: 2,
                explanation: "The order property changes the visual ordering of flex items."
            }
        ]
    },
    {
        title: "Advanced CSS Grid Layouts",
        description: "Create complex dashboard and website layouts using CSS Grid.",
        explanation: [
            { heading: "1. Two-Dimensional Layout", content: "CSS Grid manages rows and columns together, making it suitable for complex layouts." },
            { heading: "2. repeat() Function", content: "repeat() avoids writing the same track definition multiple times." },
            { heading: "3. minmax() Function", content: "minmax() defines a minimum and maximum size for a grid track." },
            { heading: "4. Grid Areas", content: "grid-template-areas allows named regions to define the structure of a layout." },
            { heading: "5. auto-fit and auto-fill", content: "These keywords help create flexible grid tracks that adapt to available space." }
        ],
        syntax: `.container {
    display: grid;
    grid-template-columns:
        repeat(auto-fit, minmax(200px, 1fr));
    gap: 20px;
}

.layout {
    display: grid;
    grid-template-areas:
        "header header"
        "sidebar main"
        "footer footer";
    grid-template-columns: 200px 1fr;
}

.header {
    grid-area: header;
}`,
        example: `<!DOCTYPE html>
<html>
<head>
<style>
.layout {
    display: grid;
    grid-template-columns: 200px 1fr;
    grid-template-areas:
        "header header"
        "sidebar main"
        "footer footer";
    gap: 12px;
}

header { grid-area: header; }
aside { grid-area: sidebar; }
main { grid-area: main; }
footer { grid-area: footer; }

header, aside, main, footer {
    padding: 25px;
    background: #dbeafe;
}

@media (max-width: 600px) {
    .layout {
        grid-template-columns: 1fr;
        grid-template-areas:
            "header"
            "sidebar"
            "main"
            "footer";
    }
}
</style>
</head>
<body>
<div class="layout">
    <header>Header</header>
    <aside>Sidebar</aside>
    <main>Main Content</main>
    <footer>Footer</footer>
</div>
</body>
</html>`,
        output: "A dashboard layout displays a header, sidebar, main content, and footer. On small screens, the sections stack vertically.",
        realWorld: "Grid areas are useful for admin dashboards, news websites, ecommerce layouts, and complex application interfaces.",
        keyPoints: [
            "CSS Grid supports rows and columns.",
            "repeat() reduces repeated track definitions.",
            "minmax() creates flexible track sizes.",
            "grid-template-areas names layout regions.",
            "grid-area assigns an item to a named area.",
            "auto-fit and auto-fill create flexible grids."
        ],
        practice: [
            {
                question: "Create a responsive grid with a minimum card width of 220px.",
                code: `.container {
    display: grid;
    grid-template-columns:
        repeat(auto-fit, minmax(220px, 1fr));
    gap: 20px;
}`,
                output: "The grid creates as many columns as fit, while each column has a minimum width of 220px."
            },
            {
                question: "Create a named header and main content grid area.",
                code: `.layout {
    display: grid;
    grid-template-areas:
        "header"
        "main";
}

header {
    grid-area: header;
}

main {
    grid-area: main;
}`,
                output: "The header and main content occupy their named grid areas."
            }
        ],
        questions: [
            {
                question: "Which function defines minimum and maximum track sizes?",
                options: ["repeat()", "minmax()", "calc()", "var()"],
                answer: 1,
                explanation: "minmax() defines a minimum and maximum size for grid tracks."
            },
            {
                question: "Which property defines named layout areas?",
                options: ["grid-template-areas", "grid-auto-flow", "grid-gap", "grid-row"],
                answer: 0,
                explanation: "grid-template-areas defines named regions in a CSS Grid layout."
            },
            {
                question: "Which keyword fits as many tracks as possible while keeping empty tracks?",
                options: ["auto-fit", "auto-fill", "inherit", "initial"],
                answer: 1,
                explanation: "auto-fill creates as many tracks as possible and can preserve empty tracks."
            }
        ]
    },
    {
        title: "CSS Transforms and Transitions",
        description: "Create smooth interactive effects using transforms and transitions.",
        explanation: [
            { heading: "1. CSS Transforms", content: "Transforms change an element's visual appearance without changing the normal document flow." },
            { heading: "2. translate()", content: "translate() moves an element horizontally or vertically." },
            { heading: "3. scale() and rotate()", content: "scale() changes the visual size of an element. rotate() rotates an element around its transform origin." },
            { heading: "4. transition", content: "Transitions smoothly animate changes in CSS property values." },
            { heading: "5. transform-origin", content: "transform-origin changes the point around which an element is transformed." }
        ],
        syntax: `.card {
    transition: transform 0.3s ease;
}

.card:hover {
    transform: translateY(-10px) scale(1.03);
}

.image {
    transform: rotate(5deg);
}

.box {
    transform-origin: top left;
    transform: scale(1.2);
}`,
        example: `<!DOCTYPE html>
<html>
<head>
<style>
.card {
    width: 220px;
    padding: 25px;
    background: #dbeafe;
    border-radius: 12px;
    transition: transform 0.3s ease,
                box-shadow 0.3s ease;
}

.card:hover {
    transform: translateY(-10px) scale(1.03);
    box-shadow: 0 10px 25px #999;
}
</style>
</head>
<body>
<div class="card">
    <h2>Hover Effect</h2>
    <p>Move your mouse over this card.</p>
</div>
</body>
</html>`,
        output: "When the mouse moves over the card, it smoothly moves upward, becomes slightly larger, and displays a shadow.",
        realWorld: "Transforms and transitions are used in product cards, buttons, image galleries, menus, and interactive dashboards.",
        keyPoints: [
            "translate() moves elements.",
            "scale() changes visual size.",
            "rotate() rotates elements.",
            "skew() creates a slanted appearance.",
            "transition creates smooth property changes.",
            "transform-origin changes the transformation point."
        ],
        practice: [
            {
                question: "Create a card that moves upward when hovered.",
                code: `.card {
    transition: transform 0.3s ease;
}

.card:hover {
    transform: translateY(-10px);
}`,
                output: "The card smoothly moves upward by 10px when hovered."
            },
            {
                question: "Rotate an image by 10 degrees.",
                code: `.image {
    transform: rotate(10deg);
}`,
                output: "The image rotates clockwise by 10 degrees."
            }
        ],
        questions: [
            {
                question: "Which function moves an element?",
                options: ["translate()", "scale()", "rotate()", "opacity()"],
                answer: 0,
                explanation: "translate() moves an element along the X or Y axis."
            },
            {
                question: "Which property controls the smooth transition time?",
                options: ["transition-duration", "transform-origin", "z-index", "position"],
                answer: 0,
                explanation: "transition-duration controls how long a transition takes."
            },
            {
                question: "Which function changes an element's visual size?",
                options: ["rotate()", "translate()", "scale()", "skew()"],
                answer: 2,
                explanation: "scale() increases or decreases the visual size of an element."
            }
        ]
    },
    {
        title: "CSS Keyframes and Advanced Animations",
        description: "Create animated components and professional visual effects using keyframes.",
        explanation: [
            { heading: "1. What are Keyframes?", content: "@keyframes defines the stages of a CSS animation using from and to or percentage values." },
            { heading: "2. animation-name", content: "animation-name connects an element to a named keyframe animation." },
            { heading: "3. animation-duration", content: "animation-duration defines how long one animation cycle takes." },
            { heading: "4. animation-iteration-count", content: "This property controls how many times an animation repeats. Use infinite for continuous repetition." },
            { heading: "5. animation-fill-mode", content: "animation-fill-mode determines which animation styles apply before and after the animation." }
        ],
        syntax: `@keyframes slide {
    0% {
        transform: translateX(0);
    }

    50% {
        transform: translateX(100px);
    }

    100% {
        transform: translateX(0);
    }
}

.box {
    animation: slide 2s ease infinite;
}`,
        example: `<!DOCTYPE html>
<html>
<head>
<style>
@keyframes pulse {
    0% {
        transform: scale(1);
        opacity: 1;
    }

    50% {
        transform: scale(1.2);
        opacity: 0.6;
    }

    100% {
        transform: scale(1);
        opacity: 1;
    }
}

.box {
    width: 100px;
    height: 100px;
    background: royalblue;
    animation: pulse 2s infinite;
}
</style>
</head>
<body>
<div class="box"></div>
</body>
</html>`,
        output: "A blue square repeatedly grows and shrinks while its opacity changes.",
        realWorld: "Keyframe animations are used for loading indicators, attention effects, animated icons, banners, and interactive landing pages.",
        keyPoints: [
            "@keyframes defines animation stages.",
            "animation-name selects the animation.",
            "animation-duration sets the animation length.",
            "animation-delay controls when it starts.",
            "animation-iteration-count controls repetition.",
            "animation-direction controls playback direction.",
            "animation-fill-mode controls styles outside the animation."
        ],
        practice: [
            {
                question: "Create an animation that moves a box from left to right.",
                code: `@keyframes move {
    from {
        transform: translateX(0);
    }

    to {
        transform: translateX(150px);
    }
}

.box {
    animation: move 2s ease infinite alternate;
}`,
                output: "The box moves from its starting position to the right and then returns."
            },
            {
                question: "Create a fade-in animation.",
                code: `@keyframes fadeIn {
    from {
        opacity: 0;
    }

    to {
        opacity: 1;
    }
}

.text {
    animation: fadeIn 1s ease forwards;
}`,
                output: "The text gradually changes from transparent to fully visible."
            }
        ],
        questions: [
            {
                question: "Which rule defines animation stages?",
                options: ["@media", "@keyframes", "@import", "@supports"],
                answer: 1,
                explanation: "@keyframes defines the stages of a CSS animation."
            },
            {
                question: "Which value makes an animation repeat continuously?",
                options: ["once", "normal", "infinite", "none"],
                answer: 2,
                explanation: "animation-iteration-count: infinite repeats an animation continuously."
            },
            {
                question: "Which property controls the direction of animation playback?",
                options: ["animation-delay", "animation-direction", "animation-name", "animation-fill-mode"],
                answer: 1,
                explanation: "animation-direction controls whether the animation plays normally, in reverse, or alternates."
            }
        ]
    },
    {
        title: "Advanced Responsive Design",
        description: "Develop mobile-first layouts using flexible units, breakpoints, and responsive techniques.",
        explanation: [
            { heading: "1. Mobile-first Approach", content: "Mobile-first design begins with styles for smaller screens and progressively enhances the layout for larger screens." },
            { heading: "2. Responsive Units", content: "Units such as %, rem, em, vw, and vh help create flexible layouts." },
            { heading: "3. Breakpoints", content: "Breakpoints are viewport widths at which a layout changes to better suit the available space." },
            { heading: "4. clamp()", content: "clamp() defines a responsive value with a minimum, preferred, and maximum size." },
            { heading: "5. Responsive Images", content: "Use max-width: 100%, height: auto, and suitable image sources to prevent overflow and improve image display." }
        ],
        syntax: `/* Mobile-first */
.container {
    display: grid;
    grid-template-columns: 1fr;
}

/* Tablet */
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
}

h1 {
    font-size: clamp(2rem, 5vw, 4rem);
}`,
        example: `<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
.container {
    display: grid;
    grid-template-columns: 1fr;
    gap: 20px;
    width: 90%;
    margin: auto;
}

.card {
    background: #dbeafe;
    padding: 25px;
}

h1 {
    font-size: clamp(24px, 4vw, 48px);
}

@media (min-width: 768px) {
    .container {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (min-width: 1024px) {
    .container {
        grid-template-columns: repeat(3, 1fr);
    }
}
</style>
</head>
<body>
<h1>Responsive Cards</h1>

<div class="container">
    <div class="card">One</div>
    <div class="card">Two</div>
    <div class="card">Three</div>
</div>
</body>
</html>`,
        output: "The cards display in one column on small screens, two columns on tablets, and three columns on desktops. The heading adjusts its size.",
        realWorld: "Advanced responsive design is essential for ecommerce websites, learning platforms, dashboards, and professional business websites.",
        keyPoints: [
            "Mobile-first starts with small-screen styles.",
            "Use min-width queries to enhance wider layouts.",
            "rem and em are relative units.",
            "vw and vh are viewport-relative units.",
            "clamp() provides flexible bounded values.",
            "Choose breakpoints based on content.",
            "Test layouts across different screen widths."
        ],
        practice: [
            {
                question: "Create a heading with a responsive font size.",
                code: `h1 {
    font-size: clamp(24px, 5vw, 48px);
}`,
                output: "The heading size adjusts with viewport width while remaining between 24px and 48px."
            },
            {
                question: "Create a two-column layout on screens wider than 768px.",
                code: `.container {
    display: grid;
    grid-template-columns: 1fr;
}

@media (min-width: 768px) {
    .container {
        grid-template-columns: repeat(2, 1fr);
    }
}`,
                output: "The layout has one column on smaller screens and two columns at widths of 768px or more."
            }
        ],
        questions: [
            {
                question: "Which function provides a minimum, preferred, and maximum value?",
                options: ["repeat()", "clamp()", "translate()", "rotate()"],
                answer: 1,
                explanation: "clamp() accepts a minimum, preferred, and maximum value."
            },
            {
                question: "Which unit is relative to the viewport width?",
                options: ["px", "rem", "vw", "pt"],
                answer: 2,
                explanation: "vw represents a percentage of the viewport width."
            },
            {
                question: "Which design approach starts with small screens?",
                options: ["Desktop-first", "Mobile-first", "Print-first", "Fixed-width"],
                answer: 1,
                explanation: "Mobile-first begins with small-screen styles and adds enhancements for larger screens."
            }
        ]
    },
    {
        title: "Advanced Forms, Accessibility and CSS Architecture",
        description: "Build accessible professional interfaces and organize CSS for maintainable projects.",
        explanation: [
            { heading: "1. Accessible HTML Forms", content: "Use meaningful labels, correct input types, required attributes, and clear instructions. Every form control should have an accessible name." },
            { heading: "2. Form Validation", content: "HTML provides attributes such as required, minlength, maxlength, min, max, and pattern for browser-side validation." },
            { heading: "3. Focus and Keyboard Accessibility", content: "Use visible focus styles and ensure interactive controls can be accessed using a keyboard." },
            { heading: "4. CSS Architecture", content: "Organize styles into reusable components and use consistent naming conventions to make large projects easier to maintain." },
            { heading: "5. Performance and Maintainability", content: "Avoid unnecessarily complex selectors, reduce duplicated styles, and respect reduced-motion preferences." }
        ],
        syntax: `/* Reusable component */
.card {
    padding: 20px;
    border-radius: 12px;
}

/* Visible keyboard focus */
button:focus-visible {
    outline: 3px solid royalblue;
    outline-offset: 3px;
}

/* Reduced motion preference */
@media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
        animation-duration: 0.01ms !important;
        transition-duration: 0.01ms !important;
    }
}`,
        example: `<!DOCTYPE html>
<html>
<head>
<style>
.form-card {
    max-width: 400px;
    margin: 30px auto;
    padding: 25px;
    border-radius: 12px;
    box-shadow: 0 4px 15px #ccc;
}

.field {
    margin-bottom: 18px;
}

label {
    display: block;
    margin-bottom: 6px;
}

input {
    width: 100%;
    padding: 12px;
    box-sizing: border-box;
    border: 1px solid #ccc;
    border-radius: 6px;
}

input:focus-visible,
button:focus-visible {
    outline: 3px solid royalblue;
    outline-offset: 2px;
}

button {
    padding: 12px 20px;
    background: royalblue;
    color: white;
    border: none;
    border-radius: 6px;
}
</style>
</head>
<body>
<form class="form-card">
    <h2>Registration</h2>

    <div class="field">
        <label for="name">Full Name</label>
        <input id="name" type="text" required>
    </div>

    <div class="field">
        <label for="email">Email Address</label>
        <input id="email" type="email" required>
    </div>

    <button type="submit">Register</button>
</form>
</body>
</html>`,
        output: "A professional registration form appears with properly associated labels, rounded input fields, and visible keyboard focus indicators.",
        realWorld: "These practices are used in banking websites, registration systems, enterprise dashboards, ecommerce checkouts, and accessible web applications.",
        keyPoints: [
            "Use labels connected to form controls.",
            "Choose suitable input types.",
            "Use browser validation attributes.",
            "Keep keyboard focus clearly visible.",
            "Use semantic HTML elements.",
            "Organize CSS into reusable components.",
            "Consider users who prefer reduced motion.",
            "Client-side validation does not replace server-side validation."
        ],
        practice: [
            {
                question: "Create an accessible email input with a connected label.",
                code: `<label for="email">Email Address</label>
<input
    type="email"
    id="email"
    name="email"
    required
>`,
                output: "The email field has a connected label and requires a valid email-like value during normal form submission."
            },
            {
                question: "Create a visible keyboard focus style for buttons.",
                code: `button:focus-visible {
    outline: 3px solid royalblue;
    outline-offset: 3px;
}`,
                output: "Buttons display a clear outline when they receive keyboard-visible focus."
            }
        ],
        questions: [
            {
                question: "Which pseudo-class is useful for visible keyboard focus styling?",
                options: [":hover", ":focus-visible", ":visited", ":empty"],
                answer: 1,
                explanation: ":focus-visible helps display focus indicators when keyboard focus should be made visible."
            },
            {
                question: "Which attribute makes a form field mandatory?",
                options: ["disabled", "checked", "required", "readonly"],
                answer: 2,
                explanation: "The required attribute makes a form field mandatory during browser validation."
            },
            {
                question: "Which media feature detects a user's reduced-motion preference?",
                options: ["max-width", "orientation", "prefers-reduced-motion", "color"],
                answer: 2,
                explanation: "prefers-reduced-motion detects a system preference for reduced motion."
            }
        ]
    }
];

function HTMLCSSAdvanced() {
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
                        level: "Advanced"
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
                            /^html-css-advanced-(\d+)$/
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
                    "Error loading HTML & CSS Advanced progress:",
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
                    level: "Advanced",
                    topic_key: `html-css-advanced-${topicIndex + 1}`,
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
                "Error saving HTML & CSS Advanced progress:",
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

    const saveQuizResult = async () => {
        if (savingQuiz) return;

        const token = localStorage.getItem("accessToken");

        if (!token) {
            setQuizSaveError("Please login to save your quiz result.");
            return;
        }

        try {
            setSavingQuiz(true);
            setQuizSaveError("");

            await API.post(
                "learning/quizzes/",
                {
                    subject: "HTML & CSS",
                    level: "Advanced",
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
                "Error saving HTML & CSS Advanced quiz:",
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

    const submitQuiz = async () => {
        if (
            Object.keys(selectedAnswers).length !== topic.questions.length ||
            savingQuiz ||
            quizSubmitted
        ) return;

        setQuizSubmitted(true);
        await saveQuizResult();
    };

    const retryQuizSave = async () => {
        if (savingQuiz || quizSaved) return;
        await saveQuizResult();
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
                <p>Loading your HTML & CSS Advanced course...</p>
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

                    <h1>HTML & CSS Advanced Course</h1>

                    <p>
                        Master advanced CSS, professional layouts,
                        animations, responsive design, and accessibility.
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
                            Take the HTML & CSS Advanced assessment.
                        </p>

                        <button
                            onClick={() =>
                                navigate("/learning/html-css/advanced/quiz")
                            }
                        >
                            Start Advanced Quiz
                        </button>

                        <button
                            onClick={() =>
                                navigate("/learning/html-css/advanced/editor")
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
                                                    name={`html-css-advanced-${activeTopic}-${index}`}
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
                                            disabled={savingQuiz || quizSaved}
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
                            <h2>🎉 HTML & CSS Advanced Course Completed!</h2>

                            <p>
                                Congratulations! You have completed all nine
                                HTML & CSS Advanced lessons.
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

export default HTMLCSSAdvanced;
