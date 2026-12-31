
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const topics = [
    {
        title: "Advanced Collections",
        description: "Work with Java Collections Framework and choose suitable data structures.",
        explanation: [
            { heading: "1. What is the Collections Framework?", content: "The Java Collections Framework provides interfaces and classes to store and manipulate groups of objects. Important interfaces include List, Set, Queue and Map." },
            { heading: "2. HashSet", content: "HashSet stores unique elements and does not guarantee insertion order. It is useful when duplicate values must be avoided." },
            { heading: "3. HashMap", content: "HashMap stores data as key-value pairs. Keys must be unique, while values can be duplicated. It does not guarantee iteration order." },
            { heading: "4. TreeSet and TreeMap", content: "TreeSet stores unique elements in sorted order. TreeMap stores key-value pairs sorted by keys." },
            { heading: "5. LinkedList", content: "LinkedList implements List and Deque. It supports operations at both ends and can be used as a queue or deque." },
            { heading: "6. Choosing a Collection", content: "Use ArrayList for indexed access, HashSet for unique elements, HashMap for key-value lookup, and PriorityQueue when elements must be processed according to priority." }
        ],
        syntax: `import java.util.*;

HashSet<String> names = new HashSet<>();
names.add("Basha");
names.add("Ravi");

HashMap<Integer, String> students = new HashMap<>();
students.put(1, "Basha");
students.put(2, "Ravi");

TreeSet<Integer> numbers = new TreeSet<>();`,
        example: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        HashSet<String> names = new HashSet<>();
        names.add("Java");
        names.add("Python");
        names.add("Java");

        System.out.println("Set: " + names.size());

        HashMap<Integer, String> students = new HashMap<>();
        students.put(1, "Basha");
        students.put(2, "Ravi");

        System.out.println(students.get(1));

        TreeSet<Integer> numbers = new TreeSet<>();
        numbers.add(30);
        numbers.add(10);
        numbers.add(20);

        System.out.println(numbers);
    }
}`,
        output: `Set: 2
Basha
[10, 20, 30]`,
        realWorld: "Student management systems use HashMap to find students by ID, HashSet to avoid duplicate registrations, and TreeSet to display sorted values.",
        keyPoints: [
            "Collections store and manage groups of objects.",
            "List allows duplicate elements.",
            "Set stores unique elements.",
            "HashSet does not guarantee insertion order.",
            "HashMap stores key-value pairs.",
            "TreeSet stores sorted unique elements.",
            "TreeMap sorts entries by keys.",
            "Choose a collection based on the required operation."
        ],
        practice: [
            {
                question: "Use HashSet to remove duplicate numbers.",
                code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        HashSet<Integer> numbers = new HashSet<>();

        numbers.add(10);
        numbers.add(20);
        numbers.add(10);
        numbers.add(30);

        System.out.println(numbers.size());
    }
}`,
                output: "3"
            },
            {
                question: "Use HashMap to store and retrieve an employee name.",
                code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        HashMap<Integer, String> employees = new HashMap<>();

        employees.put(101, "Basha");
        employees.put(102, "Ravi");

        System.out.println(employees.get(101));
    }
}`,
                output: "Basha"
            }
        ],
        questions: [
            { question: "Which collection stores unique elements?", options: ["ArrayList", "HashSet", "LinkedList", "Vector"], answer: "HashSet", explanation: "HashSet does not allow duplicate elements." },
            { question: "Which collection stores key-value pairs?", options: ["HashMap", "HashSet", "ArrayList", "TreeSet"], answer: "HashMap", explanation: "HashMap stores values associated with unique keys." },
            { question: "Which collection maintains elements in sorted order?", options: ["HashSet", "ArrayList", "TreeSet", "HashMap"], answer: "TreeSet", explanation: "TreeSet stores unique elements according to their natural ordering or a supplied comparator." }
        ]
    },
    {
        title: "Generics",
        description: "Write reusable and type-safe classes, interfaces and methods using generics.",
        explanation: [
            { heading: "1. What are Generics?", content: "Generics allow classes, interfaces and methods to work with different data types while providing compile-time type safety." },
            { heading: "2. Generic Classes", content: "A generic class declares a type parameter, commonly represented by T. The type is supplied when an object is created." },
            { heading: "3. Generic Methods", content: "A generic method declares its own type parameter before its return type. It can work with different types of arguments." },
            { heading: "4. Multiple Type Parameters", content: "A generic class or method can use multiple type parameters such as K and V for key-value structures." },
            { heading: "5. Bounded Types", content: "A bounded type parameter restricts the types that can be used. For example, T extends Number allows Number and its subclasses." },
            { heading: "6. Wildcards", content: "The wildcard symbol ? represents an unknown type. Upper-bounded wildcards use extends, while lower-bounded wildcards use super." }
        ],
        syntax: `class Box<T> {
    private T value;

    void set(T value) {
        this.value = value;
    }

    T get() {
        return value;
    }
}

