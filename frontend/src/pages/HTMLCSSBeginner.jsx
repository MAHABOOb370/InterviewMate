
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const SUBJECT = "HTML & CSS";
const LEVEL = "Beginner";

const topics = [
    {
        title: "Introduction to HTML and CSS",
        description: "Understand web development, HTML, CSS and how websites work.",
        explanation: [
            { heading: "1. What is Web Development?", content: "Web development is the process of creating websites and web applications. It includes frontend development and backend development." },
            { heading: "2. What is HTML?", content: "HTML stands for HyperText Markup Language. It defines the structure and content of a webpage using elements and tags." },
            { heading: "3. What is CSS?", content: "CSS stands for Cascading Style Sheets. It controls the appearance of webpages, including colors, fonts, spacing and layouts." },
            { heading: "4. HTML vs CSS", content: "HTML creates the structure of a webpage, while CSS styles that structure." },
            { heading: "5. How a Website Works", content: "A browser requests webpage resources from a server. It reads HTML to build the page structure and CSS to apply its appearance." },
            { heading: "6. What is a Web Browser?", content: "A web browser is software such as Chrome, Firefox or Edge that retrieves and displays webpages." },
            { heading: "7. What is an HTML File?", content: "HTML files commonly use the .html extension. You can create them using editors such as VS Code." }
        ],
        syntax: `<!DOCTYPE html>
<html>
<head>
    <title>My Website</title>
</head>
<body>
    <h1>Hello World</h1>
</body>
</html>`,
        example: `<!DOCTYPE html>
<html>
<head>
    <title>My First Website</title>
</head>
<body>
    <h1>Welcome to Web Development</h1>
    <p>I am learning HTML and CSS.</p>
</body>
</html>`,
        output: `Welcome to Web Development

I am learning HTML and CSS.`,
        realWorld: "HTML and CSS are used to build portfolio websites, company websites, online stores, registration pages and dashboards.",
        keyPoints: [
            "HTML defines webpage structure.",
            "CSS controls webpage appearance.",
            "HTML stands for HyperText Markup Language.",
            "CSS stands for Cascading Style Sheets.",
            "HTML files use the .html extension.",
            "Browsers display webpages.",
            "HTML and CSS are fundamental frontend technologies."
        ],
        practice: [
            { question: "Create a simple webpage with your name and a paragraph.", code: `<h1>My name is Basha</h1>
<p>I am learning web development.</p>`, output: `My name is Basha

I am learning web development.` }
        ],
        questions: [
            { question: "What does HTML stand for?", options: ["HyperText Markup Language", "HighText Machine Language", "Hyper Transfer Main Language", "Home Tool Markup Language"], answer: "HyperText Markup Language", explanation: "HTML stands for HyperText Markup Language." },
            { question: "What is the main purpose of CSS?", options: ["Store data", "Style webpages", "Create databases", "Run server programs"], answer: "Style webpages", explanation: "CSS controls the visual appearance and layout of webpages." },
            { question: "Which file extension is commonly used for HTML?", options: [".css", ".js", ".html", ".py"], answer: ".html", explanation: "HTML documents commonly use the .html extension." }
        ]
    },
    {
        title: "HTML Document Structure",
        description: "Learn the basic structure of an HTML document and important HTML elements.",
        explanation: [
            { heading: "1. DOCTYPE Declaration", content: "The <!DOCTYPE html> declaration tells the browser to use modern HTML standards." },
            { heading: "2. html Element", content: "The html element is the root element that contains the entire HTML document." },
            { heading: "3. head Element", content: "The head element contains document information such as the title, metadata and links to CSS files." },
            { heading: "4. title Element", content: "The title element defines the webpage title displayed in the browser tab." },
            { heading: "5. body Element", content: "The body element contains the visible content of a webpage." },
            { heading: "6. Heading Elements", content: "HTML provides six heading levels, from h1 (most important) to h6 (least important)." },
            { heading: "7. Paragraph Element", content: "The p element defines a paragraph of text." }
        ],
        syntax: `<h1>Main Heading</h1>
<h2>Subheading</h2>
<p>This is a paragraph.</p>`,
        example: `<!DOCTYPE html>
<html>
<head>
    <title>Student Profile</title>
</head>
<body>
    <h1>Student Profile</h1>
    <h2>About Me</h2>
    <p>My name is Basha.</p>
    <p>I am a web development learner.</p>
</body>
</html>`,
        output: `Student Profile

About Me

My name is Basha.
I am a web development learner.`,
        realWorld: "Every webpage, including login pages, product pages and dashboards, uses an HTML document structure.",
        keyPoints: [
            "DOCTYPE declares the HTML document type.",
            "html is the root element.",
            "head contains document information.",
            "title defines the browser tab title.",
            "body contains visible webpage content.",
            "h1 to h6 define headings.",
            "p defines a paragraph."
        ],
        practice: [
            { question: "Create an HTML page with a title, heading and two paragraphs.", code: `<!DOCTYPE html>
<html>
<head>
    <title>My Profile</title>
</head>
<body>
    <h1>My Profile</h1>
    <p>My name is Basha.</p>
    <p>I am learning HTML.</p>
</body>
</html>`, output: `My Profile

My name is Basha.
I am learning HTML.` }
        ],
        questions: [
            { question: "Which element contains visible webpage content?", options: ["head", "body", "title", "meta"], answer: "body", explanation: "The body element contains the visible content of a webpage." },
            { question: "Which element defines the browser tab title?", options: ["h1", "body", "title", "p"], answer: "title", explanation: "The title element defines the document title." },
            { question: "Which is the largest HTML heading?", options: ["h6", "h3", "h1", "h5"], answer: "h1", explanation: "h1 is the highest-level heading." }
        ]
    },
    {
        title: "HTML Elements and Attributes",
        description: "Understand HTML elements, attributes, formatting and semantic elements.",
        explanation: [
            { heading: "1. What is an HTML Element?", content: "An HTML element generally consists of an opening tag, content and a closing tag. Some elements, such as img and br, are void elements." },
            { heading: "2. HTML Attributes", content: "Attributes provide additional information about elements. They are written in the opening tag." },
            { heading: "3. id Attribute", content: "The id attribute identifies a unique element on a webpage." },
            { heading: "4. class Attribute", content: "The class attribute groups elements so they can share CSS styles or JavaScript behavior." },
            { heading: "5. Text Formatting", content: "HTML provides elements such as strong, em, mark, small, sub and sup for meaningful text formatting." },
            { heading: "6. Semantic Elements", content: "Semantic elements describe their purpose. Examples include header, nav, main, section, article and footer." }
        ],
        syntax: `<p id="intro" class="message">
    Welcome to HTML
</p>

<strong>Important text</strong>
<em>Emphasized text</em>`,
        example: `<!DOCTYPE html>
<html>
<body>
    <h1 id="heading">HTML Elements</h1>

    <p class="info">Learn HTML attributes.</p>

    <strong>Important information</strong>
    <br>
    <em>Keep practising!</em>
</body>
</html>`,
        output: `HTML Elements

Learn HTML attributes.

Important information

Keep practising!`,
        realWorld: "Attributes help identify form fields, connect labels, assign image sources and apply reusable styles.",
        keyPoints: [
            "Elements define webpage content.",
            "Attributes provide additional information.",
            "id identifies a unique element.",
            "class groups elements.",
            "strong represents important text.",
            "em represents emphasized text.",
            "Semantic elements describe content meaning."
        ],
        practice: [
            { question: "Create a heading with an id and a paragraph with a class.", code: `<h1 id="main-title">My Website</h1>
<p class="description">Welcome to my website.</p>`, output: `My Website

Welcome to my website.` }
        ],
        questions: [
            { question: "Which attribute identifies a unique element?", options: ["class", "id", "style", "src"], answer: "id", explanation: "An id is intended to uniquely identify an element within a document." },
            { question: "Which attribute can be shared by multiple elements?", options: ["id", "class", "href", "alt"], answer: "class", explanation: "Multiple elements can use the same class name." },
            { question: "Which is a semantic HTML element?", options: ["div", "span", "header", "b"], answer: "header", explanation: "header describes the introductory or navigation content of a page or section." }
        ]
    },
    {
        title: "Links, Images and Lists",
        description: "Add hyperlinks, images and different types of lists to webpages.",
        explanation: [
            { heading: "1. HTML Links", content: "The a element creates hyperlinks. The href attribute specifies the destination URL." },
            { heading: "2. Opening Links", content: "The target attribute controls where a link opens. target='_blank' opens a new browsing context. For security, use rel='noopener noreferrer' with it." },
            { heading: "3. HTML Images", content: "The img element displays images. The src attribute specifies the image location, and alt provides alternative text." },
            { heading: "4. Ordered Lists", content: "The ol element creates a numbered list. Each list item is written using li." },
            { heading: "5. Unordered Lists", content: "The ul element creates a bulleted list." },
            { heading: "6. Description Lists", content: "The dl element creates a description list using dt for terms and dd for their descriptions." }
        ],
        syntax: `<a href="https://example.com">Visit Website</a>

<img src="photo.jpg" alt="Profile photo">

<ul>
    <li>HTML</li>
    <li>CSS</li>
</ul>`,
        example: `<!DOCTYPE html>
<html>
<body>
    <h1>My Learning</h1>

    <a href="https://www.google.com">
        Visit Google
    </a>

    <br><br>

    <img
        src="https://placehold.co/200x120"
        alt="Sample image"
    >

    <h2>My Subjects</h2>
    <ul>
        <li>HTML</li>
        <li>CSS</li>
        <li>JavaScript</li>
    </ul>

    <h2>Learning Steps</h2>
    <ol>
        <li>Learn HTML</li>
        <li>Learn CSS</li>
    </ol>
</body>
</html>`,
        output: `My Learning

Visit Google

[Sample image]

My Subjects
• HTML
• CSS
• JavaScript

Learning Steps
1. Learn HTML
2. Learn CSS`,
        realWorld: "E-commerce websites use links to open product pages, images to display products and lists to organize categories.",
        keyPoints: [
            "a creates hyperlinks.",
            "href specifies the link destination.",
            "img displays images.",
            "src specifies the image source.",
            "alt provides alternative text.",
            "ul creates bulleted lists.",
            "ol creates numbered lists.",
            "li defines a list item."
        ],
        practice: [
            { question: "Create a list of three programming languages and add a website link.", code: `<h2>Programming Languages</h2>
<ul>
    <li>Python</li>
    <li>Java</li>
    <li>JavaScript</li>
</ul>

<a href="https://www.python.org">
    Visit Python
</a>`, output: `Programming Languages
• Python
• Java
• JavaScript

Visit Python` }
        ],
        questions: [
            { question: "Which attribute specifies a hyperlink destination?", options: ["src", "href", "alt", "class"], answer: "href", explanation: "The href attribute specifies the destination of a hyperlink." },
            { question: "Which element displays an image?", options: ["picture", "image", "img", "src"], answer: "img", explanation: "The img element embeds an image in a webpage." },
            { question: "Which element creates a numbered list?", options: ["ul", "ol", "li", "dl"], answer: "ol", explanation: "ol creates an ordered, usually numbered, list." }
        ]
    },
    {
        title: "HTML Forms and Tables",
        description: "Create user input forms and display information using HTML tables.",
        explanation: [
            { heading: "1. What is an HTML Form?", content: "A form collects information from users. The form element groups input controls." },
            { heading: "2. Input Element", content: "The input element creates fields such as text, email, password, number, checkbox and radio." },
            { heading: "3. Labels", content: "The label element describes a form control. Its for attribute should match the input element's id." },
            { heading: "4. Buttons", content: "The button element creates clickable buttons. Common types include submit, reset and button." },
            { heading: "5. Form Attributes", content: "The action attribute specifies where form data is sent. The method attribute commonly uses GET or POST." },
            { heading: "6. HTML Tables", content: "Tables display information in rows and columns using table, tr, th and td." },
            { heading: "7. Table Sections", content: "thead, tbody and tfoot group table headings, body rows and footer content." }
        ],
        syntax: `<form>
    <label for="name">Name:</label>
    <input type="text" id="name">
    <button type="submit">Submit</button>
</form>

<table>
    <tr>
        <th>Name</th>
        <th>Age</th>
    </tr>
    <tr>
        <td>Basha</td>
        <td>22</td>
    </tr>
</table>`,
        example: `<!DOCTYPE html>
<html>
<body>
    <h1>Student Registration</h1>

    <form>
        <label for="name">Name:</label>
        <input type="text" id="name" required>

        <br><br>

        <label for="email">Email:</label>
        <input type="email" id="email">

        <br><br>

        <label for="password">Password:</label>
        <input type="password" id="password">

        <br><br>

        <button type="submit">Register</button>
    </form>

    <h2>Students</h2>

    <table border="1">
        <tr>
            <th>Name</th>
            <th>Course</th>
        </tr>
        <tr>
            <td>Basha</td>
            <td>HTML</td>
        </tr>
    </table>
</body>
</html>`,
        output: `Student Registration

Name: [input field]
Email: [input field]
Password: [password field]
[Register]

Students

Name       Course
Basha      HTML`,
        realWorld: "Registration pages, login forms, feedback forms and student dashboards use forms and tables.",
        keyPoints: [
            "form collects user information.",
            "input creates form controls.",
            "label describes a form control.",
            "required makes a field mandatory.",
            "button creates clickable buttons.",
            "table creates a table.",
            "tr defines a row.",
            "th defines a header cell.",
            "td defines a data cell."
        ],
        practice: [
            { question: "Create a form with name and email fields and a submit button.", code: `<form>
    <label for="name">Name:</label>
    <input type="text" id="name" required>

    <br><br>

    <label for="email">Email:</label>
    <input type="email" id="email" required>

    <br><br>

    <button type="submit">Submit</button>
</form>`, output: `Name: [input field]

Email: [input field]

[Submit]` }
        ],
        questions: [
            { question: "Which input type is used for email addresses?", options: ["text", "email", "password", "number"], answer: "email", explanation: "type='email' provides an input intended for email addresses." },
            { question: "Which element defines a table row?", options: ["td", "th", "tr", "table"], answer: "tr", explanation: "tr represents a table row." },
            { question: "Which attribute makes an input mandatory?", options: ["checked", "required", "selected", "disabled"], answer: "required", explanation: "The required attribute prevents normal form submission when the field is empty." }
        ]
    },
    {
        title: "CSS Selectors and Properties",
        description: "Style webpages using CSS rules, selectors and common properties.",
        explanation: [
            { heading: "1. What is CSS?", content: "CSS styles HTML elements and controls colors, fonts, backgrounds, spacing and layouts." },
            { heading: "2. CSS Syntax", content: "A CSS rule contains a selector and a declaration block. Declarations contain a property and value." },
            { heading: "3. Inline CSS", content: "Inline CSS uses the style attribute directly on an HTML element." },
            { heading: "4. Internal CSS", content: "Internal CSS is written inside a style element, usually in the document head." },
            { heading: "5. External CSS", content: "External CSS is written in a separate .css file and connected using a link element." },
            { heading: "6. CSS Selectors", content: "Element selectors target HTML elements, class selectors start with a dot, and ID selectors start with #." },
            { heading: "7. Common Properties", content: "Common CSS properties include color, background-color, font-size, font-family, text-align and border." }
        ],
        syntax: `selector {
    property: value;
}

h1 {
    color: blue;
}

.message {
    font-size: 18px;
}

#heading {
    text-align: center;
}`,
        example: `<!DOCTYPE html>
<html>
<head>
    <title>CSS Example</title>

    <style>
        body {
            background-color: #f1f5f9;
            font-family: Arial, sans-serif;
        }

        h1 {
            color: blue;
            text-align: center;
        }

        .message {
            color: green;
            font-size: 20px;
        }
    </style>
</head>
<body>
    <h1>Welcome to CSS</h1>
    <p class="message">CSS makes webpages beautiful.</p>
</body>
</html>`,
        output: `A light background webpage

Welcome to CSS (blue, centered)

CSS makes webpages beautiful. (green text)`,
        realWorld: "CSS is used to create attractive navigation bars, product cards, login pages, buttons and responsive layouts.",
        keyPoints: [
            "CSS styles HTML elements.",
            "CSS rules use selectors and declarations.",
            "Inline CSS uses the style attribute.",
            "Internal CSS uses a style element.",
            "External CSS uses a separate .css file.",
            "Class selectors begin with a dot.",
            "ID selectors begin with #.",
            "CSS properties define visual styles."
        ],
        practice: [
            { question: "Style a heading blue and center-align it using CSS.", code: `<h1 class="heading">Welcome to CSS</h1>

<style>
.heading {
    color: blue;
    text-align: center;
}
</style>`, output: `Welcome to CSS

(Blue text, centered)` }
        ],
        questions: [
            { question: "Which symbol is used for a CSS class selector?", options: ["#", ".", "*", "@"], answer: ".", explanation: "A dot selects elements by class name." },
            { question: "Which symbol is used for an ID selector?", options: [".", "#", "&", "$"], answer: "#", explanation: "The # symbol selects an element by its ID." },
            { question: "Which HTML element connects an external CSS file?", options: ["style", "script", "link", "css"], answer: "link", explanation: "The link element connects an external stylesheet." }
        ]
    },
    {
        title: "CSS Box Model",
        description: "Understand content, padding, border, margin and CSS display properties.",
        explanation: [
            { heading: "1. What is the Box Model?", content: "The CSS box model describes how every element is represented as a rectangular box." },
            { heading: "2. Content", content: "Content is the actual text, image or other material inside an element." },
            { heading: "3. Padding", content: "Padding is the space between the content and its border." },
            { heading: "4. Border", content: "A border surrounds the content and padding." },
            { heading: "5. Margin", content: "Margin creates space outside an element's border." },
            { heading: "6. Width and Height", content: "Width and height control an element's dimensions. The default content-box sizing excludes padding and border from the declared dimensions." },
            { heading: "7. box-sizing", content: "box-sizing: border-box makes declared width and height include padding and border." },
            { heading: "8. Display Property", content: "The display property controls how an element participates in layout. Common values include block, inline, inline-block, flex, grid and none." }
        ],
        syntax: `.card {
    width: 300px;
    padding: 20px;
    border: 2px solid black;
    margin: 15px;
    box-sizing: border-box;
}`,
        example: `<!DOCTYPE html>
<html>
<head>
    <style>
        .card {
            width: 300px;
            padding: 20px;
            border: 2px solid blue;
            margin: 20px;
            background-color: lightblue;
            box-sizing: border-box;
        }
    </style>
</head>
<body>
    <div class="card">
        <h2>Student Card</h2>
        <p>Name: Basha</p>
        <p>Course: HTML & CSS</p>
    </div>
</body>
</html>`,
        output: `A 300px wide student card

Student Card
Name: Basha
Course: HTML & CSS

The card has padding, a blue border and outer margin.`,
        realWorld: "The box model is essential for designing product cards, navigation bars, profile sections and dashboard layouts.",
        keyPoints: [
            "Content holds the actual element content.",
            "Padding creates inner spacing.",
            "Border surrounds padding and content.",
            "Margin creates outer spacing.",
            "Width and height control dimensions.",
            "box-sizing: border-box includes padding and border.",
            "display controls element layout behavior."
        ],
        practice: [
            { question: "Create a card with padding, margin and a border.", code: `<div class="card">
    <h2>My Profile</h2>
    <p>Learning CSS Box Model.</p>
</div>

<style>
.card {
    padding: 20px;
    margin: 15px;
    border: 2px solid blue;
    width: 250px;
}
</style>`, output: `A profile card with 20px padding, 15px margin and a blue border.` }
        ],
        questions: [
            { question: "Which property creates space inside the border?", options: ["margin", "padding", "outline", "display"], answer: "padding", explanation: "Padding is the space between content and border." },
            { question: "Which property creates space outside the border?", options: ["padding", "margin", "width", "height"], answer: "margin", explanation: "Margin creates outer spacing around an element." },
            { question: "What does box-sizing: border-box do?", options: ["Removes border", "Includes padding and border in declared dimensions", "Hides the element", "Adds margin"], answer: "Includes padding and border in declared dimensions", explanation: "border-box includes padding and border within the specified width and height." }
        ]
    },
    {
        title: "Flexbox and CSS Grid",
        description: "Arrange webpage content using Flexbox and CSS Grid layouts.",
        explanation: [
            { heading: "1. What is Flexbox?", content: "Flexbox is a one-dimensional CSS layout system. It arranges items in a row or column." },
            { heading: "2. display: flex", content: "Setting display: flex on a container makes its direct children flex items." },
            { heading: "3. justify-content", content: "justify-content controls alignment along the main axis." },
            { heading: "4. align-items", content: "align-items controls alignment along the cross axis." },
            { heading: "5. flex-direction", content: "flex-direction controls whether items are arranged in a row or column." },
            { heading: "6. What is CSS Grid?", content: "CSS Grid is a two-dimensional layout system that arranges content in rows and columns." },
            { heading: "7. grid-template-columns", content: "grid-template-columns defines the column structure of a grid container." },
            { heading: "8. gap", content: "The gap property defines spacing between flex or grid items." }
        ],
        syntax: `.container {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 20px;
}

.grid-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 15px;
}`,
        example: `<!DOCTYPE html>
<html>
<head>
    <style>
        .flex-container {
            display: flex;
            justify-content: center;
            gap: 15px;
        }

        .box {
            background: lightblue;
            padding: 25px;
        }

        .grid-container {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 10px;
            margin-top: 20px;
        }
    </style>
</head>
<body>
    <h2>Flexbox Layout</h2>

    <div class="flex-container">
        <div class="box">One</div>
        <div class="box">Two</div>
        <div class="box">Three</div>
    </div>

    <h2>Grid Layout</h2>

    <div class="grid-container">
        <div class="box">A</div>
        <div class="box">B</div>
        <div class="box">C</div>
    </div>
</body>
</html>`,
        output: `Flexbox Layout
[One] [Two] [Three]

Grid Layout
[A] [B] [C]

The items are arranged using Flexbox and Grid.`,
        realWorld: "Flexbox is useful for navigation bars and aligned components. Grid is useful for product galleries and dashboard layouts.",
        keyPoints: [
            "Flexbox is one-dimensional.",
            "Grid is two-dimensional.",
            "display: flex enables Flexbox.",
            "display: grid enables CSS Grid.",
            "justify-content controls main-axis alignment.",
            "align-items controls cross-axis alignment.",
            "flex-direction controls item direction.",
            "gap controls spacing between items."
        ],
        practice: [
            { question: "Create a three-column grid layout.", code: `<div class="container">
    <div>HTML</div>
    <div>CSS</div>
    <div>JavaScript</div>
</div>

<style>
.container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 15px;
}

.container div {
    padding: 20px;
    background: lightblue;
}
</style>`, output: `[HTML] [CSS] [JavaScript]

Three equal-width columns.` }
        ],
        questions: [
            { question: "Which layout system is one-dimensional?", options: ["Grid", "Flexbox", "Table", "Position"], answer: "Flexbox", explanation: "Flexbox arranges items along one main axis." },
            { question: "Which property enables CSS Grid?", options: ["display: block", "display: flex", "display: grid", "position: grid"], answer: "display: grid", explanation: "display: grid makes an element a grid container." },
            { question: "Which property controls spacing between grid items?", options: ["margin", "gap", "color", "font-size"], answer: "gap", explanation: "The gap property controls spacing between grid rows and columns." }
        ]
    },
    {
        title: "Responsive Web Design",
        description: "Build webpages that adapt to mobile, tablet and desktop screens.",
        explanation: [
            { heading: "1. What is Responsive Design?", content: "Responsive web design makes webpages adapt to different screen sizes and devices." },
            { heading: "2. Viewport Meta Tag", content: "The viewport meta tag helps browsers set the page width to the device width and apply the intended initial scale." },
            { heading: "3. Media Queries", content: "Media queries apply CSS rules based on conditions such as viewport width." },
            { heading: "4. Mobile-First Design", content: "Mobile-first design starts with styles for smaller screens and adds layout enhancements for larger screens." },
            { heading: "5. Flexible Layouts", content: "Flexible layouts use percentages, fr units, max-width and responsive layout systems instead of relying only on fixed dimensions." },
            { heading: "6. Responsive Images", content: "Images can scale within their containers using max-width: 100% and height: auto." },
            { heading: "7. Testing Responsive Design", content: "Use browser developer tools to test different screen sizes and identify layout problems." }
        ],
        syntax: `@media (max-width: 768px) {
    .container {
        grid-template-columns: 1fr;
    }
}

img {
    max-width: 100%;
    height: auto;
}`,
        example: `<!DOCTYPE html>
<html>
<head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <style>
        .container {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 15px;
        }

        .card {
            padding: 25px;
            background: lightblue;
        }

        @media (max-width: 768px) {
            .container {
                grid-template-columns: 1fr;
            }
        }
    </style>
</head>
<body>
    <h1>Responsive Website</h1>

    <div class="container">
        <div class="card">HTML</div>
        <div class="card">CSS</div>
        <div class="card">JavaScript</div>
    </div>
</body>
</html>`,
        output: `Desktop:
[HTML] [CSS] [JavaScript]

Mobile:
[HTML]
[CSS]
[JavaScript]

The layout changes based on screen width.`,
        realWorld: "Responsive design is important for websites accessed on smartphones, tablets, laptops and desktop computers.",
        keyPoints: [
            "Responsive design adapts to different screens.",
            "The viewport meta tag helps mobile browsers.",
            "Media queries apply conditional CSS.",
            "Mobile-first design starts with smaller screens.",
            "Flexible layouts adapt to available space.",
            "max-width: 100% helps images fit their containers.",
            "Test layouts at different viewport sizes."
        ],
        practice: [
            { question: "Create a webpage that changes from two columns to one column on smaller screens.", code: `<div class="container">
    <div>First Column</div>
    <div>Second Column</div>
</div>

<style>
.container {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 15px;
}

@media (max-width: 600px) {
    .container {
        grid-template-columns: 1fr;
    }
}
</style>`, output: `Large screens:
[First Column] [Second Column]

Screens 600px wide or smaller:
[First Column]
[Second Column]` }
        ],
        questions: [
            { question: "Which CSS feature applies styles based on screen conditions?", options: ["Variables", "Media queries", "Comments", "Transitions"], answer: "Media queries", explanation: "Media queries apply styles based on conditions such as viewport width." },
            { question: "Which meta tag helps responsive layouts?", options: ["charset", "viewport", "description", "author"], answer: "viewport", explanation: "The viewport meta tag helps the page adapt to the device viewport." },
            { question: "Which CSS rule helps images fit within their containers?", options: ["width: 200px", "max-width: 100%", "display: none", "position: fixed"], answer: "max-width: 100%", explanation: "max-width: 100% prevents an image from exceeding its container width." }
        ]
    }
];

