
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const topics = [
    {
        title: "Strings and String Methods",
        description: "Work with text using string operations, indexing, slicing and built-in methods.",
        explanation: [
            { heading: "1. What is a String?", content: "A string is a sequence of characters enclosed in single, double or triple quotes. Strings are immutable, meaning their characters cannot be changed directly." },
            { heading: "2. String Indexing", content: "Indexing accesses individual characters. The first character has index 0. Negative indexing starts from the end, where -1 represents the last character." },
            { heading: "3. String Slicing", content: "Slicing extracts part of a string using string[start:end]. The ending index is excluded." },
            { heading: "4. String Methods", content: "upper() converts text to uppercase, lower() converts it to lowercase, strip() removes surrounding whitespace, replace() replaces text and split() separates a string into a list." },
            { heading: "5. String Formatting", content: "f-strings allow variables and expressions to be inserted into strings using curly braces." }
        ],
        syntax: `text[start:end]
text.upper()
text.replace(old, new)
f"Hello {name}"`,
        example: `name = "  python programming  "

print(name.strip())
print(name.upper())
print(name.lower())
print(name.strip()[0:6])

user = "Basha"
print(f"Welcome, {user}!")`,
        output: `python programming
  PYTHON PROGRAMMING
  python programming
python
Welcome, Basha!`,
        realWorld: "Registration systems use string methods to clean names, validate email addresses and format user information.",
        keyPoints: [
            "Strings are immutable.",
            "Indexing starts from zero.",
            "Negative indexing starts from the end.",
            "Slicing extracts a portion of a string.",
            "upper() and lower() change letter case.",
            "strip() removes surrounding whitespace.",
            "f-strings format dynamic text."
        ],
        practice: [
            { question: "Reverse a string using slicing.", code: `text = "Python"
print(text[::-1])`, output: "nohtyP" },
            { question: "Count the number of times a letter appears.", code: `text = "programming"
print(text.count("m"))`, output: "2" }
        ],
        questions: [
            { question: "What is the output of 'Python'[0]?", options: ["P", "y", "n", "Python"], answer: "P", explanation: "String indexing starts at zero, so index 0 returns P." },
            { question: "Which method removes surrounding whitespace?", options: ["remove()", "strip()", "delete()", "clear()"], answer: "strip()", explanation: "strip() removes whitespace from the beginning and end of a string." },
            { question: "What does text[::-1] do?", options: ["Sorts text", "Reverses text", "Deletes text", "Converts to uppercase"], answer: "Reverses text", explanation: "A step of -1 traverses the string backwards." }
        ]
    },
    {
        title: "Dictionaries and Sets",
        description: "Store and manage collections using dictionaries and sets.",
        explanation: [
            { heading: "1. What is a Dictionary?", content: "A dictionary stores data as key-value pairs. It uses curly braces and allows values to be accessed through their keys." },
            { heading: "2. Accessing Dictionary Values", content: "Use dictionary[key] or get(key) to access a value. get() can return a default value if the key does not exist." },
            { heading: "3. Updating Dictionaries", content: "Add or update values using dictionary[key] = value. Use pop() to remove a key-value pair." },
            { heading: "4. What is a Set?", content: "A set is an unordered collection of unique elements. Duplicate values are automatically removed." },
            { heading: "5. Set Operations", content: "union() combines sets, intersection() finds common values and difference() finds values present in one set but not the other." }
        ],
        syntax: `student = {"name": "Basha", "age": 22}
student["city"] = "Bengaluru"

numbers = {1, 2, 3}`,
        example: `student = {
    "name": "Basha",
    "age": 22,
    "course": "Python"
}

student["city"] = "Bengaluru"

print(student["name"])
print(student.get("course"))
print(student)

a = {1, 2, 3, 4}
b = {3, 4, 5, 6}

print(a.union(b))
print(a.intersection(b))`,
        output: `Basha
Python
{'name': 'Basha', 'age': 22, 'course': 'Python', 'city': 'Bengaluru'}
{1, 2, 3, 4, 5, 6}
{3, 4}`,
        realWorld: "Student management applications use dictionaries to store student details and sets to maintain unique course registrations.",
        keyPoints: [
            "Dictionaries store key-value pairs.",
            "Dictionary keys must be unique.",
            "get() safely accesses values.",
            "pop() removes a dictionary entry.",
            "Sets contain unique values.",
            "union() combines sets.",
            "intersection() finds common values."
        ],
        practice: [
            { question: "Create a dictionary for an employee and display the employee name.", code: `employee = {
    "name": "Ravi",
    "salary": 30000,
    "department": "IT"
}

print(employee["name"])`, output: "Ravi" },
            { question: "Find common elements between two sets.", code: `a = {10, 20, 30}
b = {20, 30, 40}

print(a.intersection(b))`, output: "{20, 30}" }
        ],
        questions: [
            { question: "Which data structure stores key-value pairs?", options: ["List", "Tuple", "Dictionary", "Set"], answer: "Dictionary", explanation: "A dictionary stores information using key-value pairs." },
            { question: "Which collection automatically removes duplicates?", options: ["List", "Set", "Tuple", "String"], answer: "Set", explanation: "Sets contain unique elements." },
            { question: "Which method combines two sets?", options: ["append()", "union()", "update_value()", "join()"], answer: "union()", explanation: "union() returns a set containing elements from both sets." }
        ]
    },
    {
        title: "List Comprehensions",
        description: "Create lists efficiently using concise expressions.",
        explanation: [
            { heading: "1. What is List Comprehension?", content: "List comprehension is a shorter way to create a new list from an iterable such as a list, range or string." },
            { heading: "2. Basic Syntax", content: "The general structure is [expression for item in iterable]. Python evaluates the expression for each item." },
            { heading: "3. Conditional Comprehension", content: "You can add an if condition to include only elements that satisfy a requirement." },
            { heading: "4. Transforming Values", content: "Expressions can modify each element while creating a new list, such as squaring numbers or converting text to uppercase." },
            { heading: "5. Nested Comprehensions", content: "A list comprehension can contain more than one for clause to process nested collections." }
        ],
        syntax: `new_list = [expression for item in iterable]

new_list = [
    expression for item in iterable
    if condition
]`,
        example: `numbers = [1, 2, 3, 4, 5]

squares = [n * n for n in numbers]
even_numbers = [n for n in numbers if n % 2 == 0]

print(squares)
print(even_numbers)`,
        output: `[1, 4, 9, 16, 25]
[2, 4]`,
        realWorld: "Data processing applications use comprehensions to filter records, transform values and prepare information for reports.",
        keyPoints: [
            "List comprehension creates lists concisely.",
            "It uses square brackets.",
            "An expression transforms each item.",
            "An optional if filters items.",
            "It can replace many simple for loops."
        ],
        practice: [
            { question: "Create a list of squares from 1 to 5.", code: `squares = [n ** 2 for n in range(1, 6)]
print(squares)`, output: "[1, 4, 9, 16, 25]" },
            { question: "Create a list containing only odd numbers.", code: `numbers = [1, 2, 3, 4, 5, 6]
odd = [n for n in numbers if n % 2 != 0]

print(odd)`, output: "[1, 3, 5]" }
        ],
        questions: [
            { question: "Which brackets are used in list comprehension?", options: ["()", "{}", "[]", "<>"], answer: "[]", explanation: "List comprehensions use square brackets." },
            { question: "What is [x * 2 for x in [1, 2, 3]]?", options: ["[1, 2, 3]", "[2, 4, 6]", "[1, 4, 9]", "[3, 6, 9]"], answer: "[2, 4, 6]", explanation: "Each element is multiplied by 2." },
            { question: "Which keyword filters elements in a comprehension?", options: ["while", "if", "break", "return"], answer: "if", explanation: "The if condition includes only elements that satisfy the condition." }
        ]
    },
    {
        title: "Advanced Functions and Lambda",
        description: "Understand default arguments, keyword arguments, scope and anonymous functions.",
        explanation: [
            { heading: "1. Default Arguments", content: "A default argument provides a value that Python uses when the caller does not supply that argument." },
            { heading: "2. Keyword Arguments", content: "Keyword arguments pass values using parameter names. This makes function calls easier to understand." },
            { heading: "3. *args", content: "*args allows a function to receive any number of positional arguments as a tuple." },
            { heading: "4. **kwargs", content: "**kwargs allows a function to receive any number of keyword arguments as a dictionary." },
            { heading: "5. Lambda Functions", content: "A lambda is a small anonymous function written using the lambda keyword. It can contain one expression." },
            { heading: "6. Variable Scope", content: "Local variables exist inside a function. Global variables are defined outside functions. The global keyword can be used to modify a global variable." }
        ],
        syntax: `def function_name(name="Guest"):
    return name

add = lambda a, b: a + b`,
        example: `def greet(name="Guest"):
    print("Hello", name)

def total(*numbers):
    return sum(numbers)

square = lambda n: n * n

greet("Basha")
greet()
print(total(10, 20, 30))
print(square(5))`,
        output: `Hello Basha
Hello Guest
60
25`,
        realWorld: "Reusable functions help calculate order totals, apply discounts and process different numbers of user inputs in applications.",
        keyPoints: [
            "Default arguments provide fallback values.",
            "Keyword arguments use parameter names.",
            "*args collects positional arguments into a tuple.",
            "**kwargs collects keyword arguments into a dictionary.",
            "Lambda creates a small anonymous function.",
            "Local variables belong to a function.",
            "Global variables are defined outside functions."
        ],
        practice: [
            { question: "Create a function that accepts any number of numbers and returns their sum.", code: `def calculate_total(*numbers):
    return sum(numbers)

print(calculate_total(10, 20, 30, 40))`, output: "100" },
            { question: "Use a lambda function to find the cube of a number.", code: `cube = lambda n: n ** 3
print(cube(3))`, output: "27" }
        ],
        questions: [
            { question: "What does *args collect?", options: ["A list", "A tuple", "A dictionary", "A string"], answer: "A tuple", explanation: "*args collects extra positional arguments into a tuple." },
            { question: "Which keyword creates an anonymous function?", options: ["def", "function", "lambda", "return"], answer: "lambda", explanation: "lambda creates a small anonymous function." },
            { question: "What does **kwargs collect?", options: ["Positional arguments", "Keyword arguments", "Only integers", "Only strings"], answer: "Keyword arguments", explanation: "**kwargs collects keyword arguments into a dictionary." }
        ]
    },
    {
        title: "Modules and Packages",
        description: "Organize Python code and reuse functionality through modules and packages.",
        explanation: [
            { heading: "1. What is a Module?", content: "A module is a Python file containing reusable code such as functions, variables and classes." },
            { heading: "2. Importing Modules", content: "Use import module_name to access a module. You can also import selected functions using from module import function." },
            { heading: "3. Aliases", content: "Use the as keyword to give a module or imported function a shorter alternative name." },
            { heading: "4. Built-in Modules", content: "Python provides built-in modules such as math, random, datetime and os." },
            { heading: "5. What is a Package?", content: "A package organizes related Python modules into a directory. Packages help structure larger applications." },
            { heading: "6. Creating Your Own Module", content: "Create a Python file with reusable functions and import that file from another Python file in the same project." }
        ],
        syntax: `import math
from random import randint
import datetime as dt`,
        example: `import math
import random

number = 25

print(math.sqrt(number))
print(math.factorial(5))

value = random.randint(1, 10)
print(value)`,
        output: `5.0
120
A random number between 1 and 10`,
        realWorld: "Large software projects organize reusable code into modules and packages to make development and maintenance easier.",
        keyPoints: [
            "A module is a Python file.",
            "import loads a module.",
            "from imports selected objects.",
            "as creates an alias.",
            "math and random are standard modules.",
            "Packages organize related modules."
        ],
        practice: [
            { question: "Use the math module to calculate the square root of 144.", code: `import math

print(math.sqrt(144))`, output: "12.0" },
            { question: "Generate a random integer between 1 and 100.", code: `import random

number = random.randint(1, 100)
print(number)`, output: "A random integer between 1 and 100" }
        ],
        questions: [
            { question: "Which keyword imports a module?", options: ["include", "import", "using", "require"], answer: "import", explanation: "Python uses import to load modules." },
            { question: "Which module provides mathematical functions?", options: ["random", "os", "math", "datetime"], answer: "math", explanation: "The math module provides mathematical functions." },
            { question: "Which keyword creates an import alias?", options: ["as", "alias", "with", "from"], answer: "as", explanation: "The as keyword creates an alternative name." }
        ]
    },
    {
        title: "Exception Handling",
        description: "Handle runtime errors using try, except, else and finally.",
        explanation: [
            { heading: "1. What is an Exception?", content: "An exception is an error that occurs while a program is running. Examples include division by zero and invalid type conversion." },
            { heading: "2. try Block", content: "The try block contains code that might raise an exception." },
            { heading: "3. except Block", content: "The except block handles an exception and prevents the program from stopping unexpectedly." },
            { heading: "4. else Block", content: "The else block executes only when the try block finishes without an exception." },
            { heading: "5. finally Block", content: "The finally block executes whether an exception occurs or not. It is often used for cleanup." },
            { heading: "6. Raising Exceptions", content: "Use raise to trigger an exception intentionally when a condition is invalid." }
        ],
        syntax: `try:
    statements
except ExceptionType:
    handle_error
else:
    success_statements
finally:
    cleanup`,
        example: `try:
    a = int(input("Enter first number: "))
    b = int(input("Enter second number: "))
    result = a / b

except ZeroDivisionError:
    print("Cannot divide by zero")

except ValueError:
    print("Please enter valid numbers")

else:
    print("Result:", result)

finally:
    print("Program finished")`,
        output: `Enter first number: 10
Enter second number: 2
Result: 5.0
Program finished`,
        realWorld: "Banking applications handle invalid amounts and insufficient balances safely instead of crashing during transactions.",
        keyPoints: [
            "Exceptions are runtime errors.",
            "try contains risky code.",
            "except handles errors.",
            "else runs when no exception occurs.",
            "finally always executes.",
            "raise triggers an exception."
        ],
        practice: [
            { question: "Handle division by zero using exception handling.", code: `try:
    result = 10 / 0
    print(result)
except ZeroDivisionError:
    print("Cannot divide by zero")`, output: "Cannot divide by zero" },
            { question: "Handle invalid integer conversion.", code: `try:
    age = int("hello")
except ValueError:
    print("Invalid number")`, output: "Invalid number" }
        ],
        questions: [
            { question: "Which block handles exceptions?", options: ["try", "except", "else", "finally"], answer: "except", explanation: "The except block handles exceptions raised in the try block." },
            { question: "Which block always executes?", options: ["try", "except", "finally", "else"], answer: "finally", explanation: "The finally block executes whether an exception occurs or not." },
            { question: "Which keyword manually raises an exception?", options: ["throw", "error", "raise", "except"], answer: "raise", explanation: "Python uses raise to trigger an exception." }
        ]
    },
    {
        title: "File Handling",
        description: "Create, read, write and manage files using Python.",
        explanation: [
            { heading: "1. What is File Handling?", content: "File handling allows programs to store information in files and retrieve it later." },
            { heading: "2. Opening Files", content: "Use open() to open a file. It accepts a file path and a mode." },
            { heading: "3. File Modes", content: "r reads a file, w writes and replaces existing content, a appends content and x creates a new file." },
            { heading: "4. Reading Files", content: "read() reads the entire file, readline() reads one line and readlines() returns lines as a list." },
            { heading: "5. Writing Files", content: "write() writes text to a file. Be careful with w mode because it replaces existing content." },
            { heading: "6. The with Statement", content: "Using with open() automatically closes a file when the block finishes, even if an error occurs." }
        ],
        syntax: `with open("file.txt", "r") as file:
    content = file.read()

with open("file.txt", "w") as file:
    file.write("Hello")`,
        example: `with open("sample.txt", "w") as file:
    file.write("Welcome to Python")

with open("sample.txt", "r") as file:
    content = file.read()

print(content)`,
        output: "Welcome to Python",
        realWorld: "Applications use file handling to store reports, read configuration files and maintain exported records.",
        keyPoints: [
            "open() opens a file.",
            "r reads a file.",
            "w writes and replaces content.",
            "a appends content.",
            "read() reads the file content.",
            "write() writes text.",
            "with automatically closes the file."
        ],
        practice: [
            { question: "Write text to a file and read it.", code: `with open("notes.txt", "w") as file:
    file.write("Python Intermediate")

with open("notes.txt", "r") as file:
    print(file.read())`, output: "Python Intermediate" },
            { question: "Append a new line to a file.", code: `with open("notes.txt", "a") as file:
    file.write("\\nLearning File Handling")`, output: "Adds a new line to notes.txt" }
        ],
        questions: [
            { question: "Which mode opens a file for reading?", options: ["w", "a", "r", "x"], answer: "r", explanation: "r is the read mode." },
            { question: "Which mode adds content without replacing existing content?", options: ["w", "a", "r", "x"], answer: "a", explanation: "a appends content to the end of a file." },
            { question: "What is the advantage of using with open()?", options: ["Faster internet", "Automatic file closing", "Deletes files", "Creates classes"], answer: "Automatic file closing", explanation: "The with statement automatically manages the file context." }
        ]
    },
    {
        title: "Object-Oriented Programming",
        description: "Understand classes, objects, constructors, inheritance and encapsulation.",
        explanation: [
            { heading: "1. What is OOP?", content: "Object-Oriented Programming organizes code around objects that contain data and behavior." },
            { heading: "2. Classes and Objects", content: "A class is a blueprint. An object is an instance created from that class." },
            { heading: "3. Constructor", content: "The __init__() method initializes an object's attributes when the object is created." },
            { heading: "4. self Parameter", content: "self refers to the current object. It is used to access that object's attributes and methods." },
            { heading: "5. Inheritance", content: "Inheritance allows a child class to reuse and extend the functionality of a parent class." },
            { heading: "6. Encapsulation", content: "Encapsulation groups data and methods together and uses naming conventions or properties to control access to attributes." },
            { heading: "7. Polymorphism", content: "Polymorphism allows different classes to provide their own implementations of a common method." }
        ],
        syntax: `class ClassName:
    def __init__(self, value):
        self.value = value

    def display(self):
        print(self.value)

object_name = ClassName("Hello")`,
        example: `class Student:
    def __init__(self, name, course):
        self.name = name
        self.course = course

    def display(self):
        print("Name:", self.name)
        print("Course:", self.course)

student1 = Student("Basha", "Python")
student1.display()`,
        output: `Name: Basha
Course: Python`,
        realWorld: "Library management systems can represent books, students and librarians as objects with their own attributes and methods.",
        keyPoints: [
            "A class is a blueprint.",
            "An object is an instance of a class.",
            "__init__() initializes objects.",
            "self refers to the current object.",
            "Inheritance supports code reuse.",
            "Encapsulation groups data and behavior.",
            "Polymorphism allows different implementations."
        ],
        practice: [
            { question: "Create a Car class with a brand and display method.", code: `class Car:
    def __init__(self, brand):
        self.brand = brand

    def display(self):
        print(self.brand)

car1 = Car("Toyota")
car1.display()`, output: "Toyota" },
            { question: "Create a parent and child class using inheritance.", code: `class Animal:
    def speak(self):
        print("Animal makes a sound")

class Dog(Animal):
    pass

dog = Dog()
dog.speak()`, output: "Animal makes a sound" }
        ],
        questions: [
            { question: "Which keyword defines a class?", options: ["object", "class", "def", "new"], answer: "class", explanation: "The class keyword defines a class in Python." },
            { question: "Which method initializes an object?", options: ["__main__", "__init__", "__start__", "__newclass__"], answer: "__init__", explanation: "__init__() initializes an object's attributes." },
            { question: "Which OOP concept supports code reuse through parent-child classes?", options: ["Encapsulation", "Inheritance", "Polymorphism", "Abstraction"], answer: "Inheritance", explanation: "Inheritance allows a child class to reuse parent class functionality." }
        ]
    },
    {
        title: "Iterators and Generators",
        description: "Process sequences efficiently using iterators and generators.",
        explanation: [
            { heading: "1. What is an Iterable?", content: "An iterable is an object that can return its elements one at a time, such as a list, tuple or string." },
            { heading: "2. What is an Iterator?", content: "An iterator is an object that produces values one at a time. Use iter() to create an iterator and next() to retrieve its next value." },
            { heading: "3. StopIteration", content: "When an iterator has no more values, next() raises StopIteration." },
            { heading: "4. What is a Generator?", content: "A generator is a special iterator that produces values when requested instead of storing all generated values at once." },
            { heading: "5. yield Keyword", content: "The yield keyword produces a value and pauses the generator. Execution resumes when another value is requested." },
            { heading: "6. Generator Advantages", content: "Generators can reduce memory usage when processing large sequences because they generate values on demand." }
        ],
        syntax: `iterator = iter(collection)
value = next(iterator)

def generate_numbers():
    yield 1
    yield 2`,
        example: `numbers = [10, 20, 30]

iterator = iter(numbers)

print(next(iterator))
print(next(iterator))

def count_up_to(limit):
    number = 1
    while number <= limit:
        yield number
        number += 1

for value in count_up_to(3):
    print(value)`,
        output: `10
20
1
2
3`,
        realWorld: "Generators are useful when processing large files or data streams because they produce values one at a time.",
        keyPoints: [
            "An iterable can be looped over.",
            "An iterator returns values one at a time.",
            "iter() creates an iterator.",
            "next() retrieves the next value.",
            "StopIteration indicates no more values.",
            "yield produces generator values.",
            "Generators support memory-efficient processing."
        ],
        practice: [
            { question: "Create a generator that produces numbers from 1 to 5.", code: `def numbers():
    for i in range(1, 6):
        yield i

for number in numbers():
    print(number)`, output: `1
2
3
4
5` },
            { question: "Use iter() and next() to access list elements.", code: `items = ["Python", "Java", "SQL"]

it = iter(items)

print(next(it))
print(next(it))`, output: `Python
Java` }
        ],
        questions: [
            { question: "Which keyword produces values in a generator?", options: ["return", "yield", "break", "next"], answer: "yield", explanation: "yield produces a value and pauses generator execution." },
            { question: "Which function creates an iterator?", options: ["next()", "iter()", "range()", "list()"], answer: "iter()", explanation: "iter() returns an iterator from an iterable." },
            { question: "Which exception indicates an iterator has no more values?", options: ["ValueError", "TypeError", "StopIteration", "IndexError"], answer: "StopIteration", explanation: "StopIteration signals that an iterator is exhausted." }
        ]
    }
];

function PythonIntermediate() {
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
                        subject: "Python",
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
                            /^python-intermediate-(\d+)$/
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
                    subject: "Python",
                    level: "Intermediate",
                    topic_key: `python-intermediate-${topicIndex + 1}`,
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
                    subject: "Python",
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

                <button onClick={() => navigate("/learning/python")}>
                    Back to Python Course
                </button>
            </nav>

            <div className="beginner-header">
                <div>
                    <span className="beginner-tag">
                        PYTHON LEARNING PATH
                    </span>

                    <h1>Python Intermediate Course 🐍</h1>

                    <p>
                        Strengthen your Python skills with intermediate concepts and practical examples.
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

                        <p>Take the Python Intermediate assessment.</p>

                        <button
                            onClick={() =>
                                navigate("/learning/python/intermediate/quiz")
                            }
                        >
                            Start Intermediate Quiz
                        </button>

                        <button
                            onClick={() =>
                                navigate("/learning/python/intermediate/editor")
                            }
                        >
                            Open Python Code Editor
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

export default PythonIntermediate;
