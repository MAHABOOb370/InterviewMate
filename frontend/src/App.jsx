
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import LearningCenter from "./pages/LearningCenter";

// ================= PYTHON =================

import PythonCourse from "./pages/PythonCourse";
import PythonBeginner from "./pages/PythonBeginner";
import PythonBeginnerQuiz from "./pages/PythonBeginnerQuiz";
import PythonCodeEditor from "./pages/PythonCodeEditor";
import PythonIntermediate from "./pages/PythonIntermediate";
import PythonIntermediateQuiz from "./pages/PythonIntermediateQuiz";
import PythonAdvanced from "./pages/PythonAdvanced";
import PythonAdvancedQuiz from "./pages/PythonAdvancedQuiz";

// ================= JAVA =================

import JavaCourse from "./pages/JavaCourse";
import JavaBeginner from "./pages/JavaBeginner";
import JavaBeginnerQuiz from "./pages/JavaBeginnerQuiz";
import JavaIntermediate from "./pages/JavaIntermediate";
import JavaAdvanced from "./pages/JavaAdvanced";
import JavaPracticeQuiz from "./pages/JavaPracticeQuiz";
import JavaCodeEditor from "./pages/JavaCodeEditor";

// ================= SQL =================

import SQLCourse from "./pages/SQLCourse";
import SQLBeginner from "./pages/SQLBeginner";
import SQLBeginnerQuiz from "./pages/SQLBeginnerQuiz";
import SQLIntermediate from "./pages/SQLIntermediate";
import SQLAdvanced from "./pages/SQLAdvanced";
import SQLCodeEditor from "./pages/SQLCodeEditor";
import SQLIntermediateQuiz from "./pages/SQLIntermediateQuiz";
import SQLAdvancedQuiz from "./pages/SQLAdvancedQuiz";

// ================= HTML & CSS =================

import HTMLCSSBeginner from "./pages/HTMLCSSBeginner";
import HTMLCSSBeginnerQuiz from "./pages/HTMLCSSBeginnerQuiz";
import HTMLCSSCodeEditor from "./pages/HTMLCSSCodeEditor";
import HTMLCSSLearningPath from "./pages/HTMLCSSLearningPath";
import HTMLCSSIntermediate from "./pages/HTMLCSSIntermediate";
import HTMLCSSIntermediateQuiz from "./pages/HTMLCSSIntermediateQuiz";
import HTMLCSSIntermediateCodeEditor from "./pages/HTMLCSSIntermediateCodeEditor";
import HTMLCSSAdvanced from "./pages/HTMLCSSAdvanced";
import HTMLCSSAdvancedQuiz from "./pages/HTMLCSSAdvancedQuiz";
import HTMLCSSAdvancedCodeEditor from "./pages/HTMLCSSAdvancedCodeEditor";

// ================= JAVASCRIPT =================

import JavaScriptCourse from "./pages/JavaScriptCourse";

import JavaScriptBeginner from "./pages/JavaScriptBeginner";
import JavaScriptBeginnerQuiz from "./pages/JavaScriptBeginnerQuiz";
import JavaScriptBeginnerCodeEditor from "./pages/JavaScriptBeginnerCodeEditor";

import JavaScriptIntermediate from "./pages/JavaScriptIntermediate";
import JavaScriptIntermediateQuiz from "./pages/JavaScriptIntermediateQuiz";
import JavaScriptIntermediateCodeEditor from "./pages/JavaScriptIntermediateCodeEditor";

import JavaScriptAdvancedCodeEditor from "./pages/JavaScriptAdvancedCodeEditor";
import JavaScriptAdvanced from "./pages/JavaScriptAdvanced";
import JavaScriptAdvancedQuiz from "./pages/JavaScriptAdvancedQuiz";


//=========================DJANGO============================

import DjangoCourse from "./pages/DjangoCourse";