function HTMLCSSBeginner() {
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
            try {
                const token = localStorage.getItem("accessToken");

                if (!token) return;

                const response = await API.get("learning/progress/", {
                    params: {
                        subject: SUBJECT,
                        level: LEVEL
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
                            /^html-css-beginner-(\d+)$/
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
                    "Error loading HTML & CSS progress:",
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
                    subject: SUBJECT,
                    level: LEVEL,
                    topic_key: `html-css-beginner-${topicIndex + 1}`,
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
                "Error saving HTML & CSS progress:",
                error.response?.data || error.message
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
        ) {
            return;
        }

        const saved = await saveLessonCompletion(activeTopic);

        if (!saved) {
            alert("Unable to save lesson progress. Please try again.");
        }
    };

    const resetLessonQuiz = () => {
        setSelectedAnswers({});
        setQuizSubmitted(false);
        setSavingQuiz(false);
        setQuizSaved(false);
        setQuizSaveError("");
        setAutoCompletionError("");
    };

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

    const score = topic.questions.filter(
        (item, index) => selectedAnswers[index] === item.answer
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
                    subject: SUBJECT,
                    level: LEVEL,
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
                "Error saving HTML & CSS quiz result:",
                error.response?.data || error.message
            );

            setQuizSaveError(
                "Your answers were evaluated, but the quiz result could not be saved. Please try again."
            );

        } finally {
            setSavingQuiz(false);
        }
    };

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

    const progress = Math.round(
        (completedTopics.length / topics.length) * 100
    );

    return (
        <div className="beginner-container">

            <nav className="beginner-navbar">
                <h2>InterviewMate</h2>

                <button onClick={() => navigate("/learning/html-css")}>
                    Back to HTML & CSS Course
                </button>
            </nav>

            <div className="beginner-header">
                <div>
                    <span className="beginner-tag">
                        HTML & CSS LEARNING PATH
                    </span>

                    <h1>HTML & CSS Beginner Course 🎨</h1>

                    <p>
                        Learn HTML and CSS step by step with practical examples.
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

                        <p>Take the HTML & CSS Beginner assessment.</p>

                        <button
                            onClick={() =>
                                navigate("/learning/html-css/beginner/quiz")
                            }
                        >
                            Start Beginner Quiz
                        </button>

                        <button
                            onClick={() =>
                                navigate("/learning/html-css/beginner/editor")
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

export default HTMLCSSBeginner;