Box<String> box = new Box<>();
box.set("Java");`,
        example: `class Box<T> {
    private T value;

    void set(T value) {
        this.value = value;
    }

    T get() {
        return value;
    }
}

public class Main {
    public static void main(String[] args) {
        Box<String> textBox = new Box<>();
        textBox.set("Java");

        Box<Integer> numberBox = new Box<>();
        numberBox.set(100);

        System.out.println(textBox.get());
        System.out.println(numberBox.get());
    }
}`,
        output: `Java
100`,
        realWorld: "A reusable repository class can use generics to handle Student, Employee or Product objects without creating a separate repository implementation for every type.",
        keyPoints: [
            "Generics provide compile-time type safety.",
            "T is commonly used as a type parameter.",
            "Generic classes support different data types.",
            "Generic methods declare their own type parameters.",
            "K and V are commonly used for key and value.",
            "Bounded types restrict permitted types.",
            "? represents an unknown type.",
            "Generics reduce unnecessary type casting."
        ],
        practice: [
            {
                question: "Create a generic class that stores and displays a value.",
                code: `class Storage<T> {
    T value;

    Storage(T value) {
        this.value = value;
    }

    void display() {
        System.out.println(value);
    }
}

public class Main {
    public static void main(String[] args) {
        Storage<Integer> item = new Storage<>(500);
        item.display();
    }
}`,
                output: "500"
            },
            {
                question: "Create a generic method that displays any value.",
                code: `public class Main {
    static <T> void display(T value) {
        System.out.println(value);
    }

    public static void main(String[] args) {
        display("Java");
        display(100);
    }
}`,
                output: `Java
100`
            }
        ],
        questions: [
            { question: "Which symbol is commonly used as a generic type parameter?", options: ["T", "?", "#", "&"], answer: "T", explanation: "T is a conventional name for a generic type parameter." },
            { question: "What is a major benefit of generics?", options: ["Slower execution", "Compile-time type safety", "No classes needed", "Automatic database connection"], answer: "Compile-time type safety", explanation: "Generics help detect incompatible types during compilation." },
            { question: "Which symbol represents an unknown generic type?", options: ["T", "K", "?", "V"], answer: "?", explanation: "The wildcard ? represents an unknown type in generic declarations." }
        ]
    },
    {
        title: "Lambda Expressions",
        description: "Write concise functional code using lambda expressions and functional interfaces.",
        explanation: [
            { heading: "1. What is a Lambda Expression?", content: "A lambda expression is a concise way to represent an implementation of a functional interface. It was introduced in Java 8." },
            { heading: "2. Lambda Syntax", content: "A lambda uses parameters, the arrow operator -> and an expression or block of statements." },
            { heading: "3. Functional Interface", content: "A functional interface has exactly one abstract method. It can be implemented using a lambda expression." },
            { heading: "4. Predicate", content: "Predicate represents a function that accepts an input and returns a boolean. It is useful for testing conditions." },
            { heading: "5. Consumer and Supplier", content: "Consumer accepts an input and returns no result. Supplier provides a value without accepting an input." },
            { heading: "6. Function", content: "Function accepts one input and produces one output. These functional interfaces are available in java.util.function." }
        ],
        syntax: `// Lambda expression
(a, b) -> a + b

// Functional interface
interface Greeting {
    void sayHello();
}

Greeting g = () -> System.out.println("Hello");`,
        example: `import java.util.function.*;

public class Main {
    public static void main(String[] args) {
        Greeting greeting = () ->
            System.out.println("Hello Java");

        greeting.sayHello();

        Predicate<Integer> isEven =
            number -> number % 2 == 0;

        System.out.println(isEven.test(10));

        Function<Integer, Integer> square =
            number -> number * number;

        System.out.println(square.apply(5));
    }
}

interface Greeting {
    void sayHello();
}`,
        output: `Hello Java