import DjangoBeginner from "./pages/DjangoBeginner";
import DjangoBeginnerQuiz from "./pages/DjangoBeginnerQuiz";
import DjangoCodeEditor from "./pages/DjangoCodeEditor";
import DjangoIntermediate from "./pages/DjangoIntermediate";
import DjangoIntermediateQuiz from "./pages/DjangoIntermediateQuiz";
import DjangoIntermediateEditor from "./pages/DjangoIntermediateEditor";
import DjangoAdvanced from "./pages/DjangoAdvanced";
import DjangoAdvancedQuiz from "./pages/DjangoAdvancedQuiz";
import DjangoAdvancedEditor from "./pages/DjangoAdvancedEditor";


import ReactBeginner from "./pages/ReactBeginner";
import ReactCourse from "./pages/ReactCourse";
import ReactBeginnerQuiz from "./pages/ReactBeginnerQuiz";
import ReactBeginnerEditor from "./pages/ReactBeginnerEditor";
import ReactIntermediate from "./pages/ReactIntermediate";
import ReactIntermediateQuiz from "./pages/ReactIntermediateQuiz";
import ReactIntermediateEditor from "./pages/ReactIntermediateEditor";
import ReactAdvanced from "./pages/ReactAdvanced";
import ReactAdvancedQuiz from "./pages/ReactAdvancedQuiz";
import ReactAdvancedEditor from "./pages/ReactAdvancedEditor";


import SoftwareTestingBeginner from "./pages/SoftwareTestingBeginner";
import SoftwareTestingBeginnerQuiz from "./pages/SoftwareTestingBeginnerQuiz";
import SoftwareTestingBeginnerEditor from "./pages/SoftwareTestingBeginnerEditor";
import SoftwareTestingIntermediate from "./pages/SoftwareTestingIntermediate";
import SoftwareTestingCourse from "./pages/SoftwareTestingCourse";
import SoftwareTestingIntermediateQuiz from "./pages/SoftwareTestingIntermediateQuiz";
import SoftwareTestingIntermediateEditor from "./pages/SoftwareTestingIntermediateEditor";
import SoftwareTestingAdvanced from "./pages/SoftwareTestingAdvanced";
import SoftwareTestingAdvancedQuiz from "./pages/SoftwareTestingAdvancedQuiz";
import SoftwareTestingAdvancedEditor from "./pages/SoftwareTestingAdvancedEditor";


import PracticeTests from "./pages/PracticeTests";
import PracticeTestConfig from "./pages/PracticeTestConfig";
import PracticeTest from "./pages/PracticeTest";

import MockInterview from "./pages/MockInterview";
import MockInterviewSession from "./pages/MockInterviewSession";



// ================= REPORTS =================

import PerformanceReports from "./pages/PerformanceReports";


// ================= JAVASCRIPT ADVANCED PLACEHOLDER =================

function JavaScriptAdvancedComingSoon() {
    return (
        <div className="course-container">

            <nav className="course-navbar">
                <h2>InterviewMate</h2>
            </nav>

            <main className="course-content">

                <div className="course-header">

                    <span className="beginner-tag">
                        JAVASCRIPT ADVANCED
                    </span>

                    <h1>JavaScript Advanced</h1>

                    <p>
                        Advanced JavaScript lessons, quizzes and coding
                        practice are currently under development.
                    </p>

                </div>

                <div className="level-card">

                    <h2>Coming Soon!</h2>

                    <p>
                        We are preparing advanced JavaScript topics
                        and practical exercises for you.
                    </p>

                    <ul>
                        <li>Advanced Functions and Closures</li>
                        <li>Execution Context and Event Loop</li>
                        <li>Advanced Promises and Async JavaScript</li>
                        <li>Prototypes and Classes</li>
                        <li>Advanced DOM Manipulation</li>
                        <li>JavaScript Design Patterns</li>
                    </ul>

                </div>

            </main>

        </div>
    );
}


// ================= MAIN APP =================

