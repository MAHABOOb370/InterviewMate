
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const topics = [
    {
        title: "Django Function-Based Views and Class-Based Views",
        description: "Understand different ways to create views and handle HTTP requests in Django.",
        explanation: [
            { heading: "1. What is a View?", content: "A view is a Python function or class that receives an HTTP request and returns an HTTP response. Views contain the application logic that connects URLs, models and templates." },
            { heading: "2. Function-Based Views (FBV)", content: "A Function-Based View is a Python function that accepts a request and returns a response. It is simple and useful when you want direct control over request handling." },
            { heading: "3. Class-Based Views (CBV)", content: "A Class-Based View uses a Python class to handle HTTP requests. Django provides reusable generic views such as ListView, DetailView, CreateView and UpdateView." },
            { heading: "4. HTTP Request Methods", content: "GET retrieves information, POST submits information, PUT updates information and DELETE removes information. Django views can handle different request methods." },
            { heading: "5. Choosing FBV or CBV", content: "Use FBVs for simple custom logic. Use CBVs when you want reusable behavior and built-in functionality for common operations." }
        ],
        syntax: `# Function-Based View
from django.http import HttpResponse

def home(request):
    return HttpResponse("Welcome to Django")

# Class-Based View
from django.views import View

class HomeView(View):
    def get(self, request):
        return HttpResponse("Welcome to Django")`,
        example: `from django.http import HttpResponse
from django.views import View

def about(request):
    return HttpResponse("About Page")

class ContactView(View):
    def get(self, request):
        return HttpResponse("Contact Page")

    def post(self, request):
        return HttpResponse("Contact form submitted")`,
        output: `Opening /about/
About Page

Opening /contact/
Contact Page

Submitting a POST request to /contact/
Contact form submitted`,
        realWorld: "E-commerce websites use views to display product details, process customer requests and handle contact forms.",
        keyPoints: [
            "Views handle HTTP requests and return responses.",
            "FBVs are defined using Python functions.",
            "CBVs are defined using Python classes.",
            "GET retrieves information.",
            "POST submits information.",
            "Django provides reusable generic class-based views.",
            "Choose the view type based on application requirements."
        ],
        practice: [
            {
                question: "Create a function-based view that returns Welcome to Django.",
                code: `from django.http import HttpResponse

def home(request):
    return HttpResponse("Welcome to Django")`,
                output: "Welcome to Django"
            },
            {
                question: "Create a class-based view that returns Hello from CBV.",
                code: `from django.http import HttpResponse
from django.views import View

class HomeView(View):
    def get(self, request):
        return HttpResponse("Hello from CBV")`,
                output: "Hello from CBV"
            }
        ],
        questions: [
            { question: "What does a Django view return?", options: ["Only a model", "An HTTP response", "A database table", "A CSS file"], answer: "An HTTP response", explanation: "A Django view receives a request and returns an HTTP response." },
            { question: "Which class is used to create a basic class-based view?", options: ["Model", "View", "Template", "Admin"], answer: "View", explanation: "Django provides the View class for creating class-based views." },
            { question: "Which HTTP method is commonly used to submit form data?", options: ["GET", "POST", "TRACE", "HEAD"], answer: "POST", explanation: "POST is commonly used to submit data to the server." }
        ]
    },
    {
        title: "URL Routing and Namespaces",
        description: "Organize application URLs using named routes, parameters and namespaces.",
        explanation: [
            { heading: "1. URL Routing", content: "URL routing connects a browser URL to a specific Django view. URL patterns are generally defined inside urls.py." },
            { heading: "2. path() Function", content: "The path() function maps a URL pattern to a view. It can also accept a name that identifies the route." },
            { heading: "3. URL Parameters", content: "URL parameters pass dynamic values to views. For example, an integer ID can be captured using <int:id>." },
            { heading: "4. Named URLs", content: "Named URLs allow you to refer to routes using their names instead of hardcoding URL strings. The reverse() function and {% url %} template tag can generate URLs." },
            { heading: "5. URL Namespaces", content: "Namespaces distinguish URL names belonging to different applications. They help avoid naming conflicts in larger Django projects." }
        ],
        syntax: `from django.urls import path
from . import views

app_name = "students"

urlpatterns = [
    path("", views.student_list, name="list"),
    path("<int:id>/", views.student_detail, name="detail"),
]`,
        example: `# students/urls.py
from django.urls import path
from . import views

app_name = "students"

urlpatterns = [
    path("", views.student_list, name="list"),
    path("<int:id>/", views.student_detail, name="detail"),
]

# Project urls.py
path("students/", include("students.urls"))

# Template
{% url 'students:list' %}`,
        output: `URL: /students/
Calls: student_list view

URL: /students/5/
Calls: student_detail view with id=5

Named URL:
students:list`,
        realWorld: "Student management applications use URL parameters to open individual student profiles and named URLs to navigate between pages.",
        keyPoints: [
            "urls.py contains URL patterns.",
            "path() maps URLs to views.",
            "Dynamic parameters pass values to views.",
            "Named URLs avoid hardcoded links.",
            "reverse() generates URLs in Python.",
            "{% url %} generates URLs in templates.",
            "Namespaces organize routes by application."
        ],
        practice: [
            {
                question: "Create a URL pattern that passes an integer student ID to a view.",
                code: `from django.urls import path
from . import views

urlpatterns = [
    path("student/<int:id>/", views.student_detail, name="student_detail"),
]`,
                output: "Example URL: /student/10/ → student_detail(request, id=10)"
            },
            {
                question: "Create a named URL for a home view.",
                code: `from django.urls import path
from . import views

urlpatterns = [
    path("", views.home, name="home"),
]`,
                output: "Named URL: home"
            }
        ],
        questions: [
            { question: "Which function is commonly used to define Django URL patterns?", options: ["render()", "path()", "models()", "admin()"], answer: "path()", explanation: "The path() function maps URL patterns to views." },
            { question: "Which converter captures an integer URL parameter?", options: ["<str:id>", "<int:id>", "<text:id>", "<number:id>"], answer: "<int:id>", explanation: "The int converter captures an integer value from a URL." },
            { question: "What is the purpose of a URL namespace?", options: ["Create database tables", "Avoid URL name conflicts", "Create HTML files", "Install Django"], answer: "Avoid URL name conflicts", explanation: "Namespaces distinguish URL names belonging to different applications." }
        ]
    },
    {
        title: "Template Inheritance and Static Files",
        description: "Create reusable HTML layouts and manage CSS, JavaScript and image files.",
        explanation: [
            { heading: "1. Django Templates", content: "Templates are HTML files that display dynamic information sent by views. Django Template Language supports variables, tags and filters." },
            { heading: "2. Template Inheritance", content: "Template inheritance allows multiple pages to reuse a common HTML layout. A base template defines shared sections, while child templates override specific blocks." },
            { heading: "3. extends and block Tags", content: "The {% extends %} tag inherits another template. The {% block %} tag defines a section that child templates can customize." },
            { heading: "4. Static Files", content: "Static files include CSS, JavaScript, images and other files that are served separately from dynamic page content." },
            { heading: "5. static Tag", content: "Load the static template library using {% load static %}. Use {% static 'path' %} to generate a URL for a static file." }
        ],
        syntax: `{% extends "base.html" %}

{% block content %}
    <h1>Welcome</h1>
{% endblock %}

{% load static %}
<link rel="stylesheet" href="{% static 'css/style.css' %}">`,
        example: `<!-- templates/base.html -->
<!DOCTYPE html>
<html>
<head>
    <title>{% block title %}My Website{% endblock %}</title>
    {% load static %}
    <link rel="stylesheet" href="{% static 'css/style.css' %}">
</head>
<body>
    {% block content %}{% endblock %}
</body>
</html>

<!-- templates/home.html -->
{% extends "base.html" %}

{% block title %}Home Page{% endblock %}

{% block content %}
    <h1>Welcome to Django</h1>
{% endblock %}`,
        output: `Browser displays:

Welcome to Django

Page title: Home Page

CSS file loaded from:
static/css/style.css`,
        realWorld: "A college portal can use one base template for its navigation bar and footer while individual pages display student records, courses and announcements.",
        keyPoints: [
            "Templates display dynamic HTML content.",
            "Django Template Language supports variables and tags.",
            "extends inherits a parent template.",
            "block defines customizable sections.",
            "load static loads the static template library.",
            "static generates static file URLs.",
            "Static files include CSS, JavaScript and images."
        ],
        practice: [
            {
                question: "Create a child template that extends base.html and displays a heading.",
                code: `{% extends "base.html" %}

{% block content %}
    <h1>Student Dashboard</h1>
{% endblock %}`,
                output: "Student Dashboard"
            },
            {
                question: "Link a CSS file stored inside the static/css folder.",
                code: `{% load static %}

<link rel="stylesheet" href="{% static 'css/style.css' %}">`,
                output: "The browser loads static/css/style.css."
            }
        ],
        questions: [
            { question: "Which tag is used for template inheritance?", options: ["{% include %}", "{% extends %}", "{% load %}", "{% static %}"], answer: "{% extends %}", explanation: "The extends tag inherits a parent template." },
            { question: "Which tag defines a customizable section?", options: ["block", "path", "include", "for"], answer: "block", explanation: "The block tag defines sections that child templates can override." },
            { question: "Which template tag generates a static file URL?", options: ["{% url %}", "{% static %}", "{% extends %}", "{% csrf_token %}"], answer: "{% static %}", explanation: "The static tag generates URLs for static files." }
        ]
    },
    {
        title: "Django Model Relationships",
        description: "Understand ForeignKey, OneToOneField and ManyToManyField relationships.",
        explanation: [
            { heading: "1. Database Relationships", content: "Database relationships connect records across different tables. Django models define these relationships using special model fields." },
            { heading: "2. One-to-Many Relationship", content: "ForeignKey creates a many-to-one relationship. For example, one department can have many employees, but each employee belongs to one department." },
            { heading: "3. One-to-One Relationship", content: "OneToOneField creates a relationship where one record is associated with exactly one record in another model. A user can have one profile." },
            { heading: "4. Many-to-Many Relationship", content: "ManyToManyField allows multiple records on both sides to be associated. For example, a student can enroll in multiple courses and a course can have multiple students." },
            { heading: "5. on_delete", content: "The on_delete option defines what happens to related records when a referenced object is deleted. Common options include CASCADE, PROTECT and SET_NULL." }
        ],
        syntax: `class Department(models.Model):
    name = models.CharField(max_length=100)

class Employee(models.Model):
    department = models.ForeignKey(
        Department,
        on_delete=models.CASCADE
    )`,
        example: `from django.db import models

class Department(models.Model):
    name = models.CharField(max_length=100)

    def __str__(self):
        return self.name

class Employee(models.Model):
    name = models.CharField(max_length=100)
    department = models.ForeignKey(
        Department,
        on_delete=models.CASCADE
    )

class Course(models.Model):
    name = models.CharField(max_length=100)

class Student(models.Model):
    name = models.CharField(max_length=100)
    courses = models.ManyToManyField(Course)`,
        output: `Department
    └── Employees
        ├── Employee 1
        └── Employee 2

Student
    └── Courses
        ├── Python
        └── Django`,
        realWorld: "A college management application uses ForeignKey to connect employees with departments and ManyToManyField to connect students with courses.",
        keyPoints: [
            "ForeignKey creates a many-to-one relationship.",
            "OneToOneField creates a one-to-one relationship.",
            "ManyToManyField creates a many-to-many relationship.",
            "Related models connect database records.",
            "CASCADE deletes dependent records.",
            "PROTECT prevents deletion when protected records exist.",
            "SET_NULL sets the relationship to NULL when allowed."
        ],
        practice: [
            {
                question: "Create a Department model and connect an Employee using ForeignKey.",
                code: `from django.db import models

class Department(models.Model):
    name = models.CharField(max_length=100)

class Employee(models.Model):
    name = models.CharField(max_length=100)
    department = models.ForeignKey(
        Department,
        on_delete=models.CASCADE
    )`,
                output: "Each employee is connected to one department."
            },
            {
                question: "Connect students and courses using ManyToManyField.",
                code: `class Course(models.Model):
    name = models.CharField(max_length=100)

class Student(models.Model):
    name = models.CharField(max_length=100)
    courses = models.ManyToManyField(Course)`,
                output: "A student can have multiple courses, and a course can have multiple students."
            }
        ],
        questions: [
            { question: "Which field creates a many-to-one relationship?", options: ["OneToOneField", "ForeignKey", "ManyToManyField", "CharField"], answer: "ForeignKey", explanation: "ForeignKey connects multiple records to one referenced record." },
            { question: "Which field creates a many-to-many relationship?", options: ["ForeignKey", "IntegerField", "ManyToManyField", "BooleanField"], answer: "ManyToManyField", explanation: "ManyToManyField connects multiple records on both sides." },
            { question: "What does CASCADE do?", options: ["Prevents deletion", "Deletes dependent records", "Creates a new table manually", "Changes a field type"], answer: "Deletes dependent records", explanation: "CASCADE deletes related objects when the referenced object is deleted." }
        ]
    },
    {
        title: "Django ORM and QuerySets",
        description: "Retrieve, filter, update and delete database records using Django ORM.",
        explanation: [
            { heading: "1. What is ORM?", content: "Object-Relational Mapping allows developers to work with database records using Python objects instead of writing SQL for every operation." },
            { heading: "2. Creating Records", content: "Use Model.objects.create() to create and save a new database record. You can also create an object and call save()." },
            { heading: "3. Retrieving Records", content: "all() returns all records. get() retrieves one matching record and raises an exception if the result is missing or multiple records are found." },
            { heading: "4. Filtering Records", content: "filter() returns records matching specified conditions. exclude() returns records that do not match those conditions." },
            { heading: "5. Updating and Deleting", content: "Use save() to save changes to an object. QuerySet update() can update multiple records, while delete() removes records." },
            { heading: "6. QuerySet Methods", content: "order_by() sorts results, count() counts records, exists() checks whether records exist and values() returns selected field values." }
        ],
        syntax: `Student.objects.create(name="Basha")

Student.objects.all()
Student.objects.filter(age=22)
Student.objects.exclude(age=22)
Student.objects.order_by("name")
Student.objects.count()`,
        example: `# Retrieve all students
students = Student.objects.all()

# Filter students
students = Student.objects.filter(course="Python")

# Exclude students
students = Student.objects.exclude(age=18)

# Sort students
students = Student.objects.order_by("name")

# Count students
total = Student.objects.count()

# Create a student
Student.objects.create(
    name="Basha",
    age=22
)`,
        output: `All students: QuerySet of student records
Filtered students: Matching Python students
Excluded students: Students other than age 18
Ordered students: Sorted by name
Total students: Number of student records
Created student: Basha`,
        realWorld: "Student dashboards use ORM queries to display student lists, search records, count registrations and update student details.",
        keyPoints: [
            "ORM connects Python objects with database records.",
            "objects is the model manager.",
            "all() retrieves all records.",
            "filter() retrieves matching records.",
            "exclude() removes matching records from results.",
            "get() retrieves a single matching record.",
            "order_by() sorts records.",
            "count() returns the number of records."
        ],
        practice: [
            {
                question: "Retrieve all students whose age is 22.",
                code: `students = Student.objects.filter(age=22)

print(students)`,
                output: "A QuerySet containing students with age 22."
            },
            {
                question: "Count all student records.",
                code: `total_students = Student.objects.count()

print(total_students)`,
                output: "The total number of student records."
            }
        ],
        questions: [
            { question: "What does ORM stand for?", options: ["Object-Relational Mapping", "Object Runtime Method", "Online Record Manager", "Object Reference Model"], answer: "Object-Relational Mapping", explanation: "ORM maps database tables and records to programming language objects." },
            { question: "Which method retrieves all records?", options: ["get()", "all()", "create()", "delete()"], answer: "all()", explanation: "all() returns a QuerySet containing all records." },
            { question: "Which method filters records based on conditions?", options: ["filter()", "save()", "count()", "delete()"], answer: "filter()", explanation: "filter() returns records matching the specified conditions." }
        ]
    },
    {
        title: "Django Forms and ModelForms",
        description: "Collect, validate and save user input using Django forms.",
        explanation: [
            { heading: "1. What is a Django Form?", content: "A Django Form handles user input, validates submitted data and provides cleaned values for application logic." },
            { heading: "2. Creating a Form", content: "Create a class that inherits from forms.Form and define fields such as CharField, EmailField and IntegerField." },
            { heading: "3. Form Validation", content: "Call is_valid() to validate submitted data. When validation succeeds, cleaned_data contains the validated values." },
            { heading: "4. ModelForm", content: "ModelForm creates a form using an existing Django model. Its Meta class specifies the model and the fields to include." },
            { heading: "5. Saving Form Data", content: "A ModelForm can save validated information directly to its database model using save()." },
            { heading: "6. CSRF Protection", content: "Django uses CSRF protection to help prevent unauthorized form submissions. Include {% csrf_token %} inside POST forms." }
        ],
        syntax: `from django import forms

class StudentForm(forms.Form):
    name = forms.CharField(max_length=100)
    email = forms.EmailField()

# Validate
if form.is_valid():
    data = form.cleaned_data`,
        example: `from django import forms
from .models import Student

class StudentForm(forms.ModelForm):
    class Meta:
        model = Student
        fields = ["name", "email", "age"]

# In a view:
def add_student(request):
    if request.method == "POST":
        form = StudentForm(request.POST)

        if form.is_valid():
            form.save()
    else:
        form = StudentForm()`,
        output: `Valid submitted form:
Student information accepted.

ModelForm save:
Student record saved to database.

Invalid email:
Email validation error displayed.`,
        realWorld: "Registration pages use Django forms to validate names, email addresses and other information before saving user records.",
        keyPoints: [
            "Django Forms handle user input.",
            "Form classes inherit from forms.Form.",
            "is_valid() checks submitted data.",
            "cleaned_data contains validated values.",
            "ModelForm is connected to a model.",
            "save() saves a valid ModelForm.",
            "csrf_token protects POST forms against CSRF attacks."
        ],
        practice: [
            {
                question: "Create a form with name and email fields.",
                code: `from django import forms

class ContactForm(forms.Form):
    name = forms.CharField(max_length=100)
    email = forms.EmailField()`,
                output: "A form containing name and email fields."
            },
            {
                question: "Validate a submitted form before accessing its data.",
                code: `if form.is_valid():
    name = form.cleaned_data["name"]
    print(name)
else:
    print(form.errors)`,
                output: "Displays the validated name or form validation errors."
            }
        ],
        questions: [
            { question: "Which method validates a Django form?", options: ["save()", "is_valid()", "validate_form()", "check()"], answer: "is_valid()", explanation: "is_valid() validates submitted form data." },
            { question: "Which class creates a form based on a model?", options: ["ModelForm", "ModelView", "TemplateForm", "AdminForm"], answer: "ModelForm", explanation: "ModelForm automatically creates form fields from a model." },
            { question: "Where is validated form data stored?", options: ["request.data", "cleaned_data", "form.output", "model.data"], answer: "cleaned_data", explanation: "cleaned_data contains the validated form values." }
        ]
    },
    {
        title: "Django Authentication and Permissions",
        description: "Manage user registration, login, logout and access control.",
        explanation: [
            { heading: "1. Authentication", content: "Authentication verifies the identity of a user. Django includes a built-in authentication system for managing users and passwords." },
            { heading: "2. User Model", content: "Django provides a built-in User model containing fields such as username, email and password. Passwords are stored using secure hashing." },
            { heading: "3. User Registration", content: "User registration creates a new user account. Django's create_user() method creates users while handling password hashing." },
            { heading: "4. Login and Logout", content: "authenticate() checks user credentials. login() creates an authenticated session, and logout() ends the session." },
            { heading: "5. Login Required", content: "The login_required decorator restricts a function-based view to authenticated users. Unauthenticated users are redirected to the login page." },
            { heading: "6. Permissions", content: "Permissions control which operations users can perform. Django includes model permissions such as add, change, delete and view." }
        ],
        syntax: `from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.decorators import login_required

user = authenticate(
    request,
    username="basha",
    password="password"
)

@login_required
def dashboard(request):
    ...`,
        example: `from django.contrib.auth import authenticate, login
from django.contrib.auth.decorators import login_required
from django.shortcuts import render, redirect

def user_login(request):
    if request.method == "POST":
        username = request.POST["username"]
        password = request.POST["password"]

        user = authenticate(
            request,
            username=username,
            password=password
        )

        if user is not None:
            login(request, user)
            return redirect("dashboard")

    return render(request, "login.html")

@login_required
def dashboard(request):
    return render(request, "dashboard.html")`,
        output: `Valid credentials:
User authenticated.
Login session created.
Dashboard displayed.

Unauthenticated user:
Redirected to login page.`,
        realWorld: "An online library system uses authentication to allow students to access their accounts and permissions to restrict administrative operations.",
        keyPoints: [
            "Authentication verifies user identity.",
            "Django includes a built-in User model.",
            "create_user() creates a user with a hashed password.",
            "authenticate() verifies credentials.",
            "login() creates an authenticated session.",
            "logout() ends the session.",
            "login_required protects views.",
            "Permissions control access to operations."
        ],
        practice: [
            {
                question: "Create a user using Django's create_user() method.",
                code: `from django.contrib.auth.models import User

user = User.objects.create_user(
    username="basha",
    email="basha@example.com",
    password="secure_password"
)`,
                output: "A new user account is created with a hashed password."
            },
            {
                question: "Protect a dashboard view using login_required.",
                code: `from django.contrib.auth.decorators import login_required
from django.shortcuts import render

@login_required
def dashboard(request):
    return render(request, "dashboard.html")`,
                output: "Only authenticated users can access the dashboard."
            }
        ],
        questions: [
            { question: "Which function verifies user credentials?", options: ["login()", "authenticate()", "logout()", "create_user()"], answer: "authenticate()", explanation: "authenticate() checks the provided credentials." },
            { question: "Which decorator restricts a view to authenticated users?", options: ["@admin", "@login_required", "@permission", "@user_only"], answer: "@login_required", explanation: "login_required redirects unauthenticated users to the login page." },
            { question: "Which method ends a user's session?", options: ["authenticate()", "login()", "logout()", "delete_user()"], answer: "logout()", explanation: "logout() logs out the current user and ends the session." }
        ]
    },
    {
        title: "Django Generic Class-Based Views",
        description: "Build reusable CRUD pages using Django's built-in generic views.",
        explanation: [
            { heading: "1. What are Generic Views?", content: "Generic Class-Based Views provide reusable implementations for common web operations such as displaying records, showing details and creating or updating objects." },
            { heading: "2. ListView", content: "ListView displays a collection of database records. You can specify a model or a custom queryset." },
            { heading: "3. DetailView", content: "DetailView displays information about one database object. Django retrieves the object using its primary key or slug." },
            { heading: "4. CreateView", content: "CreateView displays a form and creates a new database object after valid submission." },
            { heading: "5. UpdateView", content: "UpdateView displays an existing object's information in a form and saves the updated values." },
            { heading: "6. DeleteView", content: "DeleteView displays a confirmation page and deletes the selected object after confirmation." }
        ],
        syntax: `from django.views.generic import ListView, DetailView

class StudentListView(ListView):
    model = Student
    template_name = "students/list.html"

class StudentDetailView(DetailView):
    model = Student
    template_name = "students/detail.html"`,
        example: `from django.views.generic import (
    ListView,
    CreateView,
    UpdateView,
    DeleteView
)
from django.urls import reverse_lazy
from .models import Student

class StudentListView(ListView):
    model = Student
    template_name = "students/list.html"

class StudentCreateView(CreateView):
    model = Student
    fields = ["name", "email"]
    template_name = "students/form.html"
    success_url = reverse_lazy("student-list")

class StudentUpdateView(UpdateView):
    model = Student
    fields = ["name", "email"]
    template_name = "students/form.html"
    success_url = reverse_lazy("student-list")

class StudentDeleteView(DeleteView):
    model = Student
    template_name = "students/confirm_delete.html"
    success_url = reverse_lazy("student-list")`,
        output: `Student List:
Displays all student records.

Create Student:
Displays a form and creates a student.

Update Student:
Displays an existing student's details for editing.

Delete Student:
Displays a confirmation page before deletion.`,
        realWorld: "A student management application can use generic views to list, create, update and delete student records with less repeated code.",
        keyPoints: [
            "Generic views reduce repeated code.",
            "ListView displays multiple objects.",
            "DetailView displays one object.",
            "CreateView creates an object.",
            "UpdateView updates an object.",
            "DeleteView deletes an object.",
            "reverse_lazy() resolves a URL lazily."
        ],
        practice: [
            {
                question: "Create a ListView that displays all student records.",
                code: `from django.views.generic import ListView
from .models import Student

class StudentListView(ListView):
    model = Student
    template_name = "students/list.html"`,
                output: "Displays a list of Student objects."
            },
            {
                question: "Create a DeleteView for deleting a student.",
                code: `from django.views.generic import DeleteView
from django.urls import reverse_lazy
from .models import Student

class StudentDeleteView(DeleteView):
    model = Student
    template_name = "students/confirm_delete.html"
    success_url = reverse_lazy("student-list")`,
                output: "Displays a confirmation page and deletes the selected student after confirmation."
            }
        ],
        questions: [
            { question: "Which generic view displays multiple objects?", options: ["DetailView", "ListView", "CreateView", "DeleteView"], answer: "ListView", explanation: "ListView displays a collection of objects." },
            { question: "Which generic view creates a new object?", options: ["UpdateView", "DeleteView", "CreateView", "DetailView"], answer: "CreateView", explanation: "CreateView provides a form to create a new model object." },
            { question: "Which generic view updates an existing object?", options: ["ListView", "UpdateView", "CreateView", "DetailView"], answer: "UpdateView", explanation: "UpdateView provides a form for updating an existing object." }
        ]
    },
    {
        title: "Django Messages, Pagination and File Uploads",
        description: "Improve application usability using notifications, paginated records and file uploads.",
        explanation: [
            { heading: "1. Django Messages Framework", content: "The messages framework displays one-time notifications to users. Common message levels include success, error, warning, info and debug." },
            { heading: "2. Displaying Messages", content: "A view can create a notification using messages.success(), messages.error() or other message methods. Templates can loop through messages to display them." },
            { heading: "3. Pagination", content: "Pagination divides a large collection of records into smaller pages. Django's Paginator class helps retrieve records for a particular page." },
            { heading: "4. Paginator Class", content: "Paginator accepts a collection and the number of items per page. Its get_page() method retrieves a page safely." },
            { heading: "5. File Uploads", content: "Django handles uploaded files through request.FILES. Forms must use enctype='multipart/form-data' to submit files." },
            { heading: "6. FileField and ImageField", content: "FileField stores file references and ImageField handles image uploads. MEDIA_ROOT and MEDIA_URL configure uploaded media storage and URLs." }
        ],
        syntax: `from django.contrib import messages
messages.success(request, "Saved successfully")

from django.core.paginator import Paginator
paginator = Paginator(records, 10)
page = paginator.get_page(1)

# File uploads
file = request.FILES.get("document")`,
        example: `from django.contrib import messages
from django.core.paginator import Paginator
from django.shortcuts import render
from .models import Student

def student_list(request):
    students = Student.objects.all()

    paginator = Paginator(students, 5)
    page_number = request.GET.get("page")
    page_obj = paginator.get_page(page_number)

    messages.success(request, "Student list loaded")

    return render(
        request,
        "students/list.html",
        {"page_obj": page_obj}
    )`,
        output: `Student records:
Page 1 → First 5 students
Page 2 → Next 5 students

Notification:
Student list loaded

Pagination:
Previous | 1 | 2 | 3 | Next`,
        realWorld: "An online library can display success messages after borrowing a book, paginate large book catalogues and allow users to upload profile images.",
        keyPoints: [
            "The messages framework displays notifications.",
            "messages.success() displays success messages.",
            "messages.error() displays error messages.",
            "Paginator divides records into pages.",
            "get_page() retrieves a page.",
            "request.FILES contains uploaded files.",
            "FileField handles file references.",
            "MEDIA_ROOT and MEDIA_URL configure uploaded media."
        ],
        practice: [
            {
                question: "Display a success notification using Django messages.",
                code: `from django.contrib import messages

def save_student(request):
    messages.success(request, "Student saved successfully")`,
                output: "Student saved successfully"
            },
            {
                question: "Display student records five per page.",
                code: `from django.core.paginator import Paginator
from .models import Student

students = Student.objects.all()
paginator = Paginator(students, 5)

page_obj = paginator.get_page(1)
print(page_obj.object_list)`,
                output: "The first page contains up to five student records."
            }
        ],
        questions: [
            { question: "Which class is used for pagination?", options: ["PageView", "Paginator", "PageModel", "PaginationView"], answer: "Paginator", explanation: "Django's Paginator divides a collection into pages." },
            { question: "Which request attribute contains uploaded files?", options: ["request.POST", "request.GET", "request.FILES", "request.DATA"], answer: "request.FILES", explanation: "Uploaded files are available through request.FILES." },
            { question: "Which message method displays a success notification?", options: ["messages.success()", "messages.save()", "messages.done()", "messages.alert()"], answer: "messages.success()", explanation: "messages.success() creates a success-level notification." }
        ]
    }
];

function DjangoIntermediate() {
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

    // Load Intermediate course progress
    useEffect(() => {
        let isMounted = true;

        const fetchProgress = async () => {
            try {
                const token = localStorage.getItem("accessToken");

                if (!token) return;

                const response = await API.get("learning/progress/", {
                    params: {
                        subject: "Django",
                        level: "Intermediate"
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
                            /^django-intermediate-(\d+)$/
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
                    "Error loading Intermediate progress:",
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
                    subject: "Django",
                    level: "Intermediate",
                    topic_key: `django-intermediate-${topicIndex + 1}`,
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
                    subject: "Django",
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

                    <h1>Django Intermediate Course 🌐</h1>

                    <p>
                        Build stronger Django skills with database relationships,
                        authentication, ORM queries and reusable views.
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

                        <p>Take the Django Intermediate assessment.</p>

                        <button
                            onClick={() =>
                                navigate("/learning/django/intermediate/quiz")
                            }
                        >
                            Start Intermediate Quiz
                        </button>

                        <button
                            onClick={() =>
                                navigate("/learning/django/intermediate/editor")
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

export default DjangoIntermediate;
