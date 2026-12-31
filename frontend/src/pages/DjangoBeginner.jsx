
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const topics = [
    {
        title: "Introduction to Django",
        description: "Understand Django, its features, history, applications and how it helps build web applications.",
        explanation: [
            { heading: "1. What is Django?", content: "Django is a high-level Python web framework used to build secure, scalable and maintainable web applications. It provides built-in features for common web development tasks." },
            { heading: "2. History of Django", content: "Django was originally developed at the Lawrence Journal-World newspaper. It was released as an open-source project in 2005." },
            { heading: "3. Features of Django", content: "Django provides URL routing, an ORM, templates, authentication, an admin panel, security features and form handling." },
            { heading: "4. Django Architecture", content: "Django follows the Model-View-Template (MVT) architectural pattern. Models manage data, views handle application logic and templates display information." },
            { heading: "5. Applications of Django", content: "Django is used to build websites, content management systems, e-commerce applications, dashboards, REST APIs and social platforms." },
            { heading: "6. Advantages of Django", content: "Django supports rapid development, reusable applications, security features, database integration and a large ecosystem." },
            { heading: "7. Django and Python", content: "Django is written in Python and uses Python for its models, views, configuration and application logic." },
            { heading: "8. Django vs Flask", content: "Django is a full-featured web framework with many built-in tools. Flask is a lightweight framework that gives developers more freedom to choose components." }
        ],
        syntax: `# Import Django
import django

# Display Django version
print(django.get_version())`,
        example: `# Django is a Python web framework.

import django

print("Welcome to Django!")
print("Django version:", django.get_version())
print("Build secure web applications.")`,
        output: `Welcome to Django!
Django version: Installed version
Build secure web applications.`,
        realWorld: "Django can power a library management system where users register, log in, search for books and manage borrowed books.",
        keyPoints: [
            "Django is a Python web framework.",
            "Django was released as open source in 2005.",
            "It follows the MVT architecture.",
            "It includes an ORM and admin panel.",
            "It provides authentication and security features.",
            "Django supports reusable applications.",
            "It can be used to build REST APIs."
        ],
        practice: [
            { question: "Import Django and display its installed version.", code: `import django

print(django.get_version())`, output: "Displays the installed Django version." },
            { question: "Display three features of Django.", code: `print("Django ORM")
print("Django Admin")
print("URL Routing")`, output: `Django ORM
Django Admin
URL Routing` }
        ],
        questions: [
            { question: "What is Django?", options: ["A database", "A Python web framework", "A programming language", "An operating system"], answer: "A Python web framework", explanation: "Django is a high-level Python web framework." },
            { question: "Which architecture does Django follow?", options: ["MVC only", "MVT", "MVVM", "Microservices only"], answer: "MVT", explanation: "Django follows the Model-View-Template architecture." },
            { question: "Which language is primarily used with Django?", options: ["Java", "C++", "Python", "PHP"], answer: "Python", explanation: "Django is a Python web framework." }
        ]
    },
    {
        title: "Django Installation and Setup",
        description: "Install Python, create a virtual environment, install Django and start your development server.",
        explanation: [
            { heading: "1. Requirements", content: "You need Python and pip installed on your computer. A code editor such as Visual Studio Code is useful for development." },
            { heading: "2. Check Python Installation", content: "Open the terminal and execute python --version. This displays the installed Python version." },
            { heading: "3. Create a Virtual Environment", content: "A virtual environment keeps project dependencies separate from other Python projects." },
            { heading: "4. Activate Virtual Environment", content: "On Windows, activate it using .venv\\Scripts\\activate. On macOS or Linux, use source .venv/bin/activate." },
            { heading: "5. Install Django", content: "Run python -m pip install django to install Django in the active environment." },
            { heading: "6. Verify Installation", content: "Run python -m django --version to check the installed Django version." },
            { heading: "7. Create a Django Project", content: "Use django-admin startproject config . to create a Django project in the current directory." },
            { heading: "8. Run the Development Server", content: "Use python manage.py runserver to start Django's development server. Open http://127.0.0.1:8000/ in your browser." }
        ],
        syntax: `python -m venv .venv
.venv\\Scripts\\activate
python -m pip install django
django-admin startproject config .
python manage.py runserver`,
        example: `# Check Python
python --version

# Create virtual environment
python -m venv .venv

# Activate on Windows
.venv\\Scripts\\activate

# Install Django
python -m pip install django

# Check Django
python -m django --version`,
        output: `Python version: Installed version
Django installed successfully.
Django version: Installed version`,
        realWorld: "Virtual environments help developers maintain separate Django versions and dependencies for projects such as LibraryMS and InterviewMate.",
        keyPoints: [
            "Python is required for Django.",
            "pip installs Python packages.",
            "Virtual environments isolate dependencies.",
            "Use python -m pip install django to install Django.",
            "django-admin creates Django projects.",
            "manage.py provides project management commands.",
            "runserver starts the development server."
        ],
        practice: [
            { question: "Create and activate a virtual environment on Windows.", code: `python -m venv .venv
.venv\\Scripts\\activate`, output: "The virtual environment becomes active in the terminal." },
            { question: "Install Django and check its version.", code: `python -m pip install django
python -m django --version`, output: "Django installs and displays its version." }
        ],
        questions: [
            { question: "Which command installs Django?", options: ["pip create django", "python -m pip install django", "django start", "python install framework"], answer: "python -m pip install django", explanation: "pip installs Django into the active Python environment." },
            { question: "Which command starts the development server?", options: ["python manage.py runserver", "python manage.py install", "django-admin startapp", "python startserver"], answer: "python manage.py runserver", explanation: "runserver starts Django's local development server." },
            { question: "Why do developers use virtual environments?", options: ["To create HTML", "To isolate project dependencies", "To replace Python", "To host websites"], answer: "To isolate project dependencies", explanation: "Virtual environments keep dependencies separate between projects." }
        ]
    },
    {
        title: "Django Project and Applications",
        description: "Understand the difference between a Django project and an app and learn their basic structure.",
        explanation: [
            { heading: "1. What is a Django Project?", content: "A Django project is the complete web application configuration. It contains settings, URL configuration and the applications used by the website." },
            { heading: "2. What is a Django App?", content: "A Django app is a reusable module that performs a specific task, such as managing books, students or authentication." },
            { heading: "3. Create a Project", content: "Use django-admin startproject config . to create a project named config in the current folder." },
            { heading: "4. Create an App", content: "Use python manage.py startapp library to create an application named library." },
            { heading: "5. Project Structure", content: "A project typically contains manage.py and a configuration package with settings.py, urls.py, asgi.py and wsgi.py." },
            { heading: "6. App Structure", content: "An app commonly contains models.py, views.py, apps.py, admin.py, tests.py and migrations." },
            { heading: "7. Register an App", content: "Add the app's configuration to INSTALLED_APPS in settings.py so Django can recognize it." }
        ],
        syntax: `django-admin startproject config .
python manage.py startapp library`,
        example: `# Create project
django-admin startproject config .

# Create app
python manage.py startapp library

# Add this to config/settings.py

INSTALLED_APPS = [
    # Existing Django apps
    "library",
]`,
        output: `Project created successfully.
Application created successfully.

Project/
    manage.py
    config/
    library/`,
        realWorld: "In a Library Management System, separate apps can manage books, students and user authentication while remaining part of one Django project.",
        keyPoints: [
            "A project contains the overall configuration.",
            "An app handles a particular feature.",
            "One project can contain multiple apps.",
            "startproject creates a project.",
            "startapp creates an application.",
            "Register apps in INSTALLED_APPS.",
            "manage.py is the project management file."
        ],
        practice: [
            { question: "Create an app named students.", code: `python manage.py startapp students`, output: "A students folder is created with the default Django app files." },
            { question: "Create an app named books and register it in settings.py.", code: `python manage.py startapp books

# In settings.py
INSTALLED_APPS = [
    # Existing apps
    "books",
]`, output: "The books app is created and registered." }
        ],
        questions: [
            { question: "Which command creates a Django app?", options: ["django-admin startapp", "python startapp", "django create", "manage.py newapp"], answer: "django-admin startapp", explanation: "python manage.py startapp appname is also commonly used." },
            { question: "Where do you register a Django app?", options: ["views.py", "settings.py", "models.py", "admin.py"], answer: "settings.py", explanation: "Apps are registered in the INSTALLED_APPS setting." },
            { question: "Can one Django project contain multiple apps?", options: ["Yes", "No", "Only two", "Only one"], answer: "Yes", explanation: "A Django project can contain multiple reusable applications." }
        ]
    },
    {
        title: "Django Architecture (MVT)",
        description: "Learn how Models, Views and Templates work together to process web requests.",
        explanation: [
            { heading: "1. What is MVT?", content: "MVT stands for Model-View-Template. It is the architectural pattern used by Django to organize application responsibilities." },
            { heading: "2. Model", content: "The Model defines the structure of application data. Django models are Python classes that usually map to database tables." },
            { heading: "3. View", content: "The View handles application logic. It receives a request, interacts with models if required and returns a response." },
            { heading: "4. Template", content: "The Template defines how information is presented to the user. Django templates usually contain HTML and template language." },
            { heading: "5. URL Dispatcher", content: "The URL dispatcher matches the requested URL with the appropriate view." },
            { heading: "6. Request and Response", content: "The browser sends an HTTP request. Django processes it through URL routing and a view, then sends an HTTP response back." },
            { heading: "7. Complete Flow", content: "Browser request → URL dispatcher → View → Model/database if needed → Template → HTTP response → Browser." }
        ],
        syntax: `Browser Request
      |
      v
URL Dispatcher
      |
      v
View
      |
      v
Model / Database
      |
      v
Template
      |
      v
HTTP Response`,
        example: `# views.py

from django.shortcuts import render

def home(request):
    return render(request, "home.html")

# urls.py

from django.urls import path
from . import views

urlpatterns = [
    path("", views.home, name="home"),
]`,
        output: `Browser requests the home page.
Django matches the URL.
The home view executes.
The home template is rendered.
HTML response is returned to the browser.`,
        realWorld: "When a student opens a library dashboard, the view retrieves student or book information through models and sends that data to an HTML template.",
        keyPoints: [
            "MVT means Model-View-Template.",
            "Models manage application data.",
            "Views handle application logic.",
            "Templates display information.",
            "URLs connect requests to views.",
            "Django returns HTTP responses.",
            "The browser communicates with the server using HTTP."
        ],
        practice: [
            { question: "Write a simple Django view that returns a text response.", code: `from django.http import HttpResponse

def home(request):
    return HttpResponse("Welcome to Django")`, output: "Welcome to Django" },
            { question: "Identify the three main parts of MVT.", code: `Model = Data
View = Application Logic
Template = User Interface

print("Model, View, Template")`, output: "Model, View, Template" }
        ],
        questions: [
            { question: "What does MVT stand for?", options: ["Model View Template", "Main View Table", "Model Variable Type", "Module View Tool"], answer: "Model View Template", explanation: "MVT stands for Model-View-Template." },
            { question: "Which component manages database structure?", options: ["Template", "Model", "URL", "Browser"], answer: "Model", explanation: "Models define data structures and database interactions." },
            { question: "Which component handles application logic?", options: ["View", "CSS", "Template", "Database"], answer: "View", explanation: "Django views process requests and implement application logic." }
        ]
    },
    {
        title: "URLs and Views",
        description: "Learn URL routing, view functions, HTTP requests and responses in Django.",
        explanation: [
            { heading: "1. What is URL Routing?", content: "URL routing connects a requested URL to a Django view. It helps Django decide which function should handle a request." },
            { heading: "2. urls.py", content: "The urls.py file contains URL patterns. Django checks these patterns to find a matching route." },
            { heading: "3. What is a View?", content: "A view is a Python function or class that receives an HTTP request and returns an HTTP response." },
            { heading: "4. HttpResponse", content: "HttpResponse sends text or HTML content directly to the browser." },
            { heading: "5. render()", content: "render() combines a template with optional context data and returns an HTTP response." },
            { heading: "6. Path Parameters", content: "Django URL patterns can capture values from a URL and pass them as arguments to a view." },
            { heading: "7. Request Object", content: "The request object contains information about the incoming request, including its method, user and submitted data." }
        ],
        syntax: `from django.urls import path
from . import views

urlpatterns = [
    path("", views.home, name="home"),
    path("about/", views.about, name="about"),
]`,
        example: `# views.py

from django.http import HttpResponse

def home(request):
    return HttpResponse("Welcome to Django Home")

def about(request):
    return HttpResponse("About Django")

# urls.py

from django.urls import path
from . import views

urlpatterns = [
    path("", views.home, name="home"),
    path("about/", views.about, name="about"),
]`,
        output: `URL: /
Welcome to Django Home

URL: /about/
About Django`,
        realWorld: "A library website can use /books/ to display books, /students/ to display student information and /login/ to show its login page.",
        keyPoints: [
            "urls.py defines URL patterns.",
            "path() connects URLs to views.",
            "Views process incoming requests.",
            "HttpResponse returns a response.",
            "render() displays a template.",
            "The request object contains request information.",
            "URL parameters can be passed to views."
        ],
        practice: [
            { question: "Create a view that returns Hello Django.", code: `from django.http import HttpResponse

def home(request):
    return HttpResponse("Hello Django")`, output: "Hello Django" },
            { question: "Create a URL pattern for an about page.", code: `from django.urls import path
from . import views

urlpatterns = [
    path("about/", views.about, name="about"),
]`, output: "The /about/ URL is connected to the about view." }
        ],
        questions: [
            { question: "Which file usually contains URL patterns?", options: ["models.py", "urls.py", "admin.py", "tests.py"], answer: "urls.py", explanation: "urls.py defines URL routing patterns." },
            { question: "What does HttpResponse do?", options: ["Creates a database", "Returns an HTTP response", "Creates a model", "Starts the server"], answer: "Returns an HTTP response", explanation: "HttpResponse sends a response to the client." },
            { question: "Which function renders a Django template?", options: ["render()", "path()", "install()", "migrate()"], answer: "render()", explanation: "render() loads a template and returns an HTTP response." }
        ]
    },
    {
        title: "Django Templates",
        description: "Create dynamic HTML pages using Django templates, variables, tags and template inheritance.",
        explanation: [
            { heading: "1. What is a Template?", content: "A Django template is an HTML file that can display dynamic information provided by a view." },
            { heading: "2. Template Variables", content: "Variables use double curly braces, such as {{ name }}, to display values passed from a view." },
            { heading: "3. Template Context", content: "A view passes information to a template using a context dictionary." },
            { heading: "4. Template Tags", content: "Django template tags use {% %}. They support conditions, loops, URL generation and other template operations." },
            { heading: "5. for Tag", content: "The for tag loops through a collection and displays each item in the template." },
            { heading: "6. if Tag", content: "The if tag conditionally displays content based on a value." },
            { heading: "7. Template Inheritance", content: "Template inheritance lets multiple pages reuse a common base layout using extends and block tags." },
            { heading: "8. Template Directory", content: "Templates can be stored inside an app's templates directory or another configured template directory." }
        ],
        syntax: `{{ variable }}

{% if condition %}
    HTML content
{% endif %}

{% for item in items %}
    {{ item }}
{% endfor %}`,
        example: `# views.py

from django.shortcuts import render

def home(request):
    context = {
        "name": "Basha",
        "subjects": ["Python", "Django", "React"]
    }

    return render(request, "home.html", context)

# templates/home.html

<h1>Welcome {{ name }}</h1>

{% for subject in subjects %}
    <p>{{ subject }}</p>
{% endfor %}`,
        output: `Welcome Basha

Python
Django
React`,
        realWorld: "A library website can use templates to display book names, authors, categories and student information dynamically.",
        keyPoints: [
            "Templates are generally HTML files.",
            "{{ }} displays template variables.",
            "{% %} represents template tags.",
            "Views pass context to templates.",
            "for loops display collections.",
            "if tags support conditional rendering.",
            "extends and block support template inheritance."
        ],
        practice: [
            { question: "Display a variable named name in a Django template.", code: `<h1>Welcome {{ name }}</h1>`, output: "Displays the value of name." },
            { question: "Loop through a list of books in a template.", code: `{% for book in books %}
    <p>{{ book }}</p>
{% endfor %}`, output: "Displays each book as a paragraph." }
        ],
        questions: [
            { question: "Which syntax displays a template variable?", options: ["{{ name }}", "{% name %}", "[[ name ]]", "<name>"], answer: "{{ name }}", explanation: "Django template variables use double curly braces." },
            { question: "Which tag is used for a template loop?", options: ["{% if %}", "{% for %}", "{{ loop }}", "{% while %}"], answer: "{% for %}", explanation: "The for tag iterates over a collection." },
            { question: "Which tag is used for template inheritance?", options: ["include only", "extends", "repeat", "import"], answer: "extends", explanation: "The extends tag allows a template to inherit from a base template." }
        ]
    },
    {
        title: "Models and Database",
        description: "Understand Django models, database fields, migrations and ORM operations.",
        explanation: [
            { heading: "1. What is a Model?", content: "A model is a Python class that defines the structure of data stored in a database." },
            { heading: "2. Database Table", content: "Django generally creates a database table for each model. Model fields represent columns in that table." },
            { heading: "3. Model Fields", content: "Common fields include CharField for short text, TextField for longer text, IntegerField for integers, DateField for dates and BooleanField for true or false values." },
            { heading: "4. Primary Key", content: "A primary key uniquely identifies each database record. Django automatically adds an ID field when no primary key is explicitly defined." },
            { heading: "5. What is ORM?", content: "ORM stands for Object-Relational Mapping. Django ORM lets developers interact with databases using Python objects instead of writing SQL for every operation." },
            { heading: "6. makemigrations", content: "python manage.py makemigrations creates migration files based on changes to models." },
            { heading: "7. migrate", content: "python manage.py migrate applies migration files to the database and creates or updates database structures." },
            { heading: "8. CRUD Operations", content: "Django ORM supports creating, reading, updating and deleting database records." }
        ],
        syntax: `from django.db import models

class Book(models.Model):
    title = models.CharField(max_length=200)
    author = models.CharField(max_length=100)
    published_year = models.IntegerField()`,
        example: `# models.py

from django.db import models

class Book(models.Model):
    title = models.CharField(max_length=200)
    author = models.CharField(max_length=100)
    published_year = models.IntegerField()

    def __str__(self):
        return self.title

# Terminal commands

python manage.py makemigrations
python manage.py migrate`,
        output: `Migrations for 'library':
    Create model Book

Database migration applied successfully.`,
        realWorld: "A library management system can store book titles, authors, publication years and availability using Django models and a relational database.",
        keyPoints: [
            "Models define database structures.",
            "Models are Python classes.",
            "Fields represent database columns.",
            "Django ORM works with database records.",
            "makemigrations creates migration files.",
            "migrate applies database migrations.",
            "CRUD means Create, Read, Update and Delete.",
            "__str__() provides a readable object representation."
        ],
        practice: [
            { question: "Create a Student model with name and age fields.", code: `from django.db import models

class Student(models.Model):
    name = models.CharField(max_length=100)
    age = models.IntegerField()`, output: "Defines a Student model with name and age fields." },
            { question: "Create and apply migrations.", code: `python manage.py makemigrations
python manage.py migrate`, output: "Creates migration files and applies them to the database." }
        ],
        questions: [
            { question: "Which class is used to create Django models?", options: ["models.Model", "views.View", "forms.Form", "admin.Admin"], answer: "models.Model", explanation: "Django model classes inherit from models.Model." },
            { question: "Which field stores short text?", options: ["IntegerField", "CharField", "BooleanField", "DateField"], answer: "CharField", explanation: "CharField stores short strings with a maximum length." },
            { question: "Which command applies migrations?", options: ["makemigrations", "migrate", "runserver", "startapp"], answer: "migrate", explanation: "migrate applies database migration operations." },
            { question: "What does ORM stand for?", options: ["Object-Relational Mapping", "Online Record Manager", "Object Runtime Method", "Open Resource Management"], answer: "Object-Relational Mapping", explanation: "ORM maps objects in Python to relational database structures." }
        ]
    },
    {
        title: "Django Admin Panel",
        description: "Manage application records through Django's built-in administration interface.",
        explanation: [
            { heading: "1. What is Django Admin?", content: "Django Admin is a built-in interface that allows authorized users to manage application data through a browser." },
            { heading: "2. Create a Superuser", content: "Use python manage.py createsuperuser to create an administrator account." },
            { heading: "3. Register Models", content: "Register models in admin.py so they appear in the administration interface." },
            { heading: "4. admin.site.register()", content: "admin.site.register(Book) registers the Book model with the default admin interface." },
            { heading: "5. ModelAdmin", content: "A ModelAdmin class lets you customize how records appear in the admin panel." },
            { heading: "6. list_display", content: "list_display controls which model fields appear as columns in the admin list page." },
            { heading: "7. search_fields", content: "search_fields adds search functionality to the model's admin list page." },
            { heading: "8. Admin Security", content: "The admin panel should be accessible only to authorized users. Use strong credentials and appropriate permissions." }
        ],
        syntax: `from django.contrib import admin
from .models import Book

admin.site.register(Book)`,
        example: `# admin.py

from django.contrib import admin
from .models import Book

@admin.register(Book)
class BookAdmin(admin.ModelAdmin):
    list_display = ("id", "title", "author", "published_year")
    search_fields = ("title", "author")

# Terminal

python manage.py createsuperuser
python manage.py runserver`,
        output: `Superuser created successfully.

Open:
http://127.0.0.1:8000/admin/

Log in using your administrator credentials.`,
        realWorld: "A library administrator can add new books, update book details, search records and manage library data without creating a separate management page.",
        keyPoints: [
            "Django provides a built-in admin panel.",
            "createsuperuser creates an administrator account.",
            "admin.py registers models.",
            "admin.site.register() registers a model.",
            "ModelAdmin customizes the admin interface.",
            "list_display controls displayed columns.",
            "search_fields enables search.",
            "Admin access should be protected."
        ],
        practice: [
            { question: "Register a Book model in Django Admin.", code: `from django.contrib import admin
from .models import Book

admin.site.register(Book)`, output: "The Book model becomes available in the admin panel." },
            { question: "Display book title and author in the admin list.", code: `from django.contrib import admin
from .models import Book

@admin.register(Book)
class BookAdmin(admin.ModelAdmin):
    list_display = ("title", "author")`, output: "The admin list displays title and author columns." }
        ],
        questions: [
            { question: "Which command creates an administrator account?", options: ["createsuperuser", "createadmin", "startadmin", "adminuser"], answer: "createsuperuser", explanation: "python manage.py createsuperuser creates a Django superuser." },
            { question: "Which file registers models for Django Admin?", options: ["views.py", "admin.py", "urls.py", "templates.py"], answer: "admin.py", explanation: "Models are registered in an app's admin.py file." },
            { question: "What does list_display control?", options: ["Database connection", "Columns displayed in admin list", "URL routing", "Template folders"], answer: "Columns displayed in admin list", explanation: "list_display defines the fields shown in the admin list view." }
        ]
    },
    {
        title: "Forms and Static Files",
        description: "Learn how to collect user information using forms and serve CSS, JavaScript and image files.",
        explanation: [
            { heading: "1. What is a Django Form?", content: "A Django form collects and validates information submitted by users." },
            { heading: "2. forms.Form", content: "forms.Form creates a form by explicitly defining its fields." },
            { heading: "3. ModelForm", content: "ModelForm creates a form based on an existing Django model, reducing repeated field definitions." },
            { heading: "4. Form Validation", content: "Django validates submitted data using form fields and validation rules. The is_valid() method checks whether submitted data is valid." },
            { heading: "5. GET and POST", content: "GET is commonly used to retrieve information. POST is commonly used to submit data that may create or update records." },
            { heading: "6. CSRF Protection", content: "Django provides CSRF protection for unsafe requests. Include the csrf_token template tag inside POST forms." },
            { heading: "7. What are Static Files?", content: "Static files include CSS, JavaScript and images used by an application." },
            { heading: "8. Static Directory", content: "Static assets can be stored in an app's static directory. Django uses the static template tag to reference these files." }
        ],
        syntax: `# forms.py

from django import forms

class StudentForm(forms.Form):
    name = forms.CharField(max_length=100)
    email = forms.EmailField()

# Template

<form method="POST">
    {% csrf_token %}
    {{ form.as_p }}
    <button type="submit">Submit</button>
</form>`,
        example: `# forms.py

from django import forms

class StudentForm(forms.Form):
    name = forms.CharField(max_length=100)
    email = forms.EmailField()

# views.py

from django.shortcuts import render
from .forms import StudentForm

def student_register(request):
    form = StudentForm(request.POST or None)

    if request.method == "POST" and form.is_valid():
        print(form.cleaned_data)

    return render(
        request,
        "register.html",
        {"form": form}
    )

# register.html

<form method="POST">
    {% csrf_token %}
    {{ form.as_p }}
    <button type="submit">Register</button>
</form>`,
        output: `The registration form is displayed.
The user enters name and email.
Django validates the submitted information.
Valid data is available through cleaned_data.`,
        realWorld: "A student registration page can collect names and email addresses, validate the information and use CSS and JavaScript static files to improve the interface.",
        keyPoints: [
            "Django forms collect user data.",
            "forms.Form creates standard forms.",
            "ModelForm is based on a model.",
            "is_valid() checks submitted data.",
            "cleaned_data contains validated values.",
            "GET retrieves information.",
            "POST submits information.",
            "csrf_token protects POST forms.",
            "Static files include CSS, JavaScript and images."
        ],
        practice: [
            { question: "Create a Django form with name and email fields.", code: `from django import forms

class StudentForm(forms.Form):
    name = forms.CharField(max_length=100)
    email = forms.EmailField()`, output: "Defines a form with name and email fields." },
            { question: "Display a CSS file in a Django template.", code: `{% load static %}

<link rel="stylesheet" href="{% static 'css/style.css' %}">`, output: "Loads the CSS file from the configured static files location." }
        ],
        questions: [
            { question: "Which method checks whether form data is valid?", options: ["is_valid()", "check_data()", "validate_form()", "clean_form()"], answer: "is_valid()", explanation: "is_valid() validates the submitted form data." },
            { question: "Which template tag protects a POST form against CSRF?", options: ["{% csrf_token %}", "{{ csrf }}", "{% secure %}", "<csrf>"], answer: "{% csrf_token %}", explanation: "Django's csrf_token template tag includes the CSRF token in the form." },
            { question: "Which files are considered static files?", options: ["CSS, JavaScript and images", "Database tables", "Python models only", "Migration files"], answer: "CSS, JavaScript and images", explanation: "Static files are assets such as CSS, JavaScript and images." }
        ]
    }
];

function DjangoBeginner() {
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
                        subject: "Django",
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
                            /^django-beginner-(\d+)$/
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
                    subject: "Django",
                    level: "Beginner",
                    topic_key: `django-beginner-${topicIndex + 1}`,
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
                    subject: "Django",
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

                <button onClick={() => navigate("/learning")}>
                    Back to Learning Center
                </button>
            </nav>

            <div className="beginner-header">
                <div>
                    <span className="beginner-tag">
                        DJANGO LEARNING PATH
                    </span>

                    <h1>Django Beginner Course 🐍</h1>

                    <p>
                        Learn Django step by step with practical examples.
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

                        <p>Take the Django Beginner assessment.</p>

                        <button
                            onClick={() =>
                                navigate("/learning/django/beginner/quiz")
                            }
                        >
                            Start Beginner Quiz
                        </button>

                        <button
                            onClick={() =>
                                navigate("/learning/django/beginner/editor")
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

export default DjangoBeginner;