true
25`,
        realWorld: "Lambda expressions make it easier to filter student records, process transactions and define reusable behavior in business applications.",
        keyPoints: [
            "Lambda expressions were introduced in Java 8.",
            "The arrow operator is ->.",
            "Lambdas implement functional interfaces.",
            "A functional interface has one abstract method.",
            "Predicate returns a boolean.",
            "Consumer accepts input and returns no result.",
            "Supplier provides a value.",
            "Function transforms an input into an output."
        ],
        practice: [
            {
                question: "Use a lambda expression to print a greeting.",
                code: `interface Message {
    void show();
}

public class Main {
    public static void main(String[] args) {
        Message message = () ->
            System.out.println("Welcome to Java");

        message.show();
    }
}`,
                output: "Welcome to Java"
            },
            {
                question: "Use Predicate to check whether a number is positive.",
                code: `import java.util.function.Predicate;

public class Main {
    public static void main(String[] args) {
        Predicate<Integer> positive =
            number -> number > 0;

        System.out.println(positive.test(10));
    }
}`,
                output: "true"
            }
        ],
        questions: [
            { question: "Which operator is used in lambda expressions?", options: ["=>", "->", "::", "=="], answer: "->", explanation: "The arrow operator separates lambda parameters from the expression or body." },
            { question: "How many abstract methods does a functional interface have?", options: ["Zero", "Exactly one", "Two", "Unlimited"], answer: "Exactly one", explanation: "A functional interface has exactly one abstract method." },
            { question: "Which functional interface returns a boolean result?", options: ["Consumer", "Supplier", "Predicate", "Runnable"], answer: "Predicate", explanation: "Predicate<T> tests a condition and returns a boolean." }
        ]
    },
    {
        title: "Stream API",
        description: "Process collections efficiently using filtering, mapping, sorting and reduction.",
        explanation: [
            { heading: "1. What is Stream API?", content: "The Stream API processes sequences of data from sources such as collections. It supports functional-style operations." },
            { heading: "2. Creating Streams", content: "Streams can be created from collections using stream(), from arrays using Arrays.stream(), or using Stream.of()." },
            { heading: "3. filter()", content: "filter() selects elements that satisfy a condition. It uses a Predicate and returns another stream." },
            { heading: "4. map()", content: "map() transforms each stream element into another value. For example, it can convert names to uppercase." },
            { heading: "5. Sorting and Distinct", content: "sorted() arranges elements according to their natural order or a comparator. distinct() removes duplicate elements." },
            { heading: "6. Terminal Operations", content: "forEach(), collect(), count() and reduce() are terminal operations. A terminal operation produces a result or side effect and consumes the stream." },
            { heading: "7. Lazy Evaluation", content: "Intermediate operations are generally lazy. They execute when a terminal operation is invoked." }
        ],
        syntax: `numbers.stream()
    .filter(n -> n > 10)
    .map(n -> n * 2)
    .forEach(System.out::println);

long count = numbers.stream().count();`,
        example: `import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> numbers =
            Arrays.asList(10, 20, 30, 40, 50);

        List<Integer> result = numbers.stream()
            .filter(n -> n >= 30)
            .map(n -> n * 2)
            .collect(Collectors.toList());

        System.out.println(result);

        long count = numbers.stream()
            .filter(n -> n > 20)
            .count();

        System.out.println(count);
    }
}`,
        output: `[60, 80, 100]
