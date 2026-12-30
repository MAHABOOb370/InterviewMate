
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function DjangoCodeEditor() {
    const navigate = useNavigate();

    const [code, setCode] = useState(
`from django.http import HttpResponse

def home(request):
    return HttpResponse("Hello, Django!")`
    );

    const [output, setOutput] = useState("");
    const [error, setError] = useState("");

    const runCode = () => {
        setOutput("");
        setError("");

        if (!code.trim()) {
            setError("Please write some Django code first.");
            return;
        }

        setOutput(
`Django Practice Workspace

Your code is ready for testing.

To execute this code:

1. Open your Django project folder in VS Code.
2. Open the terminal.
3. Activate your virtual environment.
4. Make sure Django is installed:
   pip install django
5. Run your Django project:
   python manage.py runserver

Then open:
http://127.0.0.1:8000/

Note: This browser editor stores and displays your code. Actual Django execution happens in your Django environment.`
        );
    };

    const resetEditor = () => {
        setCode(
`from django.http import HttpResponse

def home(request):
    return HttpResponse("Hello, Django!")`
        );
        setOutput("");
        setError("");
    };

    const loadExample = (example) => {
        setCode(example);
        setOutput("");
        setError("");
    };

    return (
        <div className="editor-container">
            <nav className="editor-navbar">
                <h2>InterviewMate</h2>

                <button
                    onClick={() =>
                        navigate("/learning/django/beginner")
                    }
                >
                    Back to Lessons
                </button>
            </nav>

            <main className="editor-content">
                <div className="editor-heading">
                    <div>
                        <span>DJANGO PLAYGROUND</span>
                        <h1>Django Code Editor 🌐</h1>
                        <p>Write, practise and explore Django code.</p>
                    </div>

                    <div className="runtime-status">
                        <span className="status-ready">
                            ● Practice Mode
                        </span>
                    </div>
                </div>

                <div className="editor-workspace">
                    <div className="editor-panel">
                        <div className="editor-toolbar">
                            <span>📄 views.py</span>

                            <div>
                                <button onClick={resetEditor}>
                                    Reset
                                </button>

                                <button
                                    className="run-button"
                                    onClick={runCode}
                                >
                                    ▶ Run Instructions
                                </button>
                            </div>
                        </div>

                        <textarea
                            className="python-textarea"
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            spellCheck="false"
                            placeholder="Write your Django code here..."
                        />
                    </div>

                    <div className="output-panel">
                        <h3>Terminal Output</h3>

                        <pre>
                            {output || "Your practice instructions will appear here..."}
                        </pre>

                        {error && (
                            <div className="editor-error">
                                <strong>Django Error:</strong>
                                <pre>{error}</pre>
                            </div>
                        )}
                    </div>
                </div>

                <div className="editor-tips">
                    <h3>💡 Try these Django programs</h3>

                    <button
                        onClick={() =>
                            loadExample(
`from django.http import HttpResponse

def home(request):
    return HttpResponse("Hello, Django!")`
                            )
                        }
                    >
                        Hello Django
                    </button>

                    <button
                        onClick={() =>
                            loadExample(
`from django.http import HttpResponse

def about(request):
    return HttpResponse("Welcome to About Page")`
                            )
                        }
                    >
                        Create View
                    </button>

                    <button
                        onClick={() =>
                            loadExample(
`from django.urls import path
from . import views

urlpatterns = [
    path("", views.home, name="home"),
]`
                            )
                        }
                    >
                        URL Routing
                    </button>

                    <button
                        onClick={() =>
                            loadExample(
`from django.db import models

class Student(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    age = models.IntegerField()

    def __str__(self):
        return self.name`
                            )
                        }
                    >
                        Create Model
                    </button>
                </div>
            </main>
        </div>
    );
}

export default DjangoCodeEditor;