function App() {

    return (
        <BrowserRouter>

            <Routes>

                {/* ================= DEFAULT ROUTE ================= */}

                <Route
                    path="/"
                    element={<Navigate to="/register" replace />}
                />


                {/* ================= AUTHENTICATION ================= */}

                <Route
                    path="/register"
                    element={<Register />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />


                {/* ================= PROTECTED ROUTES ================= */}

                <Route element={<ProtectedRoute />}>

                    {/* Dashboard */}

                    <Route
                        path="/dashboard"
                        element={<Dashboard />}
                    />


                    {/* ================= LEARNING CENTER ================= */}

                    <Route
                        path="/learning"
                        element={<LearningCenter />}
                    />


                    {/* ================= PYTHON ================= */}

                    <Route
                        path="/learning/python"
                        element={<PythonCourse />}
                    />

                    {/* Python Beginner */}

                    <Route
                        path="/learning/python/beginner"
                        element={<PythonBeginner />}
                    />

                    <Route
                        path="/learning/python/beginner/quiz"
                        element={<PythonBeginnerQuiz />}
                    />

                    <Route
                        path="/learning/python/beginner/editor"
                        element={<PythonCodeEditor />}
                    />

                    {/* Python Intermediate */}

                    <Route
                        path="/learning/python/intermediate"
                        element={<PythonIntermediate />}
                    />

                    <Route
                        path="/learning/python/intermediate/quiz"
                        element={<PythonIntermediateQuiz />}
                    />

                    <Route
                        path="/learning/python/intermediate/editor"
                        element={<PythonCodeEditor />}
                    />

                    {/* Python Advanced */}

                    <Route
                        path="/learning/python/advanced"
                        element={<PythonAdvanced />}
                    />

                    <Route
                        path="/learning/python/advanced/quiz"
                        element={<PythonAdvancedQuiz />}
                    />

                    <Route
                        path="/learning/python/advanced/editor"
                        element={<PythonCodeEditor />}
                    />


                    {/* ================= JAVA ================= */}

                    <Route
                        path="/learning/java"
                        element={<JavaCourse />}
                    />

                    {/* Java Beginner */}

                    <Route
                        path="/learning/java/beginner"
                        element={<JavaBeginner />}
                    />

                    <Route
                        path="/learning/java/beginner/quiz"
                        element={<JavaBeginnerQuiz />}
                    />

                    <Route
                        path="/learning/java/beginner/editor"
                        element={<JavaCodeEditor />}
                    />

                    {/* Java Intermediate */}

                    <Route
                        path="/learning/java/intermediate"
                        element={<JavaIntermediate />}
                    />

                    <Route
                        path="/learning/java/intermediate/quiz"
                        element={<JavaPracticeQuiz level="Intermediate" />}
                    />

                    <Route
                        path="/learning/java/intermediate/editor"
                        element={<JavaCodeEditor />}
                    />

                    {/* Java Advanced */}

                    <Route
                        path="/learning/java/advanced"
                        element={<JavaAdvanced />}
                    />

                    <Route
                        path="/learning/java/advanced/quiz"
                        element={<JavaPracticeQuiz level="Advanced" />}
                    />

                    <Route
                        path="/learning/java/advanced/editor"
                        element={<JavaCodeEditor />}
                    />


                    {/* ================= SQL ================= */}

                    <Route
                        path="/learning/sql"
                        element={<SQLCourse />}
                    />

                    {/* SQL Beginner */}

                    <Route
                        path="/learning/sql/beginner"
                        element={<SQLBeginner />}
                    />

                    <Route
                        path="/learning/sql/beginner/quiz"
                        element={<SQLBeginnerQuiz />}
                    />

                    <Route
                        path="/learning/sql/beginner/editor"
                        element={<SQLCodeEditor />}
                    />

                    {/* SQL Intermediate */}

                    <Route
                        path="/learning/sql/intermediate"
                        element={<SQLIntermediate />}
                    />

                    <Route
                        path="/learning/sql/intermediate/quiz"
                        element={<SQLIntermediateQuiz />}
                    />

                    <Route
                        path="/learning/sql/intermediate/editor"
                        element={<SQLCodeEditor />}
                    />

                    {/* SQL Advanced */}

                    <Route
                        path="/learning/sql/advanced"
                        element={<SQLAdvanced />}
                    />

                    <Route
                        path="/learning/sql/advanced/quiz"
                        element={<SQLAdvancedQuiz />}
                    />

                    <Route
                        path="/learning/sql/advanced/editor"
                        element={<SQLCodeEditor />}
                    />


                    {/* ================= HTML & CSS ================= */}

                    <Route
                        path="/learning/html-css"
                        element={<HTMLCSSLearningPath />}
                    />

                    {/* HTML & CSS Beginner */}

                    <Route
                        path="/learning/html-css/beginner"
                        element={<HTMLCSSBeginner />}
                    />

                    <Route
                        path="/learning/html-css/beginner/quiz"
                        element={<HTMLCSSBeginnerQuiz />}
                    />

                    <Route
                        path="/learning/html-css/beginner/editor"
                        element={<HTMLCSSCodeEditor />}
                    />

                    {/* HTML & CSS Intermediate */}

                    <Route
                        path="/learning/html-css/intermediate"
                        element={<HTMLCSSIntermediate />}
                    />

                    <Route
                        path="/learning/html-css/intermediate/quiz"
                        element={<HTMLCSSIntermediateQuiz />}
                    />

                    <Route
                        path="/learning/html-css/intermediate/editor"
                        element={<HTMLCSSIntermediateCodeEditor />}
                    />

                    {/* HTML & CSS Advanced */}

                    <Route
                        path="/learning/html-css/advanced"
                        element={<HTMLCSSAdvanced />}
                    />

                    <Route
                        path="/learning/html-css/advanced/quiz"
                        element={<HTMLCSSAdvancedQuiz />}
                    />

                    <Route
                        path="/learning/html-css/advanced/editor"
                        element={<HTMLCSSAdvancedCodeEditor />}
                    />


                    {/* ================= JAVASCRIPT ================= */}

                    <Route
                        path="/learning/javascript"
                        element={<JavaScriptCourse />}
                    />

                    {/* JavaScript Beginner */}

                    <Route
                        path="/learning/javascript/beginner"
                        element={<JavaScriptBeginner />}
                    />

                    <Route
                        path="/learning/javascript/beginner/quiz"
                        element={<JavaScriptBeginnerQuiz />}
                    />

                    <Route
                        path="/learning/javascript/beginner/editor"
                        element={<JavaScriptBeginnerCodeEditor />}
                    />

                    {/* JavaScript Intermediate */}

                    <Route
                        path="/learning/javascript/intermediate"
                        element={<JavaScriptIntermediate />}
                    />

                    <Route
                        path="/learning/javascript/intermediate/quiz"
                        element={<JavaScriptIntermediateQuiz />}
                    />

                    <Route
                        path="/learning/javascript/intermediate/editor"
                        element={<JavaScriptIntermediateCodeEditor />}
                    />

                    {/* JavaScript Advanced */}

                    <Route
                        path="/learning/javascript/advanced"
                        element={<JavaScriptAdvanced />}
                    />

                    <Route
                        path="/learning/javascript/advanced/quiz"
                        element={<JavaScriptAdvancedQuiz />}
                    />

                    <Route
                        path="/learning/javascript/advanced/editor"
                        element={<JavaScriptAdvancedCodeEditor />}
                    />

                    {/* Django Beginning */}

                    <Route
                        path="/learning/django"
                        element={<DjangoCourse />}
                    />

                    <Route
                        path="/learning/django/beginner"
                        element={<DjangoBeginner />}                    />  
                    <Route
                        path="/learning/django/beginner/quiz"
                        element={<DjangoBeginnerQuiz />}
                    />

                    <Route
                        path="/learning/django/beginner/editor"
                        element={<DjangoCodeEditor />}
                    />

                    <Route
                        path="/learning/django/intermediate"
                        element={<DjangoIntermediate />}
                    />

                    <Route
                        path="/learning/django/intermediate/quiz"
                        element={<DjangoIntermediateQuiz />}
                    />

                    <Route
                        path="/learning/django/intermediate/editor"
                        element={<DjangoIntermediateEditor />}
                    />

                    <Route
                        path="/learning/django/advanced"
                        element={<DjangoAdvanced />}
                    />
                    <Route
                        path="/learning/django/advanced/quiz"
                        element={<DjangoAdvancedQuiz />}
                    />

                    <Route
                        path="/learning/django/advanced/editor"
                        element={<DjangoAdvancedEditor />}
                    />


                    <Route
                        path="/learning/react/beginner"
                        element={<ReactBeginner />}
                    />
                    <Route
                        path="/learning/react"
                        element={<ReactCourse />}
                    />
                    <Route
                        path="/learning/react/beginner/quiz"
                        element={<ReactBeginnerQuiz />}
                    />

                    <Route
                        path="/learning/react/beginner/editor"
                        element={<ReactBeginnerEditor />}
                    />
                    <Route
                        path="/learning/react/intermediate"
                        element={<ReactIntermediate />}
                    />
                    <Route
                        path="/learning/react/intermediate/quiz"
                        element={<ReactIntermediateQuiz />}
                    />
                    <Route
                        path="/learning/react/intermediate/editor"
                        element={<ReactIntermediateEditor />}
                    />
                    <Route
                        path="/learning/react/advanced"
                        element={<ReactAdvanced />}
                    />
                    <Route
                        path="/learning/react/advanced/quiz"
                        element={<ReactAdvancedQuiz />}
                    />
                    <Route
                        path="/learning/react/advanced/editor"
                        element={<ReactAdvancedEditor />}
                    />


                    <Route
                        path="/learning/software-testing/beginner"
                        element={<SoftwareTestingBeginner />}
                    />
                    <Route
                        path="/learning/software-testing/beginner/quiz"
                        element={<SoftwareTestingBeginnerQuiz />}
                    />
                    <Route
                        path="/learning/software-testing/beginner/editor"
                        element={<SoftwareTestingBeginnerEditor />}
                    />
                    <Route
                        path="/learning/software-testing/intermediate"
                        element={<SoftwareTestingIntermediate />}
                    />
                    <Route
                        path="/learning/software-testing"
                        element={<SoftwareTestingCourse />}
                    />
                    <Route
                        path="/learning/software-testing/intermediate/quiz"
                        element={<SoftwareTestingIntermediateQuiz />}
                    />
                    <Route
                        path="/learning/software-testing/intermediate/editor"
                        element={<SoftwareTestingIntermediateEditor />}
                    />
                    <Route
                        path="/learning/software-testing/advanced"
                        element={<SoftwareTestingAdvanced />}
                    />
                    <Route
                        path="/learning/software-testing/advanced/quiz"
                        element={<SoftwareTestingAdvancedQuiz />}
                    />
                    <Route
                        path="/learning/software-testing/advanced/editor"
                        element={<SoftwareTestingAdvancedEditor />}
                    />



                    {/* ================= PRACTICE TESTS ================= */}

                    <Route
                        path="/practice-tests"
                        element={<PracticeTests />}
                    />
                    <Route
                        path="/practice-tests/config"
                        element={<PracticeTestConfig />}
                    />
                    <Route
                        path="/practice-tests/test"
                        element={<PracticeTest />}
                    />


                    {/* ================= MOCK INTERVIEW ================= */}

                    <Route
                        path="/mock-interview"
                        element={<MockInterview />}
                    />

                    <Route
                        path="/mock-interview/session"
                        element={<MockInterviewSession />}
                    />
                    {/* ================= PERFORMANCE REPORTS ================= */}

                    <Route
                        path="/reports"
                        element={<PerformanceReports />}
                    />


                </Route>


                {/* ================= INVALID ROUTES ================= */}

                <Route
                    path="*"
                    element={<Navigate to="/learning" replace />}
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;