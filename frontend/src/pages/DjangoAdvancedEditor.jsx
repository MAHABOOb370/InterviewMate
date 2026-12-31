
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function DjangoAdvancedEditor() {
    const navigate = useNavigate();

    const defaultCode =
`from django.db.models import Count
from .models import Student

students = Student.objects.annotate(
    total_books=Count("books")
).order_by("-total_books")

for student in students:
    print(student.name, student.total_books)`;

    const [code, setCode] = useState(defaultCode);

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
`Django Advanced Practice Workspace

Your Django code is ready for testing.

Practice instructions:

1. Open your Django project folder in VS Code.
2. Activate your virtual environment.
3. Install the required packages if necessary:
   pip install django djangorestframework

4. Copy your code into the appropriate Django file.

5. Check your code for errors.

6. If you are working with models, run:
   python manage.py makemigrations
   python manage.py migrate

7. Start your Django server:
   python manage.py runserver

8. Open your application:
   http://127.0.0.1:8000/

Advanced Practice Topics:
- ORM Query Optimization
- Django REST Framework
- ViewSets and Routers
- JWT Authentication
- Custom Permissions
- Django Signals and Middleware
- Caching
- Background Tasks
- Testing and Deployment

Important:
This browser editor stores and displays your Django code.
Actual Django execution happens inside your Django project in VS Code.`
        );
    };

    const resetEditor = () => {
        setCode(defaultCode);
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
                        navigate("/learning/django/advanced")
                    }
                >
                    Back to Lessons
                </button>
            </nav>

            <main className="editor-content">
                <div className="editor-heading">
                    <div>
                        <span>DJANGO PLAYGROUND</span>
                        <h1>Django Advanced Editor 🚀</h1>
                        <p>
                            Practise ORM optimization, REST APIs,
                            JWT authentication, permissions and
                            advanced Django development.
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
                            <span>📄 Django Advanced Practice</span>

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
                            placeholder="Write your advanced Django code here..."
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
                    <h3>💡 Try these Advanced Django programs</h3>

                    <button
                        onClick={() =>
                            loadExample(
`from django.db.models import Count
from .models import Student

students = Student.objects.annotate(
    total_books=Count("books")
).order_by("-total_books")

for student in students:
    print(student.name, student.total_books)`
                            )
                        }
                    >
                        ORM Optimization
                    </button>

                    <button
                        onClick={() =>
                            loadExample(
`from rest_framework import serializers
from .models import Student

class StudentSerializer(serializers.ModelSerializer):

    class Meta:
        model = Student
        fields = "__all__"

    def validate_age(self, value):
        if value < 5:
            raise serializers.ValidationError(
                "Age must be at least 5."
            )
        return value`
                            )
                        }
                    >
                        Advanced Serializer
                    </button>

                    <button
                        onClick={() =>
                            loadExample(
`from rest_framework.viewsets import ModelViewSet
from rest_framework.permissions import IsAuthenticated
from .models import Student
from .serializers import StudentSerializer

class StudentViewSet(ModelViewSet):
    queryset = Student.objects.all()
    serializer_class = StudentSerializer
    permission_classes = [IsAuthenticated]`
                            )
                        }
                    >
                        ViewSet and Permissions
                    </button>

                    <button
                        onClick={() =>
                            loadExample(
`from django.db.models.signals import post_save
from django.dispatch import receiver
from django.contrib.auth.models import User

@receiver(post_save, sender=User)
def user_created(sender, instance, created, **kwargs):
    if created:
        print("New user created:", instance.username)`
                            )
                        }
                    >
                        Django Signals
                    </button>

                    <button
                        onClick={() =>
                            loadExample(
`from django.views.decorators.cache import cache_page
from django.urls import path
from . import views

urlpatterns = [
    path(
        "students/",
        cache_page(60 * 5)(views.student_list),
        name="student-list"
    )
]`
                            )
                        }
                    >
                        View Caching
                    </button>

                    <button
                        onClick={() =>
                            loadExample(
`from django.test import TestCase
from django.urls import reverse

class StudentPageTest(TestCase):

    def test_student_page(self):
        response = self.client.get(
            reverse("student-list")
        )

        self.assertEqual(response.status_code, 200)`
                            )
                        }
                    >
                        Django Testing
                    </button>
                </div>
            </main>
        </div>
    );
}

export default DjangoAdvancedEditor;
