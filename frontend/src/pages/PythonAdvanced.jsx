
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const topics = [
    {
        title: "Advanced Data Structures",
        description: "Explore stacks, queues, deques, heaps and advanced collection techniques.",
        explanation: [
            { heading: "1. What are Advanced Data Structures?", content: "Advanced data structures organize and manage data efficiently for specific operations." },
            { heading: "2. Stack", content: "A stack follows LIFO (Last In, First Out). The last element added is the first element removed." },
            { heading: "3. Queue", content: "A queue follows FIFO (First In, First Out). The first element added is the first element removed." },
            { heading: "4. Deque", content: "A deque allows elements to be added and removed from both ends. Python provides deque through collections." },
            { heading: "5. Heap", content: "A heap is a specialized tree-based structure. Python's heapq module provides a min-heap implementation." }
        ],
        syntax: `from collections import deque
from heapq import heappush, heappop

stack = []
queue = deque()

heappush(heap, value)`,
        example: `from collections import deque
import heapq

# Stack
stack = []
stack.append(10)
stack.append(20)
print(stack.pop())

# Queue
queue = deque([10, 20, 30])
queue.append(40)
print(queue.popleft())

# Min Heap
numbers = [30, 10, 20]
heapq.heapify(numbers)
print(heapq.heappop(numbers))`,
        output: `20
10
10`,
        realWorld: "Stacks are used in undo operations, queues in task scheduling and heaps in priority-based scheduling systems.",
        keyPoints: [
            "Stack follows LIFO.",
            "Queue follows FIFO.",
            "append() adds an item to a list.",
            "pop() removes the last stack element.",
            "deque supports efficient operations at both ends.",
            "heapq provides min-heap operations."
        ],
        practice: [
            {
                question: "Create a stack and remove its last element.",
                code: `stack = [10, 20, 30]
stack.append(40)

print(stack.pop())
print(stack)`,
                output: `40
[10, 20, 30]`
            },
            {
                question: "Create a queue using deque.",
                code: `from collections import deque

queue = deque([10, 20, 30])
queue.append(40)

print(queue.popleft())
print(queue)`,
                output: `10
deque([20, 30, 40])`
            }
        ],
        questions: [
            { question: "Which principle does a stack follow?", options: ["FIFO", "LIFO", "Random", "Sorted"], answer: "LIFO", explanation: "LIFO means Last In, First Out." },
            { question: "Which module provides deque?", options: ["math", "random", "collections", "os"], answer: "collections", explanation: "deque is available from Python's collections module." },
            { question: "Which module provides heap operations?", options: ["heapq", "queue", "string", "json"], answer: "heapq", explanation: "heapq provides heap-based priority queue operations." }
        ]
    },
    {
        title: "Decorators",
        description: "Modify or extend function behavior using Python decorators.",
        explanation: [
            { heading: "1. What is a Decorator?", content: "A decorator is a function that takes another function and extends its behavior without changing its original code." },
            { heading: "2. Functions as Arguments", content: "Python functions can be passed as arguments to other functions because functions are first-class objects." },
            { heading: "3. Inner Functions", content: "A function defined inside another function is called an inner or nested function." },
            { heading: "4. The @ Syntax", content: "The @decorator_name syntax applies a decorator to a function." },
            { heading: "5. functools.wraps", content: "functools.wraps preserves the original function's metadata, such as its name and documentation." }
        ],
        syntax: `def my_decorator(func):
    def wrapper():
        print("Before function")
        func()
        print("After function")
    return wrapper

@my_decorator
def greet():
    print("Hello")`,
        example: `def my_decorator(func):
    def wrapper():
        print("Starting")
        func()
        print("Finished")
    return wrapper

@my_decorator
def greet():
    print("Hello Basha")

greet()`,
        output: `Starting
Hello Basha
Finished`,
        realWorld: "Decorators are used for authentication, logging, performance measurement and permission checking in web applications.",
        keyPoints: [
            "Decorators extend function behavior.",
            "Functions can be passed as arguments.",
            "Inner functions are defined inside other functions.",
            "@ applies a decorator.",
            "A wrapper function adds extra behavior.",
            "functools.wraps preserves function metadata."
        ],
        practice: [
            {
                question: "Create a decorator that prints a message before a function.",
                code: `def welcome(func):
    def wrapper():
        print("Welcome!")
        func()
    return wrapper

@welcome
def greet():
    print("Hello Python")

greet()`,
                output: `Welcome!
Hello Python`
            },
            {
                question: "Create a decorator that displays a message after a function.",
                code: `def after_decorator(func):
    def wrapper():
        func()
        print("Task completed")
    return wrapper

@after_decorator
def task():
    print("Running task")

task()`,
                output: `Running task
Task completed`
            }
        ],
        questions: [
            { question: "What is the main purpose of a decorator?", options: ["Delete a function", "Extend function behavior", "Create a database", "Stop execution"], answer: "Extend function behavior", explanation: "Decorators add functionality to existing functions without modifying their original code." },
            { question: "Which symbol is used to apply a decorator?", options: ["#", "@", "$", "&"], answer: "@", explanation: "Python uses @decorator_name syntax." },
            { question: "Which module provides wraps?", options: ["math", "random", "functools", "os"], answer: "functools", explanation: "functools.wraps preserves function metadata." }
        ]
    },
    {
        title: "Generators and Iterators - Advanced",
        description: "Understand generator expressions, yield from and lazy evaluation.",
        explanation: [
            { heading: "1. Generator Expressions", content: "Generator expressions create generators using parentheses instead of square brackets." },
            { heading: "2. Lazy Evaluation", content: "Lazy evaluation calculates values only when they are requested, rather than calculating everything immediately." },
            { heading: "3. yield from", content: "yield from delegates producing values to another iterable or generator." },
            { heading: "4. Generator State", content: "A generator remembers its execution state when paused at yield and resumes from that point when requested." },
            { heading: "5. Generator Advantages", content: "Generators are useful for processing large collections without storing all generated values in memory." }
        ],
        syntax: `squares = (x * x for x in range(5))

def generate():
    yield from [10, 20, 30]`,
        example: `squares = (x * x for x in range(1, 4))

print(next(squares))
print(next(squares))

def numbers():
    yield from [10, 20, 30]

for value in numbers():
    print(value)`,
        output: `1
4
10
20
30`,
        realWorld: "Generators help process large files, database records and streaming data efficiently.",
        keyPoints: [
            "Generator expressions use parentheses.",
            "Generators produce values on demand.",
            "Lazy evaluation delays computation.",
            "yield pauses generator execution.",
            "yield from delegates to another iterable.",
            "Generators can reduce memory usage."
        ],
        practice: [
            {
                question: "Create a generator expression for squares from 1 to 5.",
                code: `squares = (x ** 2 for x in range(1, 6))

for value in squares:
    print(value)`,
                output: `1
4
9
16
25`
            },
            {
                question: "Use yield from to produce three values.",
                code: `def generate():
    yield from [100, 200, 300]

for value in generate():
    print(value)`,
                output: `100
200
300`
            }
        ],
        questions: [
            { question: "Which brackets are used in a generator expression?", options: ["[]", "{}", "()", "<>"], answer: "()", explanation: "Generator expressions use parentheses." },
            { question: "What is lazy evaluation?", options: ["Calculate everything immediately", "Calculate values when needed", "Delete values", "Sort values"], answer: "Calculate values when needed", explanation: "Lazy evaluation produces values only when requested." },
            { question: "What does yield from do?", options: ["Deletes a generator", "Delegates to another iterable", "Stops Python", "Creates a class"], answer: "Delegates to another iterable", explanation: "yield from delegates value production to another iterable or generator." }
        ]
    },
    {
        title: "Context Managers",
        description: "Manage resources safely using with statements and custom context managers.",
        explanation: [
            { heading: "1. What is a Context Manager?", content: "A context manager manages resources and ensures that setup and cleanup operations happen correctly." },
            { heading: "2. The with Statement", content: "The with statement automatically manages resources when entering and leaving a block." },
            { heading: "3. __enter__()", content: "The __enter__() method runs when execution enters a with block." },
            { heading: "4. __exit__()", content: "The __exit__() method runs when execution leaves the with block, including when an exception occurs." },
            { heading: "5. contextlib", content: "The contextlib module provides utilities such as contextmanager to create context managers using generators." }
        ],
        syntax: `with open("file.txt", "r") as file:
    content = file.read()

class MyContext:
    def __enter__(self):
        return self

    def __exit__(self, exc_type, exc, tb):
        pass`,
        example: `class MyContext:
    def __enter__(self):
        print("Entering context")
        return self

    def __exit__(self, exc_type, exc, tb):
        print("Leaving context")

with MyContext():
    print("Inside context")`,
        output: `Entering context
Inside context
Leaving context`,
        realWorld: "Context managers safely manage files, database connections and locks in applications.",
        keyPoints: [
            "Context managers manage resources.",
            "with starts a context-managed block.",
            "__enter__() runs when entering.",
            "__exit__() runs when leaving.",
            "Cleanup happens even when exceptions occur.",
            "contextlib helps create context managers."
        ],
        practice: [
            {
                question: "Create a context manager using a class.",
                code: `class Demo:
    def __enter__(self):
        print("Start")
        return self

    def __exit__(self, *args):
        print("End")

with Demo():
    print("Working")`,
                output: `Start
Working
End`
            },
            {
                question: "Use contextlib.contextmanager.",
                code: `from contextlib import contextmanager

@contextmanager
def demo():
    print("Start")
    yield
    print("End")

with demo():
    print("Inside")`,
                output: `Start
Inside
End`
            }
        ],
        questions: [
            { question: "Which statement is commonly used with context managers?", options: ["if", "with", "switch", "break"], answer: "with", explanation: "The with statement manages entry and exit from a context." },
            { question: "Which method runs when entering a context?", options: ["__init__", "__enter__", "__exit__", "__start__"], answer: "__enter__", explanation: "__enter__() is called when entering the with block." },
            { question: "Which method runs when leaving a context?", options: ["__exit__", "__enter__", "__main__", "__stop__"], answer: "__exit__", explanation: "__exit__() performs cleanup when leaving the context." }
        ]
    },
    {
        title: "Advanced OOP Concepts",
        description: "Learn abstraction, polymorphism, method overriding, class methods and static methods.",
        explanation: [
            { heading: "1. Abstraction", content: "Abstraction hides implementation details and exposes only essential functionality. Python supports abstract classes through the abc module." },
            { heading: "2. Polymorphism", content: "Polymorphism allows different objects to respond to the same method call in different ways." },
            { heading: "3. Method Overriding", content: "A child class can redefine a method inherited from its parent class." },
            { heading: "4. Class Methods", content: "A class method receives the class as its first argument, conventionally named cls. It uses the @classmethod decorator." },
            { heading: "5. Static Methods", content: "A static method does not automatically receive self or cls. It uses the @staticmethod decorator." },
            { heading: "6. super()", content: "super() provides access to methods from a parent class, commonly used in inheritance." }
        ],
        syntax: `class Example:
    @classmethod
    def class_method(cls):
        pass

    @staticmethod
    def static_method():
        pass`,
        example: `class Animal:
    def speak(self):
        print("Animal sound")

class Dog(Animal):
    def speak(self):
        print("Dog barks")

class Calculator:
    @staticmethod
    def add(a, b):
        return a + b

dog = Dog()
dog.speak()

print(Calculator.add(10, 20))`,
        output: `Dog barks
30`,
        realWorld: "Advanced OOP is used to design reusable application architectures, payment systems and enterprise software.",
        keyPoints: [
            "Abstraction hides implementation details.",
            "Polymorphism supports different behaviors.",
            "Method overriding changes inherited behavior.",
            "@classmethod receives cls.",
            "@staticmethod does not receive self or cls automatically.",
            "super() accesses parent class functionality."
        ],
        practice: [
            {
                question: "Demonstrate method overriding.",
                code: `class Parent:
    def show(self):
        print("Parent")

class Child(Parent):
    def show(self):
        print("Child")

obj = Child()
obj.show()`,
                output: "Child"
            },
            {
                question: "Create a static method to multiply two numbers.",
                code: `class Calculator:
    @staticmethod
    def multiply(a, b):
        return a * b

print(Calculator.multiply(5, 4))`,
                output: "20"
            }
        ],
        questions: [
            { question: "Which decorator creates a class method?", options: ["@staticmethod", "@classmethod", "@property", "@abstractmethod"], answer: "@classmethod", explanation: "@classmethod makes the class the first argument." },
            { question: "Which function accesses parent class functionality?", options: ["parent()", "super()", "base()", "self()"], answer: "super()", explanation: "super() provides access to parent class methods." },
            { question: "What is method overriding?", options: ["Deleting a method", "Redefining a parent method in a child class", "Creating a variable", "Importing a module"], answer: "Redefining a parent method in a child class", explanation: "Method overriding allows a child class to provide its own implementation." }
        ]
    },
    {
        title: "Regular Expressions",
        description: "Search, match, validate and manipulate text using Python regular expressions.",
        explanation: [
            { heading: "1. What is a Regular Expression?", content: "A regular expression is a pattern used to search and manipulate text." },
            { heading: "2. re Module", content: "Python provides the re module for working with regular expressions." },
            { heading: "3. Common Patterns", content: "\\\\d matches digits, \\\\w matches word characters and \\\\s matches whitespace." },
            { heading: "4. search() and match()", content: "search() finds a match anywhere in a string. match() checks for a match at the beginning." },
            { heading: "5. findall() and sub()", content: "findall() returns all matching occurrences. sub() replaces matching text." },
            { heading: "6. Pattern Validation", content: "Regular expressions can validate formats such as phone numbers and email-like text, but complete email validation may require additional checks." }
        ],
        syntax: `import re

re.search(pattern, text)
re.findall(pattern, text)
re.sub(pattern, replacement, text)`,
        example: `import re

text = "Python 123 Django 456"

numbers = re.findall(r"\\d+", text)
words = re.findall(r"\\w+", text)
updated = re.sub(r"\\d+", "NUMBER", text)

print(numbers)
print(words)
print(updated)`,
        output: `['123', '456']
['Python', '123', 'Django', '456']
Python NUMBER Django NUMBER`,
        realWorld: "Regular expressions help validate user input, extract information from documents and search logs.",
        keyPoints: [
            "re is Python's regular expression module.",
            "\\\\d matches digits.",
            "\\\\w matches word characters.",
            "\\\\s matches whitespace.",
            "search() finds a match anywhere.",
            "findall() returns all matches.",
            "sub() replaces matching text."
        ],
        practice: [
            {
                question: "Extract all numbers from a string.",
                code: `import re

text = "Order 123 and Order 456"
print(re.findall(r"\\d+", text))`,
                output: "['123', '456']"
            },
            {
                question: "Replace all digits with a star.",
                code: `import re

text = "Python123"
print(re.sub(r"\\d", "*", text))`,
                output: "Python***"
            }
        ],
        questions: [
            { question: "Which module supports regular expressions?", options: ["math", "re", "os", "json"], answer: "re", explanation: "Python's re module provides regular expression functionality." },
            { question: "Which pattern matches digits?", options: ["\\\\w", "\\\\s", "\\\\d", "\\\\a"], answer: "\\\\d", explanation: "\\\\d matches digit characters." },
            { question: "Which function returns all matches?", options: ["findall()", "replace()", "matchall()", "splitall()"], answer: "findall()", explanation: "findall() returns all non-overlapping matches." }
        ]
    },
    {
        title: "Multithreading and Multiprocessing",
        description: "Understand concurrent execution using threads and processes.",
        explanation: [
            { heading: "1. What is Concurrency?", content: "Concurrency allows multiple tasks to make progress during overlapping periods of time." },
            { heading: "2. Multithreading", content: "Multithreading runs multiple threads within one process. It is useful for I/O-bound tasks such as network requests." },
            { heading: "3. Multiprocessing", content: "Multiprocessing uses separate processes. It can use multiple CPU cores for CPU-bound tasks." },
            { heading: "4. Thread Class", content: "Python's threading module provides Thread to create and manage threads." },
            { heading: "5. Process Class", content: "Python's multiprocessing module provides Process to create separate processes." },
            { heading: "6. GIL", content: "In standard CPython builds, the Global Interpreter Lock (GIL) limits simultaneous execution of Python bytecode by threads. Multiprocessing can help with CPU-bound workloads." }
        ],
        syntax: `from threading import Thread
from multiprocessing import Process

thread = Thread(target=function)
thread.start()
thread.join()`,
        example: `from threading import Thread

def task():
    print("Task is running")

t1 = Thread(target=task)
t2 = Thread(target=task)

t1.start()
t2.start()

t1.join()
t2.join()

print("All tasks completed")`,
        output: `Task is running
Task is running
All tasks completed`,
        realWorld: "Threads help web applications handle I/O tasks, while processes can help with CPU-intensive data processing.",
        keyPoints: [
            "Concurrency allows overlapping task execution.",
            "Threads share memory within a process.",
            "Processes have separate memory spaces.",
            "threading is useful for I/O-bound work.",
            "multiprocessing can help CPU-bound work.",
            "start() starts a thread or process.",
            "join() waits for completion."
        ],
        practice: [
            {
                question: "Create and start a thread.",
                code: `from threading import Thread

def greet():
    print("Hello from thread")

t = Thread(target=greet)
t.start()
t.join()`,
                output: "Hello from thread"
            },
            {
                question: "Create a separate process.",
                code: `from multiprocessing import Process

def task():
    print("Process running")

if __name__ == "__main__":
    p = Process(target=task)
    p.start()
    p.join()`,
                output: "Process running"
            }
        ],
        questions: [
            { question: "Which module provides Thread?", options: ["multiprocessing", "threading", "random", "re"], answer: "threading", explanation: "The threading module provides thread support." },
            { question: "Which approach uses separate processes?", options: ["Multithreading", "Multiprocessing", "Decorators", "Generators"], answer: "Multiprocessing", explanation: "Multiprocessing runs tasks in separate processes." },
            { question: "What does join() do?", options: ["Starts a task", "Waits for completion", "Deletes a thread", "Creates a class"], answer: "Waits for completion", explanation: "join() waits for the thread or process to finish." }
        ]
    },
    {
        title: "Working with APIs and JSON",
        description: "Understand API communication and JSON data handling in Python.",
        explanation: [
            { heading: "1. What is an API?", content: "An API allows different software applications to communicate and exchange information." },
            { heading: "2. HTTP Requests", content: "Applications use HTTP methods such as GET to retrieve information and POST to submit information." },
            { heading: "3. JSON", content: "JSON is a lightweight data format commonly used for exchanging information between frontend and backend applications." },
            { heading: "4. json Module", content: "Python's json module provides dumps() and loads() to convert between Python objects and JSON strings." },
            { heading: "5. API Responses", content: "An API response contains information such as a status code and response data. Applications should handle errors and timeouts." },
            { heading: "6. requests Library", content: "The third-party requests library can send HTTP requests. Install it using pip install requests." }
        ],
        syntax: `import json

json_text = json.dumps(data)
python_data = json.loads(json_text)

# requests library
response = requests.get(url, timeout=10)`,
        example: `import json

student = {
    "name": "Basha",
    "course": "Python",
    "score": 95
}

json_text = json.dumps(student)
print(json_text)

python_data = json.loads(json_text)
print(python_data["name"])
print(python_data["score"])`,
        output: `{"name": "Basha", "course": "Python", "score": 95}
Basha
95`,
        realWorld: "Frontend applications communicate with Django REST APIs using JSON to register users, retrieve data and save quiz results.",
        keyPoints: [
            "APIs allow applications to communicate.",
            "GET retrieves information.",
            "POST submits information.",
            "JSON is a common data exchange format.",
            "json.dumps() converts Python data to JSON text.",
            "json.loads() converts JSON text to Python data.",
            "Handle API errors and request timeouts."
        ],
        practice: [
            {
                question: "Convert a Python dictionary into JSON text.",
                code: `import json

student = {"name": "Ravi", "age": 22}

result = json.dumps(student)
print(result)`,
                output: `{"name": "Ravi", "age": 22}`
            },
            {
                question: "Convert JSON text into a Python dictionary.",
                code: `import json

data = '{"name": "Ravi", "age": 22}'

student = json.loads(data)
print(student["name"])`,
                output: "Ravi"
            }
        ],
        questions: [
            { question: "Which HTTP method commonly retrieves data?", options: ["POST", "GET", "DELETE", "PATCH"], answer: "GET", explanation: "GET is commonly used to retrieve resources." },
            { question: "Which function converts Python data into a JSON string?", options: ["json.loads()", "json.dumps()", "json.read()", "json.convert()"], answer: "json.dumps()", explanation: "dumps() serializes Python data into JSON text." },
            { question: "Which function parses JSON text into Python data?", options: ["json.loads()", "json.dumps()", "json.write()", "json.parsefile()"], answer: "json.loads()", explanation: "loads() parses a JSON string into a Python object." }
        ]
    },
    {
        title: "Python Best Practices and Optimization",
        description: "Write clean, maintainable and efficient Python programs.",
        explanation: [
            { heading: "1. Clean Code", content: "Clean code is easy to read, understand, test and maintain. Use meaningful variable and function names." },
            { heading: "2. PEP 8", content: "PEP 8 is Python's style guide. It recommends consistent formatting, indentation and naming conventions." },
            { heading: "3. Code Reusability", content: "Functions and modules help avoid duplicated code and make applications easier to maintain." },
            { heading: "4. List vs Generator", content: "Lists store their elements in memory, while generators produce values on demand." },
            { heading: "5. Profiling", content: "Profiling helps identify which parts of a program consume the most execution time." },
            { heading: "6. Testing and Documentation", content: "Write tests to verify behavior and docstrings to explain what functions and classes do." }
        ],
        syntax: `def calculate_total(price, quantity):
    """Calculate the total price."""
    return price * quantity

if __name__ == "__main__":
    print(calculate_total(100, 2))`,
        example: `def calculate_total(price, quantity):
    """Calculate the total cost."""
    if price < 0 or quantity < 0:
        raise ValueError("Values cannot be negative")

    return price * quantity

if __name__ == "__main__":
    total = calculate_total(100, 3)
    print("Total:", total)`,
        output: `Total: 300`,
        realWorld: "Professional software teams use clean code, testing and optimization to build reliable applications that are easier to maintain.",
        keyPoints: [
            "Write readable and maintainable code.",
            "Follow PEP 8 conventions.",
            "Use meaningful variable names.",
            "Avoid unnecessary code duplication.",
            "Use generators for on-demand processing.",
            "Profile before optimizing.",
            "Write tests and documentation."
        ],
        practice: [
            {
                question: "Write a reusable function to calculate a square.",
                code: `def square(number):
    """Return the square of a number."""
    return number ** 2

print(square(5))`,
                output: "25"
            },
            {
                question: "Handle invalid input using a ValueError.",
                code: `def check_age(age):
    if age < 0:
        raise ValueError("Age cannot be negative")
    return age

print(check_age(22))`,
                output: "22"
            }
        ],
        questions: [
            { question: "What is PEP 8?", options: ["A database", "Python style guide", "A web framework", "A compiler"], answer: "Python style guide", explanation: "PEP 8 describes recommended Python coding style." },
            { question: "Why is code profiling useful?", options: ["To find performance bottlenecks", "To delete functions", "To create databases", "To install Python"], answer: "To find performance bottlenecks", explanation: "Profiling identifies where a program spends its execution time." },
            { question: "What is the purpose of a docstring?", options: ["Delete variables", "Document code", "Start a thread", "Import a module"], answer: "Document code", explanation: "Docstrings explain the purpose and usage of functions, classes and modules." }
        ]
    }
];

function PythonAdvanced() {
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

    // Load Advanced course progress
    useEffect(() => {
        let isMounted = true;

        const fetchProgress = async () => {
            try {
                const token = localStorage.getItem("accessToken");

                if (!token) return;

                const response = await API.get("learning/progress/", {
                    params: {
                        subject: "Python",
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
                            /^python-advanced-(\d+)$/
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
                    level: "Advanced",
                    topic_key: `python-advanced-${topicIndex + 1}`,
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
                "Error saving Advanced progress:",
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

                <button onClick={() => navigate("/learning/python")}>
                    Back to Python Course
                </button>
            </nav>

            <div className="beginner-header">
                <div>
                    <span className="beginner-tag">
                        PYTHON LEARNING PATH
                    </span>

                    <h1>Python Advanced Course 🐍</h1>

                    <p>
                        Master advanced Python concepts with practical examples and real-world applications.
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

                        <p>Take the Python Advanced assessment.</p>

                        <button
                            onClick={() =>
                                navigate("/learning/python/advanced/quiz")
                            }
                        >
                            Start Advanced Quiz
                        </button>

                        <button
                            onClick={() =>
                                navigate("/learning/python/advanced/editor")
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

export default PythonAdvanced;
