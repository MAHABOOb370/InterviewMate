
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function DjangoIntermediateEditor() {
    const navigate = useNavigate();

    const [code, setCode] = useState(
`from django.db import models

class Student(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    age = models.IntegerField()

    def __str__(self):
        return self.name`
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
`Django Intermediate Practice Workspace

Your Django code is ready for testing.

Practice instructions:

1. Open your Django project folder in VS Code.
2. Activate your virtual environment.
3. Install Django if required:
   pip install django

4. Copy your code into the appropriate Django file.

5. Check your code for errors.

6. If you are working with models, run:
   python manage.py makemigrations
   python manage.py migrate

7. Start your Django server:
   python manage.py runserver

8. Open your application:
   http://127.0.0.1:8000/

Important:
This browser editor stores and displays your Django code.
Actual Django execution happens inside your Django project in VS Code.`
        );
    };

    const resetEditor = () => {
        setCode(
`from django.db import models

class Student(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    age = models.IntegerField()

    def __str__(self):
        return self.name`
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
                        navigate("/learning/django/intermediate")
                    }
                >
                    Back to Lessons
                </button>
            </nav>

            <main className="editor-content">
                <div className="editor-heading">
                    <div>
                        <span>DJANGO PLAYGROUND</span>
                        <h1>Django Intermediate Editor 🌐</h1>
                        <p>
                            Practise ORM, ModelForms, Class-Based Views
                            and Django REST Framework.
                        </p>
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
                            <span>📄 Django Practice</span>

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
                            {output ||
                                "Your practice instructions will appear here..."}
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
                        Django ORM Model
                    </button>

                    <button
                        onClick={() =>
                            loadExample(
`from django import forms
from .models import Student

class StudentForm(forms.ModelForm):

    class Meta:
        model = Student
        fields = ["name", "email", "age"]`
                            )
                        }
                    >
                        ModelForm
                    </button>

                    <button
                        onClick={() =>
                            loadExample(
`from django.views.generic import ListView
from .models import Student

class StudentListView(ListView):
    model = Student
    template_name = "students.html"
    context_object_name = "students"`
                            )
                        }
                    >
                        Class-Based View
                    </button>

                    <button
                        onClick={() =>
                            loadExample(
`from rest_framework import serializers
from .models import Student

class StudentSerializer(serializers.ModelSerializer):

    class Meta:
        model = Student
        fields = "__all__"`
                            )
                        }
                    >
                        DRF Serializer
                    </button>
                </div>
            </main>
        </div>
    );
}

export default DjangoIntermediateEditor;