3`,
        realWorld: "An employee application can use streams to filter employees by salary, convert records into reports and calculate average salaries.",
        keyPoints: [
            "Stream API was introduced in Java 8.",
            "stream() creates a stream from a collection.",
            "filter() selects matching elements.",
            "map() transforms elements.",
            "sorted() sorts elements.",
            "distinct() removes duplicates.",
            "collect() gathers results.",
            "Terminal operations consume a stream."
        ],
        practice: [
            {
                question: "Filter and display numbers greater than 10.",
                code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> numbers =
            Arrays.asList(5, 10, 15, 20);

        numbers.stream()
            .filter(n -> n > 10)
            .forEach(System.out::println);
    }
}`,
                output: `15
20`
            },
            {
                question: "Convert names into uppercase using map().",
                code: `import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        List<String> names =
            Arrays.asList("java", "python");

        List<String> result = names.stream()
            .map(String::toUpperCase)
            .collect(Collectors.toList());

        System.out.println(result);
    }
}`,
                output: "[JAVA, PYTHON]"
            }
        ],
        questions: [
            { question: "Which Stream method filters elements based on a condition?", options: ["map()", "filter()", "count()", "sorted()"], answer: "filter()", explanation: "filter() retains elements that satisfy a supplied condition." },
            { question: "Which method transforms stream elements?", options: ["map()", "count()", "distinct()", "forEach()"], answer: "map()", explanation: "map() applies a transformation to each element." },
            { question: "Which operation is terminal?", options: ["filter()", "map()", "sorted()", "collect()"], answer: "collect()", explanation: "collect() is a terminal operation that gathers stream results." }
        ]
    },
    {
        title: "Multithreading",
        description: "Execute multiple threads and understand thread lifecycle and synchronization basics.",
        explanation: [
            { heading: "1. What is a Thread?", content: "A thread is a lightweight unit of execution within a process. A Java application can use multiple threads to perform tasks concurrently." },
            { heading: "2. Creating Threads", content: "Threads can be created by extending the Thread class or implementing the Runnable interface. Runnable is often preferred because it separates the task from the thread." },
            { heading: "3. start() and run()", content: "start() schedules a new thread and causes its run() method to execute. Calling run() directly is an ordinary method call and does not start a new thread." },
            { heading: "4. Thread Sleep", content: "Thread.sleep() pauses the currently executing thread for a specified duration. It can throw InterruptedException." },
            { heading: "5. Thread Join", content: "join() makes the current thread wait until another thread finishes." },
            { heading: "6. Thread Synchronization", content: "Synchronization controls access to shared mutable data so that only one thread at a time executes a protected synchronized section for the same monitor." },
            { heading: "7. Thread Safety", content: "Thread-safe code behaves correctly when accessed by multiple threads. Synchronization and concurrent utilities can help protect shared state." }
        ],
        syntax: `class MyTask implements Runnable {
    public void run() {
        System.out.println("Thread running");
    }
}

Thread thread = new Thread(new MyTask());
thread.start();`,
        example: `class MyTask implements Runnable {
    public void run() {
        System.out.println(
            Thread.currentThread().getName()
            + " is running"
        );
    }
}

public class Main {
    public static void main(String[] args) {
        Thread t1 = new Thread(new MyTask(), "Thread-1");
        Thread t2 = new Thread(new MyTask(), "Thread-2");

        t1.start();
        t2.start();
    }
}`,
        output: `Thread-1 is running
Thread-2 is running`,
        realWorld: "Web servers use multiple threads to handle requests from different users. Background tasks can process reports while the main application remains responsive.",
        keyPoints: [
            "A thread is a unit of execution.",
            "Java supports multithreading.",
            "Runnable represents a task.",
            "start() starts a new thread.",
            "Calling run() directly does not start a new thread.",
            "sleep() pauses the current thread.",
            "join() waits for another thread to finish.",
            "Synchronization helps protect shared mutable data."
        ],
        practice: [
            {
                question: "Create a thread by implementing Runnable.",
                code: `class Task implements Runnable {
    public void run() {
        System.out.println("Task completed");
    }
}

public class Main {
    public static void main(String[] args) {
        Thread t = new Thread(new Task());
        t.start();
    }
}`,
                output: "Task completed"
            },
            {
                question: "Display the current thread name.",
                code: `public class Main {
    public static void main(String[] args) {
        System.out.println(
            Thread.currentThread().getName()
        );
    }
}`,
                output: "main"
            }
        ],
        questions: [
            { question: "Which method starts a new thread?", options: ["run()", "start()", "execute()", "begin()"], answer: "start()", explanation: "start() schedules a new thread and the JVM invokes its run() method." },
            { question: "Which interface is commonly used to define a thread task?", options: ["Serializable", "Runnable", "Comparable", "Cloneable"], answer: "Runnable", explanation: "Runnable represents a task that can be executed by a thread." },
            { question: "Which method waits for another thread to finish?", options: ["sleep()", "wait()", "join()", "stop()"], answer: "join()", explanation: "join() waits for the target thread to terminate." }
        ]
    },
    {
        title: "Concurrency",
        description: "Manage multiple tasks using executors, locks and concurrent collections.",
        explanation: [
            { heading: "1. What is Concurrency?", content: "Concurrency is the ability to manage multiple tasks during overlapping periods. Tasks may make progress independently, even when they are not executing at the exact same instant." },
            { heading: "2. ExecutorService", content: "ExecutorService manages task execution using a pool of worker threads. It reduces the need to create and manage threads manually." },
            { heading: "3. Callable and Future", content: "Callable represents a task that can return a result and throw checked exceptions. Future represents a result that may become available later." },
            { heading: "4. Synchronization Problems", content: "Race conditions occur when multiple threads access shared data without suitable coordination. Deadlocks occur when threads wait indefinitely for resources held by one another." },
            { heading: "5. Locks", content: "The Lock interface provides explicit locking operations. ReentrantLock is one implementation and supports features such as tryLock()." },
            { heading: "6. Concurrent Collections", content: "ConcurrentHashMap and BlockingQueue are designed for use by multiple threads and provide useful thread-safe operations." },
            { heading: "7. Atomic Variables", content: "AtomicInteger and related classes provide thread-safe atomic operations on individual variables without requiring a synchronized block." }
        ],
        syntax: `ExecutorService executor =
    Executors.newFixedThreadPool(2);

executor.submit(() -> {
    System.out.println("Task running");
});

executor.shutdown();`,
        example: `import java.util.concurrent.*;

public class Main {
    public static void main(String[] args) {
        ExecutorService executor =
            Executors.newFixedThreadPool(2);

        for (int i = 1; i <= 3; i++) {
            int taskNumber = i;

            executor.submit(() -> {
                System.out.println(
                    "Task " + taskNumber + " completed"
                );
            });
        }

        executor.shutdown();
    }
}`,
        output: `Task 1 completed
Task 2 completed
Task 3 completed`,
        realWorld: "Online shopping systems use concurrency to process orders, payments and notifications. Thread pools help manage many tasks efficiently.",
        keyPoints: [
            "Concurrency manages overlapping tasks.",
            "ExecutorService manages task execution.",
            "Thread pools reuse worker threads.",
            "Callable can return a result.",
            "Future represents a pending or completed result.",
            "Race conditions involve unsafe shared data access.",
            "Deadlocks can cause threads to wait indefinitely.",
            "ConcurrentHashMap supports concurrent access."
        ],
        practice: [
            {
                question: "Use ExecutorService to execute a task.",
                code: `import java.util.concurrent.*;

public class Main {
    public static void main(String[] args) {
        ExecutorService executor =
            Executors.newSingleThreadExecutor();

        executor.submit(() ->
            System.out.println("Executor task completed")
        );

        executor.shutdown();
    }
}`,
                output: "Executor task completed"
            },
            {
                question: "Use Callable and Future to calculate a result.",
                code: `import java.util.concurrent.*;

public class Main {
    public static void main(String[] args)
            throws Exception {

        ExecutorService executor =
            Executors.newSingleThreadExecutor();

        Future<Integer> result = executor.submit(
            () -> 10 + 20
        );

        System.out.println(result.get());
        executor.shutdown();
    }
}`,
                output: "30"
            }
        ],
        questions: [
            { question: "Which interface manages a pool of worker threads?", options: ["ExecutorService", "Runnable", "Serializable", "Comparator"], answer: "ExecutorService", explanation: "ExecutorService manages task execution and lifecycle for executor services." },
            { question: "Which interface can return a result from a task?", options: ["Runnable", "Callable", "Thread", "Lock"], answer: "Callable", explanation: "Callable.call() can return a result and throw checked exceptions." },
            { question: "Which class provides a thread-safe integer?", options: ["String", "ArrayList", "AtomicInteger", "HashSet"], answer: "AtomicInteger", explanation: "AtomicInteger provides atomic operations on an integer value." }
        ]
    },
    {
        title: "JDBC",
        description: "Connect Java applications to relational databases and execute SQL queries.",
        explanation: [
            { heading: "1. What is JDBC?", content: "JDBC stands for Java Database Connectivity. It is a Java API used by applications to connect to relational databases and execute SQL statements." },
            { heading: "2. JDBC Driver", content: "A JDBC driver allows a Java application to communicate with a particular database. The database vendor generally provides the driver." },
            { heading: "3. Database Connection", content: "DriverManager.getConnection() can establish a connection using a database URL, username and password." },
            { heading: "4. Statement Types", content: "Statement executes SQL directly. PreparedStatement supports parameterized SQL and helps prevent SQL injection when values are bound correctly. CallableStatement is used for stored procedures." },
            { heading: "5. ResultSet", content: "ResultSet represents data returned by a query. Its next() method moves the cursor to the next row." },
            { heading: "6. CRUD Operations", content: "JDBC can perform Create, Read, Update and Delete operations using SQL statements." },
            { heading: "7. Resource Management", content: "Connections, statements and result sets should be closed after use. try-with-resources automatically closes supported JDBC resources." }
        ],
        syntax: `String url = "jdbc:mysql://localhost:3306/company";

try (Connection con =
        DriverManager.getConnection(url, user, password);
     PreparedStatement ps =
        con.prepareStatement("SELECT * FROM employees")) {

    ResultSet rs = ps.executeQuery();
}`,
        example: `import java.sql.*;

public class Main {
    public static void main(String[] args) {
        String url = "jdbc:mysql://localhost:3306/company";
        String user = "root";
        String password = "your_password";

        String sql = "SELECT emp_id, emp_name FROM employees";

        try (
            Connection con =
                DriverManager.getConnection(url, user, password);
            PreparedStatement ps =
                con.prepareStatement(sql);
            ResultSet rs = ps.executeQuery()
        ) {
            while (rs.next()) {
                System.out.println(
                    rs.getInt("emp_id") + " - " +
                    rs.getString("emp_name")
                );
            }
        } catch (SQLException e) {
            System.out.println("Database error: " + e.getMessage());
        }
    }
}`,
        output: `101 - Basha
102 - Ravi`,
        realWorld: "Library management applications use JDBC or database frameworks to retrieve books, register students, update issue records and store transactions.",
        keyPoints: [
            "JDBC means Java Database Connectivity.",
            "JDBC connects Java applications to databases.",
            "A JDBC driver enables database communication.",
            "DriverManager can create a connection.",
            "PreparedStatement supports parameterized SQL.",
            "ResultSet stores query results.",
            "executeQuery() is commonly used for SELECT.",
            "executeUpdate() is commonly used for INSERT, UPDATE and DELETE.",
            "Use try-with-resources to close JDBC resources."
        ],
        practice: [
            {
                question: "Which JDBC method is commonly used to execute a SELECT query?",
                code: `PreparedStatement ps =
    con.prepareStatement("SELECT * FROM students");

ResultSet rs = ps.executeQuery();`,
                output: "The query returns a ResultSet containing the selected rows. Actual rows depend on the database."
            },
            {
                question: "Which JDBC method is commonly used to insert a record?",
                code: `PreparedStatement ps =
    con.prepareStatement(
        "INSERT INTO students(name) VALUES (?)"
    );

ps.setString(1, "Basha");

int rows = ps.executeUpdate();
System.out.println(rows);`,
                output: "1"
            }
        ],
        questions: [
            { question: "What does JDBC stand for?", options: ["Java Database Connectivity", "Java Data Code", "Joint Database Connection", "Java Driver Control"], answer: "Java Database Connectivity", explanation: "JDBC is the Java API for communicating with relational databases." },
            { question: "Which JDBC object supports parameterized SQL?", options: ["ResultSet", "PreparedStatement", "Connection only", "DriverManager"], answer: "PreparedStatement", explanation: "PreparedStatement supports placeholders and bound parameters." },
            { question: "Which method is commonly used for INSERT, UPDATE and DELETE?", options: ["executeQuery()", "executeUpdate()", "next()", "getConnection()"], answer: "executeUpdate()", explanation: "executeUpdate() returns the number of affected rows for these SQL operations." }
        ]
    },
    {
        title: "Design Patterns",
        description: "Understand reusable software design solutions using common Java design patterns.",
        explanation: [
            { heading: "1. What are Design Patterns?", content: "Design patterns are reusable approaches to commonly occurring software design problems. They are not ready-made code but provide structures for organizing solutions." },
            { heading: "2. Singleton Pattern", content: "Singleton restricts a class to one shared instance. A common implementation uses a private constructor and a static instance." },
            { heading: "3. Factory Pattern", content: "Factory centralizes object creation. Client code requests an object without needing to know every detail of its construction." },
            { heading: "4. Builder Pattern", content: "Builder constructs complex objects step by step. It is useful when an object has many optional properties." },
            { heading: "5. Observer Pattern", content: "Observer defines a one-to-many relationship. When a subject changes, registered observers can be notified." },
            { heading: "6. Strategy Pattern", content: "Strategy defines interchangeable algorithms behind a common interface. The application can choose a strategy at runtime." },
            { heading: "7. Choosing Patterns", content: "Patterns should solve a real design problem. Using unnecessary patterns can make a simple application harder to understand." }
        ],
        syntax: `interface PaymentStrategy {
    void pay(double amount);
}

class UpiPayment implements PaymentStrategy {
    public void pay(double amount) {
        System.out.println("Paid using UPI");
    }
}

class Checkout {
    void process(PaymentStrategy strategy) {
        strategy.pay(1000);
    }
}`,
        example: `interface PaymentStrategy {
    void pay(double amount);
}

class UpiPayment implements PaymentStrategy {
    public void pay(double amount) {
        System.out.println("UPI payment: " + amount);
    }
}

class CardPayment implements PaymentStrategy {
    public void pay(double amount) {
        System.out.println("Card payment: " + amount);
    }
}

public class Main {
    public static void main(String[] args) {
        PaymentStrategy payment = new UpiPayment();
        payment.pay(1000);

        payment = new CardPayment();
        payment.pay(2000);
    }
}`,
        output: `UPI payment: 1000.0
Card payment: 2000.0`,
        realWorld: "An online shopping application can use the Strategy pattern to switch between UPI, card and other payment methods without changing its checkout logic.",
        keyPoints: [
            "Design patterns are reusable design approaches.",
            "Singleton provides a shared single instance.",
            "Factory centralizes object creation.",
            "Builder creates complex objects step by step.",
            "Observer notifies interested objects about changes.",
            "Strategy makes algorithms interchangeable.",
            "Patterns improve organization when used appropriately.",
            "Avoid unnecessary design complexity."
        ],
        practice: [
            {
                question: "Use the Strategy pattern to select a payment method.",
                code: `interface Payment {
    void pay();
}

class Upi implements Payment {
    public void pay() {
        System.out.println("Paid through UPI");
    }
}

public class Main {
    public static void main(String[] args) {
        Payment payment = new Upi();
        payment.pay();
    }
}`,
                output: "Paid through UPI"
            },
            {
                question: "Create a simple factory that returns a greeting.",
                code: `interface Greeting {
    void say();
}

class EnglishGreeting implements Greeting {
    public void say() {
        System.out.println("Hello");
    }
}

class GreetingFactory {
    static Greeting create() {
        return new EnglishGreeting();
    }
}

public class Main {
    public static void main(String[] args) {
        Greeting greeting = GreetingFactory.create();
        greeting.say();
    }
}`,
                output: "Hello"
            }
        ],
        questions: [
            { question: "Which pattern ensures a class has one shared instance?", options: ["Factory", "Observer", "Singleton", "Strategy"], answer: "Singleton", explanation: "Singleton is designed to provide a single shared instance of a class." },
            { question: "Which pattern centralizes object creation?", options: ["Factory", "Observer", "Strategy", "Builder only"], answer: "Factory", explanation: "Factory patterns encapsulate object creation logic." },
            { question: "Which pattern allows interchangeable algorithms?", options: ["Singleton", "Strategy", "Observer", "Adapter"], answer: "Strategy", explanation: "Strategy allows different algorithms to be selected through a common interface." }
        ]
    },
    {
        title: "Java Best Practices",
        description: "Write clean, maintainable, secure and efficient Java applications.",
        explanation: [
            { heading: "1. Meaningful Naming", content: "Use meaningful names for classes, methods and variables. Java convention uses PascalCase for class names and camelCase for methods and variables." },
            { heading: "2. Encapsulation", content: "Keep fields private when possible and expose controlled operations through methods. Validate input before modifying object state." },
            { heading: "3. Exception Handling", content: "Catch exceptions you can meaningfully handle. Avoid empty catch blocks and avoid using exceptions as normal program control flow." },
            { heading: "4. Resource Management", content: "Use try-with-resources for files, database connections and other AutoCloseable resources so they are closed reliably." },
            { heading: "5. Collections and Performance", content: "Choose suitable data structures, avoid unnecessary object creation and use StringBuilder when repeatedly building strings in a loop." },
            { heading: "6. Immutability", content: "Immutable objects cannot change their state after construction. They are easier to reason about and can be useful in concurrent programs." },
            { heading: "7. Testing and Documentation", content: "Write tests for important behavior, document public APIs and keep methods focused on a clear responsibility." },
            { heading: "8. Secure Coding", content: "Validate untrusted input, use PreparedStatement for SQL parameters, protect credentials and avoid exposing sensitive information in logs." }
        ],
        syntax: `// Meaningful naming
class StudentService {
    private String studentName;

    public String getStudentName() {
        return studentName;
    }
}

// Use StringBuilder for repeated changes
StringBuilder message = new StringBuilder();
message.append("Hello");
message.append(" Java");`,
        example: `import java.util.*;

class Student {
    private final String name;
    private final int marks;

    Student(String name, int marks) {
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException("Name is required");
        }

        if (marks < 0 || marks > 100) {
            throw new IllegalArgumentException("Invalid marks");
        }

        this.name = name;
        this.marks = marks;
    }

    public String getName() {
        return name;
    }

    public int getMarks() {
        return marks;
    }
}

public class Main {
    public static void main(String[] args) {
        List<Student> students = new ArrayList<>();

        students.add(new Student("Basha", 90));

        for (Student student : students) {
            System.out.println(student.getName());
            System.out.println(student.getMarks());
        }
    }
}`,
        output: `Basha
90`,
        realWorld: "Professional software teams use naming conventions, validation, exception handling, testing and secure database access to build applications that are easier to maintain.",
        keyPoints: [
            "Use meaningful class and method names.",
            "Follow Java naming conventions.",
            "Keep fields private when appropriate.",
            "Validate input before processing.",
            "Handle exceptions meaningfully.",
            "Use try-with-resources for resource management.",
            "Choose suitable collections.",
            "Use PreparedStatement for SQL parameters.",
            "Write tests and useful documentation.",
            "Never hardcode production credentials."
        ],
        practice: [
            {
                question: "Validate marks so that they remain between 0 and 100.",
                code: `public class Main {
    static boolean isValidMarks(int marks) {
        return marks >= 0 && marks <= 100;
    }

    public static void main(String[] args) {
        System.out.println(isValidMarks(85));
        System.out.println(isValidMarks(120));
    }
}`,
                output: `true
false`
            },
            {
                question: "Use StringBuilder to combine multiple words.",
                code: `public class Main {
    public static void main(String[] args) {
        StringBuilder text = new StringBuilder();

        text.append("Write ");
        text.append("Clean ");
        text.append("Code");

        System.out.println(text);
    }
}`,
                output: "Write Clean Code"
            }
        ],
        questions: [
            { question: "Which naming style is commonly used for Java class names?", options: ["camelCase", "PascalCase", "UPPERCASE", "lowercase"], answer: "PascalCase", explanation: "Java class names conventionally use PascalCase, such as StudentService." },
            { question: "Which approach helps prevent SQL injection?", options: ["String concatenation", "PreparedStatement", "Hardcoded SQL passwords", "Ignoring input"], answer: "PreparedStatement", explanation: "PreparedStatement binds values as parameters instead of concatenating untrusted input into SQL." },
            { question: "Which feature automatically closes supported resources?", options: ["Inheritance", "Method overloading", "try-with-resources", "Polymorphism"], answer: "try-with-resources", explanation: "try-with-resources closes AutoCloseable resources when the block finishes." }
        ]
    }
];

