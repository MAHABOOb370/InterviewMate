
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const topics = [
    {
        title: "Django REST Framework and APIView",
        description: "Build RESTful APIs using Django REST Framework and handle HTTP requests.",
        explanation: [
            { heading: "1. What is Django REST Framework?", content: "Django REST Framework (DRF) is a toolkit for building Web APIs using Django. It provides serializers, API views, authentication, permissions and other API features." },
            { heading: "2. What is an API?", content: "An API allows two applications to communicate. A frontend React application can send HTTP requests to a Django backend and receive JSON responses." },
            { heading: "3. APIView", content: "APIView is a DRF class that provides methods for handling HTTP requests such as GET, POST, PUT, PATCH and DELETE." },
            { heading: "4. Request and Response", content: "DRF provides Request and Response objects. Request provides parsed request data, while Response returns content that can be rendered into different formats." },
            { heading: "5. HTTP Status Codes", content: "Status codes communicate the result of an API request. Examples include 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 403 Forbidden and 404 Not Found." }
        ],
        syntax: `from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

class StudentAPIView(APIView):
    def get(self, request):
        return Response({"message": "Students"})`,
        example: `from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import Student

class StudentAPIView(APIView):

    def get(self, request):
        students = Student.objects.all()

        data = [
            {
                "id": student.id,
                "name": student.name
            }
            for student in students
        ]

        return Response(data, status=status.HTTP_200_OK)

    def post(self, request):
        name = request.data.get("name")

        student = Student.objects.create(name=name)

        return Response(
            {"id": student.id, "name": student.name},
            status=status.HTTP_201_CREATED
        )`,
        output: `GET /api/students/
200 OK
[
    {"id": 1, "name": "Basha"}
]

POST /api/students/
201 Created
{"id": 2, "name": "Rahul"}`,
        realWorld: "A React student management dashboard communicates with Django REST APIs to retrieve student records and create new students.",
        keyPoints: [
            "DRF is used to build Web APIs.",
            "APIView handles HTTP requests.",
            "GET retrieves data.",
            "POST creates data.",
            "PUT and PATCH update data.",
            "DELETE removes data.",
            "Response returns API data.",
            "HTTP status codes communicate request results."
        ],
        practice: [
            {
                question: "Create an APIView that returns a welcome message.",
                code: `from rest_framework.views import APIView
from rest_framework.response import Response

class HomeAPIView(APIView):
    def get(self, request):
        return Response({
            "message": "Welcome to Django API"
        })`,
                output: `{
    "message": "Welcome to Django API"
}`
            },
            {
                question: "Create an API endpoint that returns a student using POST.",
                code: `from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

class StudentAPIView(APIView):
    def post(self, request):
        name = request.data.get("name")

        return Response(
            {"name": name},
            status=status.HTTP_201_CREATED
        )`,
                output: `201 Created
{"name": "Basha"}`
            }
        ],
        questions: [
            { question: "Which class is used to create a DRF class-based API view?", options: ["APIView", "ModelForm", "TemplateView", "HttpResponse"], answer: "APIView", explanation: "APIView provides a class-based structure for handling REST API requests." },
            { question: "Which object is commonly used to return data from a DRF view?", options: ["Request", "Response", "QuerySet", "Model"], answer: "Response", explanation: "DRF Response returns API content and supports content negotiation." },
            { question: "Which HTTP status code represents successful resource creation?", options: ["200", "201", "404", "500"], answer: "201", explanation: "HTTP 201 Created indicates that a resource was successfully created." }
        ]
    },
    {
        title: "Serializers and ModelSerializers",
        description: "Convert Django model instances into JSON-compatible data and validate incoming API data.",
        explanation: [
            { heading: "1. What is Serialization?", content: "Serialization converts complex objects such as Django model instances into simple data types that can be rendered as JSON or other formats." },
            { heading: "2. What is a Serializer?", content: "A DRF Serializer converts data into native Python datatypes and validates incoming data before it is used by an application." },
            { heading: "3. ModelSerializer", content: "ModelSerializer automatically creates serializer fields based on a Django model. It reduces the amount of repetitive code." },
            { heading: "4. Validation", content: "Serializers validate incoming data using is_valid(). Validated information is available through validated_data." },
            { heading: "5. Saving Data", content: "The save() method creates or updates model instances through the serializer's create() or update() implementation." }
        ],
        syntax: `from rest_framework import serializers
from .models import Student

class StudentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Student
        fields = "__all__"`,
        example: `from rest_framework import serializers
from .models import Student

class StudentSerializer(serializers.ModelSerializer):

    class Meta:
        model = Student
        fields = ["id", "name", "email"]

# Serialize a student
student = Student.objects.first()
serializer = StudentSerializer(student)

print(serializer.data)

# Validate incoming data
serializer = StudentSerializer(data={
    "name": "Basha",
    "email": "basha@example.com"
})

if serializer.is_valid():
    serializer.save()
else:
    print(serializer.errors)`,
        output: `Serialized data:
{
    "id": 1,
    "name": "Basha",
    "email": "basha@example.com"
}

Validation:
Valid data accepted.
Student saved successfully.`,
        realWorld: "A React frontend receives JSON student records from Django serializers and sends validated JSON data when registering new students.",
        keyPoints: [
            "Serializers convert complex data into native Python data.",
            "ModelSerializer is based on a Django model.",
            "Meta specifies the model and fields.",
            "is_valid() checks incoming data.",
            "validated_data contains validated values.",
            "serializer.errors contains validation errors.",
            "save() creates or updates model records.",
            "read_only_fields prevents client modification of selected fields."
        ],
        practice: [
            {
                question: "Create a ModelSerializer for a Book model.",
                code: `from rest_framework import serializers
from .models import Book

class BookSerializer(serializers.ModelSerializer):
    class Meta:
        model = Book
        fields = "__all__"`,
                output: "Book model fields can be serialized into API-compatible data."
            },
            {
                question: "Validate and save incoming serializer data.",
                code: `serializer = StudentSerializer(data=request.data)

if serializer.is_valid():
    serializer.save()
else:
    print(serializer.errors)`,
                output: "Valid data is saved. Invalid data produces validation errors."
            }
        ],
        questions: [
            { question: "Which class automatically generates serializer fields from a model?", options: ["ModelSerializer", "ModelView", "ModelForm", "APIView"], answer: "ModelSerializer", explanation: "ModelSerializer generates fields based on a Django model." },
            { question: "Which method validates serializer data?", options: ["save()", "is_valid()", "serialize()", "validate_data()"], answer: "is_valid()", explanation: "is_valid() validates incoming serializer data." },
            { question: "Where can validated serializer data be accessed?", options: ["request.data", "validated_data", "serializer.output", "model.data"], answer: "validated_data", explanation: "validated_data contains the validated Python data." }
        ]
    },
    {
        title: "ViewSets and Routers",
        description: "Build reusable API endpoints using ViewSets and automatic URL routing.",
        explanation: [
            { heading: "1. What is a ViewSet?", content: "A ViewSet groups related API operations into one class. Instead of writing separate methods for every endpoint, a ViewSet provides actions such as list, retrieve, create, update and destroy." },
            { heading: "2. ModelViewSet", content: "ModelViewSet provides a complete set of standard CRUD operations for a model when configured with a queryset and serializer_class." },
            { heading: "3. ReadOnlyModelViewSet", content: "ReadOnlyModelViewSet provides only list and retrieve operations. It is useful when users should view records without modifying them." },
            { heading: "4. Routers", content: "DRF routers automatically generate URL patterns for registered ViewSets. DefaultRouter also provides an API root endpoint." },
            { heading: "5. Registering Routes", content: "Register a ViewSet with a router using a URL prefix and basename when needed. Include the router's generated URLs in the project URL configuration." }
        ],
        syntax: `from rest_framework.viewsets import ModelViewSet
from .models import Student
from .serializers import StudentSerializer

class StudentViewSet(ModelViewSet):
    queryset = Student.objects.all()
    serializer_class = StudentSerializer`,
        example: `# views.py
from rest_framework.viewsets import ModelViewSet
from .models import Student
from .serializers import StudentSerializer

class StudentViewSet(ModelViewSet):
    queryset = Student.objects.all()
    serializer_class = StudentSerializer

# urls.py
from rest_framework.routers import DefaultRouter
from .views import StudentViewSet

router = DefaultRouter()
router.register(
    "students",
    StudentViewSet,
    basename="student"
)

urlpatterns = router.urls`,
        output: `Automatically generated endpoints:

GET     /students/
POST    /students/
GET     /students/1/
PUT     /students/1/
PATCH   /students/1/
DELETE  /students/1/`,
        realWorld: "A library management API can use a BookViewSet to manage book listing, creation, editing, retrieval and deletion through standard endpoints.",
        keyPoints: [
            "ViewSets group related API operations.",
            "ModelViewSet provides standard CRUD actions.",
            "ReadOnlyModelViewSet supports read operations.",
            "list() returns multiple records.",
            "retrieve() returns one record.",
            "create() creates a record.",
            "update() updates a record.",
            "destroy() deletes a record.",
            "Routers automatically generate URL patterns."
        ],
        practice: [
            {
                question: "Create a ModelViewSet for a Book model.",
                code: `from rest_framework.viewsets import ModelViewSet
from .models import Book
from .serializers import BookSerializer

class BookViewSet(ModelViewSet):
    queryset = Book.objects.all()
    serializer_class = BookSerializer`,
                output: "A BookViewSet with standard CRUD operations."
            },
            {
                question: "Register a BookViewSet using DefaultRouter.",
                code: `from rest_framework.routers import DefaultRouter
from .views import BookViewSet

router = DefaultRouter()
router.register("books", BookViewSet, basename="book")

urlpatterns = router.urls`,
                output: "Router-generated URLs for the Book API."
            }
        ],
        questions: [
            { question: "Which ViewSet provides standard CRUD operations?", options: ["ModelViewSet", "APIView", "TemplateView", "FormView"], answer: "ModelViewSet", explanation: "ModelViewSet provides standard model-based CRUD actions." },
            { question: "Which router automatically creates URL patterns?", options: ["SimpleRouter", "DefaultRouter", "PathRouter", "ModelRouter"], answer: "DefaultRouter", explanation: "DefaultRouter generates routes for registered ViewSets and includes an API root." },
            { question: "Which ViewSet provides read-only operations?", options: ["ModelViewSet", "ReadOnlyModelViewSet", "CreateViewSet", "UpdateViewSet"], answer: "ReadOnlyModelViewSet", explanation: "ReadOnlyModelViewSet supports list and retrieve actions." }
        ]
    },
    {
        title: "API Authentication and Permissions",
        description: "Secure Django REST APIs using authentication classes, permissions and user access control.",
        explanation: [
            { heading: "1. API Authentication", content: "Authentication identifies the user making an API request. DRF supports several authentication approaches, including session, basic and token authentication." },
            { heading: "2. Token Authentication", content: "Token authentication uses a token sent with an HTTP request to identify an authenticated user. The token is commonly sent in the Authorization header." },
            { heading: "3. JWT Authentication", content: "JSON Web Token authentication uses signed tokens. A typical access and refresh token workflow uses a short-lived access token for API requests and a refresh token to obtain another access token." },
            { heading: "4. Permissions", content: "Permissions decide whether an authenticated or anonymous user can access an API view or perform a particular action." },
            { heading: "5. Built-in Permissions", content: "AllowAny permits all requests. IsAuthenticated requires login. IsAdminUser restricts access to staff users. IsAuthenticatedOrReadOnly allows public read operations and authenticated write operations." },
            { heading: "6. Custom Permissions", content: "Custom permission classes let developers define application-specific access rules using has_permission() or has_object_permission()." }
        ],
        syntax: `from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView
from rest_framework.response import Response

class ProfileAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response({
            "username": request.user.username
        })`,
        example: `from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

class StudentProfileAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response({
            "username": request.user.username,
            "email": request.user.email
        })

# Example Authorization header:
# Authorization: Bearer <access_token>`,
        output: `Authenticated request:
200 OK
{
    "username": "basha",
    "email": "basha@example.com"
}

Unauthenticated request:
401 Unauthorized or 403 Forbidden,
depending on the authentication configuration.`,
        realWorld: "A library application protects borrowing history and personal information so that students can access their own accounts while administrators manage library records.",
        keyPoints: [
            "Authentication identifies the requesting user.",
            "Permissions control access to API operations.",
            "DRF supports session and token authentication.",
            "JWT uses signed tokens.",
            "Access tokens are used for API requests.",
            "Refresh tokens can obtain new access tokens.",
            "IsAuthenticated requires an authenticated user.",
            "AllowAny allows anonymous requests.",
            "Custom permissions implement application-specific rules."
        ],
        practice: [
            {
                question: "Protect an APIView using IsAuthenticated.",
                code: `from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

class DashboardAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response({"message": "Welcome"})`,
                output: "Only authenticated users can access the endpoint."
            },
            {
                question: "Create an APIView that allows all users.",
                code: `from rest_framework.views import APIView
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

class PublicAPIView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        return Response({"message": "Public API"})`,
                output: "Authenticated and anonymous users can access the endpoint."
            }
        ],
        questions: [
            { question: "Which permission requires users to be authenticated?", options: ["AllowAny", "IsAuthenticated", "IsAdminUser", "ReadOnly"], answer: "IsAuthenticated", explanation: "IsAuthenticated requires an authenticated user." },
            { question: "What is the purpose of an access token in JWT authentication?", options: ["To store CSS", "To authorize API requests", "To create database tables", "To generate templates"], answer: "To authorize API requests", explanation: "An access token is sent with API requests to authenticate and authorize the user." },
            { question: "Which permission allows anonymous users to access an endpoint?", options: ["IsAuthenticated", "IsAdminUser", "AllowAny", "IsOwner"], answer: "AllowAny", explanation: "AllowAny permits authenticated and unauthenticated requests." }
        ]
    },
    {
        title: "Custom Middleware and Request Lifecycle",
        description: "Understand Django's request-response lifecycle and implement custom middleware.",
        explanation: [
            { heading: "1. What is Middleware?", content: "Middleware is a component that processes requests and responses globally. It can perform operations before a view executes and after a response is created." },
            { heading: "2. Request-Response Lifecycle", content: "A request passes through middleware before reaching a view. The view processes the request and returns a response, which then passes back through middleware." },
            { heading: "3. Middleware Methods", content: "Middleware can implement __init__() to initialize itself and __call__() to process each request. Other hooks can process exceptions and responses." },
            { heading: "4. Custom Middleware", content: "Custom middleware can log requests, measure processing time, add response headers or perform application-wide checks." },
            { heading: "5. Middleware Ordering", content: "Middleware order matters because request processing follows the configured order and response processing generally follows the reverse order." }
        ],
        syntax: `class CustomMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        response = self.get_response(request)
        return response`,
        example: `# middleware.py
class RequestLoggingMiddleware:

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        print("Request path:", request.path)

        response = self.get_response(request)

        print("Response status:", response.status_code)

        return response

# settings.py
MIDDLEWARE = [
    # Existing middleware...
    "myapp.middleware.RequestLoggingMiddleware",
]`,
        output: `Incoming request:
Request path: /students/

View processes request.

Outgoing response:
Response status: 200`,
        realWorld: "An enterprise application can use middleware to log API requests, measure response times and add security-related response headers.",
        keyPoints: [
            "Middleware processes requests and responses globally.",
            "Middleware executes before and after views.",
            "__init__() initializes middleware.",
            "__call__() processes each request.",
            "Middleware can modify request and response objects.",
            "Middleware ordering is important.",
            "Custom middleware must be registered in settings.py."
        ],
        practice: [
            {
                question: "Create middleware that logs the request path.",
                code: `class LoggingMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        print(request.path)
        response = self.get_response(request)
        return response`,
                output: "The requested URL path is printed in the server terminal."
            },
            {
                question: "Create middleware that adds a custom response header.",
                code: `class HeaderMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        response = self.get_response(request)
        response["X-App-Name"] = "InterviewMate"
        return response`,
                output: "Response contains the X-App-Name header."
            }
        ],
        questions: [
            { question: "What is the main purpose of Django middleware?", options: ["Create database tables", "Process requests and responses globally", "Create HTML templates", "Install applications"], answer: "Process requests and responses globally", explanation: "Middleware can process requests before views and responses after views." },
            { question: "Which method processes each request in standard middleware?", options: ["__init__()", "__call__()", "get()", "save()"], answer: "__call__()", explanation: "__call__() receives the request and invokes the next component." },
            { question: "Where is custom middleware registered?", options: ["models.py", "settings.py", "admin.py", "manage.py"], answer: "settings.py", explanation: "Custom middleware is registered in the MIDDLEWARE setting." }
        ]
    },
    {
        title: "Advanced Django ORM Optimization",
        description: "Improve database performance using select_related, prefetch_related, annotations and aggregations.",
        explanation: [
            { heading: "1. Query Optimization", content: "Query optimization reduces unnecessary database queries and improves application performance. It is especially important when displaying large collections of related records." },
            { heading: "2. select_related()", content: "select_related() retrieves related objects using SQL joins. It is useful for ForeignKey and OneToOneField relationships." },
            { heading: "3. prefetch_related()", content: "prefetch_related() retrieves related objects using separate queries and joins the results in Python. It is useful for ManyToManyField and reverse relationships." },
            { heading: "4. annotate()", content: "annotate() adds calculated values to each object in a QuerySet. It can be used to count related records or calculate other database expressions." },
            { heading: "5. aggregate()", content: "aggregate() calculates summary values across an entire QuerySet, such as totals, averages, minimums and maximums." },
            { heading: "6. only() and defer()", content: "only() retrieves selected fields initially, while defer() postpones loading specified fields until they are accessed." }
        ],
        syntax: `Student.objects.select_related("department")

Student.objects.prefetch_related("courses")

from django.db.models import Count, Avg

Student.objects.annotate(
    course_count=Count("courses")
)

Student.objects.aggregate(
    average_age=Avg("age")
)`,
        example: `from django.db.models import Count, Avg
from .models import Student

# Reduce queries for ForeignKey relationships
students = Student.objects.select_related("department")

# Optimize ManyToMany relationships
students = Student.objects.prefetch_related("courses")

# Count related courses per student
students = Student.objects.annotate(
    course_count=Count("courses")
)

# Calculate average age
result = Student.objects.aggregate(
    average_age=Avg("age")
)

print(result)`,
        output: `Optimized QuerySet:
Student records with department information.

Annotation:
Each student contains course_count.

Aggregation:
{
    "average_age": 21.5
}`,
        realWorld: "A college dashboard can display hundreds of students and their departments or courses. Query optimization reduces unnecessary database queries and improves response time.",
        keyPoints: [
            "Query optimization improves database performance.",
            "select_related() uses SQL joins.",
            "select_related() is useful for ForeignKey and OneToOneField.",
            "prefetch_related() uses separate queries.",
            "prefetch_related() is useful for ManyToMany relationships.",
            "annotate() adds calculated values to each object.",
            "aggregate() calculates summary values.",
            "only() selects fields to load initially.",
            "defer() postpones loading selected fields."
        ],
        practice: [
            {
                question: "Retrieve students together with their department using select_related().",
                code: `students = Student.objects.select_related("department")

for student in students:
    print(student.name, student.department.name)`,
                output: "Student records are retrieved with related department information using a SQL join."
            },
            {
                question: "Count the courses associated with each student.",
                code: `from django.db.models import Count

students = Student.objects.annotate(
    total_courses=Count("courses")
)

for student in students:
    print(student.name, student.total_courses)`,
                output: "Displays each student's name and associated course count."
            }
        ],
        questions: [
            { question: "Which method is commonly used to optimize ForeignKey queries?", options: ["prefetch_related()", "select_related()", "aggregate()", "defer()"], answer: "select_related()", explanation: "select_related() uses SQL joins for single-valued relationships." },
            { question: "Which method is useful for ManyToMany relationships?", options: ["select_related()", "prefetch_related()", "save()", "get()"], answer: "prefetch_related()", explanation: "prefetch_related() retrieves related collections using separate queries." },
            { question: "Which method calculates a summary across an entire QuerySet?", options: ["annotate()", "aggregate()", "filter()", "exclude()"], answer: "aggregate()", explanation: "aggregate() calculates summary values across a QuerySet." }
        ]
    },
    {
        title: "Django Caching and Performance",
        description: "Improve application speed by caching frequently requested information.",
        explanation: [
            { heading: "1. What is Caching?", content: "Caching stores frequently used data temporarily so that it can be retrieved faster instead of repeatedly performing expensive operations." },
            { heading: "2. Django Cache Framework", content: "Django provides a cache framework that supports different backends, including local-memory, file-based and database caches, as well as external systems such as Redis through suitable integrations." },
            { heading: "3. Cache API", content: "The cache API provides methods such as set(), get(), delete() and clear() to manage cached values." },
            { heading: "4. View Caching", content: "Django supports caching entire views so repeated requests can receive a stored response rather than executing the view again." },
            { heading: "5. Low-Level Caching", content: "Low-level caching allows developers to store selected values and reuse them when needed." },
            { heading: "6. Performance Practices", content: "Database query optimization, pagination, caching, efficient static file delivery and production configuration can improve application performance." }
        ],
        syntax: `from django.core.cache import cache

cache.set("student_count", 100, timeout=300)

count = cache.get("student_count")

cache.delete("student_count")`,
        example: `from django.core.cache import cache
from django.http import JsonResponse
from .models import Student

def student_count(request):

    count = cache.get("student_count")

    if count is None:
        count = Student.objects.count()

        cache.set(
            "student_count",
            count,
            timeout=300
        )

    return JsonResponse({
        "total_students": count
    })`,
        output: `First request:
Database query executed.
Student count cached.

Next request:
Cached student count retrieved.
Database query avoided.

Cache expiration:
After 300 seconds.`,
        realWorld: "An online library can cache popular book categories and dashboard statistics to reduce repeated database queries and improve response times.",
        keyPoints: [
            "Caching stores frequently used data temporarily.",
            "Caching can reduce database queries.",
            "Django provides a cache framework.",
            "cache.set() stores a value.",
            "cache.get() retrieves a value.",
            "cache.delete() removes a value.",
            "View caching stores view responses.",
            "Redis can be used as an external cache backend."
        ],
        practice: [
            {
                question: "Store a value in Django's cache for five minutes.",
                code: `from django.core.cache import cache

cache.set("total_books", 250, timeout=300)`,
                output: "The total_books value is cached for 300 seconds."
            },
            {
                question: "Retrieve a cached value with a fallback.",
                code: `from django.core.cache import cache

count = cache.get("total_books")

if count is None:
    count = 0

print(count)`,
                output: "Displays the cached value or 0 when the key does not exist."
            }
        ],
        questions: [
            { question: "Which method stores a value in Django's cache?", options: ["cache.get()", "cache.set()", "cache.delete()", "cache.read()"], answer: "cache.set()", explanation: "cache.set() stores a value using a cache key and timeout." },
            { question: "Which method retrieves a cached value?", options: ["cache.save()", "cache.get()", "cache.create()", "cache.fetch_all()"], answer: "cache.get()", explanation: "cache.get() retrieves the value associated with a cache key." },
            { question: "What is a major benefit of caching?", options: ["More database queries", "Reduced repeated processing", "Automatic model creation", "Changing URL patterns"], answer: "Reduced repeated processing", explanation: "Caching reuses stored results and can reduce repeated expensive operations." }
        ]
    },
    {
        title: "Django Security and Production Deployment",
        description: "Protect Django applications and prepare them for production environments.",
        explanation: [
            { heading: "1. Production Environment", content: "A production environment is where an application is deployed for real users. Production configuration must prioritize security, reliability and performance." },
            { heading: "2. DEBUG Setting", content: "DEBUG should be set to False in production. When DEBUG is enabled, detailed error information may be exposed." },
            { heading: "3. SECRET_KEY", content: "SECRET_KEY is used by Django for cryptographic signing. Keep it private and load it from environment variables instead of exposing it in source code." },
            { heading: "4. ALLOWED_HOSTS", content: "ALLOWED_HOSTS defines which hostnames can serve a Django application. Configure it with the actual production domains." },
            { heading: "5. HTTPS and Security", content: "HTTPS encrypts communication between browsers and servers. Production applications should use secure cookies, appropriate security headers and CSRF protection." },
            { heading: "6. Static and Media Files", content: "Static files should be collected and served through an appropriate production setup. User-uploaded media should be stored and served using a suitable storage solution." },
            { heading: "7. Deployment", content: "A Django application can be deployed using a production WSGI or ASGI server, a database, environment variables and a suitable hosting platform." }
        ],
        syntax: `# settings.py

DEBUG = False

ALLOWED_HOSTS = [
    "example.com",
    "www.example.com"
]

# Load SECRET_KEY from environment
import os

SECRET_KEY = os.environ.get("SECRET_KEY")

# Collect static files
# python manage.py collectstatic`,
        example: `# Production settings example

import os

DEBUG = False

SECRET_KEY = os.environ.get("SECRET_KEY")

ALLOWED_HOSTS = [
    "example.com"
]

CSRF_COOKIE_SECURE = True
SESSION_COOKIE_SECURE = True
SECURE_SSL_REDIRECT = True

# Run deployment checks:
# python manage.py check --deploy

# Collect static files:
# python manage.py collectstatic`,
        output: `Production configuration:

DEBUG: False
ALLOWED_HOSTS: Configured
SECRET_KEY: Loaded from environment
HTTPS: Enabled
Static files: Collected

Deployment checks:
python manage.py check --deploy`,
        realWorld: "A deployed InterviewMate application must protect its secret keys, use HTTPS, configure allowed hosts and serve static files correctly so candidates can use it safely.",
        keyPoints: [
            "DEBUG should be False in production.",
            "SECRET_KEY must remain private.",
            "Environment variables store deployment configuration.",
            "ALLOWED_HOSTS specifies trusted hostnames.",
            "HTTPS protects data during transmission.",
            "Secure cookies improve session security.",
            "CSRF protection helps prevent forged requests.",
            "collectstatic gathers static files.",
            "check --deploy identifies deployment issues."
        ],
        practice: [
            {
                question: "Configure Django for production with DEBUG disabled.",
                code: `DEBUG = False

ALLOWED_HOSTS = [
    "example.com"
]`,
                output: "Debug mode is disabled and the configured hostname is allowed."
            },
            {
                question: "Read SECRET_KEY from an environment variable.",
                code: `import os

SECRET_KEY = os.environ.get("SECRET_KEY")

if not SECRET_KEY:
    raise ValueError("SECRET_KEY is not configured")`,
                output: "The secret key is loaded securely from the environment."
            }
        ],
        questions: [
            { question: "What should DEBUG be set to in production?", options: ["True", "False", "None", "1"], answer: "False", explanation: "DEBUG should be disabled in production to avoid exposing detailed error information." },
            { question: "Where should production SECRET_KEY values be stored?", options: ["Public GitHub repository", "Environment variables", "HTML templates", "CSS files"], answer: "Environment variables", explanation: "Environment variables help keep secrets outside the source code." },
            { question: "Which command checks Django deployment settings?", options: ["python manage.py check --deploy", "python manage.py startapp", "python manage.py shell", "python manage.py createsuperuser"], answer: "python manage.py check --deploy", explanation: "The deployment check identifies common production configuration problems." }
        ]
    },
    {
        title: "Advanced API Testing and Error Handling",
        description: "Test REST APIs and handle validation, authentication and server errors correctly.",
        explanation: [
            { heading: "1. Why API Testing?", content: "API testing checks whether endpoints return the expected status codes, response data and behavior for valid and invalid requests." },
            { heading: "2. DRF APITestCase", content: "DRF provides APITestCase for writing API tests. It includes an API test client that can send HTTP requests to application endpoints." },
            { heading: "3. APIClient", content: "APIClient simulates API requests such as GET, POST, PUT, PATCH and DELETE. It can also authenticate a test user." },
            { heading: "4. Authentication Testing", content: "Tests should verify that protected endpoints reject unauthenticated requests and allow authorized users to access permitted operations." },
            { heading: "5. Error Handling", content: "DRF provides structured error responses for validation failures and other API errors. Appropriate status codes and clear error messages help frontend developers handle failures." },
            { heading: "6. Testing Best Practices", content: "Test successful requests, invalid input, missing records, permission restrictions and edge cases. Keep tests independent and repeatable." }
        ],
        syntax: `from rest_framework.test import APITestCase
from rest_framework import status

class StudentAPITest(APITestCase):

    def test_student_list(self):
        response = self.client.get("/api/students/")

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK
        )`,
        example: `from rest_framework.test import APITestCase
from rest_framework import status
from django.urls import reverse
from .models import Student

class StudentAPITest(APITestCase):

    def test_create_student(self):
        response = self.client.post(
            "/api/students/",
            {"name": "Basha"},
            format="json"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_201_CREATED
        )

    def test_student_list(self):
        response = self.client.get("/api/students/")

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK
        )`,
        output: `Test: test_create_student
Status: Passed

Test: test_student_list
Status: Passed

Ran 2 tests.
OK`,
        realWorld: "An interview preparation platform can test login, registration, quiz submission and learning progress APIs to make sure the frontend receives correct responses.",
        keyPoints: [
            "API testing checks endpoint behavior.",
            "APITestCase supports DRF API testing.",
            "APIClient sends simulated HTTP requests.",
            "Test GET, POST, PUT, PATCH and DELETE.",
            "Test authentication and permissions.",
            "Test invalid input and missing records.",
            "Use appropriate HTTP status codes.",
            "Run automated tests regularly."
        ],
        practice: [
            {
                question: "Write a test that checks whether a student API returns HTTP 200.",
                code: `from rest_framework.test import APITestCase
from rest_framework import status

class StudentTest(APITestCase):

    def test_student_list(self):
        response = self.client.get("/api/students/")

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK
        )`,
                output: "The test passes when the endpoint returns HTTP 200."
            },
            {
                question: "Test that an API creates a student successfully.",
                code: `response = self.client.post(
    "/api/students/",
    {"name": "Basha"},
    format="json"
)

self.assertEqual(response.status_code, 201)`,
                output: "The test passes when the API returns HTTP 201."
            }
        ],
        questions: [
            { question: "Which class is used for testing DRF APIs?", options: ["APITestCase", "APIViewTest", "ModelTest", "DjangoFormTest"], answer: "APITestCase", explanation: "APITestCase provides testing support for REST API endpoints." },
            { question: "Which test client can simulate API requests?", options: ["APIClient", "ModelClient", "ViewClient", "URLClient"], answer: "APIClient", explanation: "APIClient simulates HTTP requests to API endpoints." },
            { question: "Which status code usually indicates invalid request data?", options: ["200", "201", "400", "500"], answer: "400", explanation: "HTTP 400 Bad Request commonly indicates invalid client-submitted data." }
        ]
    }
];

function DjangoAdvanced() {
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
                        subject: "Django",
                        level: "Advanced"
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
                            /^django-advanced-(\d+)$/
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
                    "Error loading Advanced progress:",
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
                    subject: "Django",
                    level: "Advanced",
                    topic_key: `django-advanced-${topicIndex + 1}`,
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
                    subject: "Django",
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

                <button onClick={() => navigate("/learning/django")}>
                    Back to Django Course
                </button>
            </nav>

            <div className="beginner-header">
                <div>
                    <span className="beginner-tag">
                        DJANGO LEARNING PATH
                    </span>

                    <h1>Django Advanced Course 🌐</h1>

                    <p>
                        Master advanced Django concepts, REST APIs,
                        authentication, optimization, security and deployment.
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

                        <p>Take the Django Advanced assessment.</p>

                        <button
                            onClick={() =>
                                navigate("/learning/django/advanced/quiz")
                            }
                        >
                            Start Advanced Quiz
                        </button>

                        <button
                            onClick={() =>
                                navigate("/learning/django/advanced/editor")
                            }
                        >
                            Open Django Code Editor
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

export default DjangoAdvanced;