function JavaAdvanced() {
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

    // Load Java Advanced course progress
    useEffect(() => {
        let isMounted = true;

        const fetchProgress = async () => {
            try {
                const token = localStorage.getItem("accessToken");

                if (!token) return;

                const response = await API.get("learning/progress/", {
                    params: {
                        subject: "Java",
                        level: "Advanced"
                    },
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                if (!isMounted) return;

                const records = Array.isArray(response.data)
                    ? response.data
                    : response.data.results || [];

                const completed = records
                    .filter(item => item.is_completed)
                    .map(item => {
                        const match = (item.topic_key || "").match(
                            /^java-advanced-(\d+)$/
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
                    "Error loading Java Advanced progress:",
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
                    subject: "Java",
                    level: "Advanced",
                    topic_key: `java-advanced-${topicIndex + 1}`,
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
                "Error saving Java Advanced progress:",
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
                    subject: "Java",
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
                "Error saving Java Advanced quiz result:",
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

                <button onClick={() => navigate("/learning/java")}>
                    Back to Java Course
                </button>
            </nav>

            <div className="beginner-header">
                <div>
                    <span className="beginner-tag">
                        JAVA LEARNING PATH
                    </span>

                    <h1>Java Advanced Course ☕</h1>

                    <p>
                        Master advanced Java concepts with practical examples and real-world applications.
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

                        <p>Take the Java Advanced assessment.</p>

                        <button
                            onClick={() =>
                                navigate("/learning/java/advanced/quiz")
                            }
                        >
                            Start Advanced Quiz
                        </button>

                        <button
                            onClick={() =>
                                navigate("/learning/java/advanced/editor")
                            }
                        >
                            Open Java Code Editor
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

export default JavaAdvanced;
