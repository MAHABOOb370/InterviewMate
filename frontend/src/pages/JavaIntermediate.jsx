
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const topics = [
    {
        title: "Strings and String Methods",
        description: "Work with Java strings, common methods, comparisons and StringBuilder.",
        explanation: [
            { heading: "1. What is a String?", content: "A String is an object that represents a sequence of characters. Java strings are immutable, meaning their contents cannot be changed after creation." },
            { heading: "2. Creating Strings", content: "Strings can be created using double quotes, such as String name = \"Java\". Java also allows creating String objects using the new keyword." },
            { heading: "3. String Length and Character Access", content: "length() returns the number of characters. charAt(index) returns the character at a specified zero-based index." },
            { heading: "4. Common String Methods", content: "toUpperCase() converts text to uppercase, toLowerCase() converts it to lowercase, trim() removes surrounding whitespace, and substring() extracts part of a string." },
            { heading: "5. Comparing Strings", content: "equals() compares string contents. equalsIgnoreCase() compares contents without considering letter case. Use compareTo() for lexicographical comparison." },
            { heading: "6. StringBuilder", content: "StringBuilder creates mutable character sequences. It is useful when repeatedly modifying text using append(), insert() and reverse()." }
        ],
        syntax: `String name = "Java";

name.length();
name.charAt(0);
name.toUpperCase();
name.substring(0, 2);
name.equals("Java");

StringBuilder text = new StringBuilder("Hello");
text.append(" World");`,
        example: `public class Main {
    public static void main(String[] args) {
        String language = " Java Programming ";

        System.out.println(language.trim());
        System.out.println(language.toUpperCase());
        System.out.println(language.length());
        System.out.println(language.trim().substring(0, 4));

        StringBuilder message = new StringBuilder("Hello");
        message.append(" Java");

        System.out.println(message);
    }
}`,
        output: `Java Programming
 JAVA PROGRAMMING
18
Java
Hello Java`,
        realWorld: "Registration and login systems use string methods to validate email addresses, compare usernames and format user information.",
        keyPoints: [
            "String is an object in Java.",
            "Strings are immutable.",
            "length() returns the number of characters.",
            "charAt() accesses a character.",
            "equals() compares string contents.",
            "substring() extracts part of a string.",
            "StringBuilder allows mutable text."
        ],
        practice: [
            {
                question: "Convert a string into uppercase.",
                code: `public class Main {
    public static void main(String[] args) {
        String name = "basha";
        System.out.println(name.toUpperCase());
    }
}`,
                output: "BASHA"
            },
            {
                question: "Reverse a string using StringBuilder.",
                code: `public class Main {
    public static void main(String[] args) {
        StringBuilder text = new StringBuilder("Java");
        System.out.println(text.reverse());
    }
}`,
                output: "avaJ"
            }
        ],
        questions: [
            { question: "Which method compares the contents of two strings?", options: ["==", "equals()", "compare()", "same()"], answer: "equals()", explanation: "equals() compares the actual contents of two strings." },
            { question: "Which method returns the number of characters in a string?", options: ["size()", "count()", "length()", "total()"], answer: "length()", explanation: "The length() method returns the number of characters." },
            { question: "Which class allows mutable string operations?", options: ["String", "StringBuilder", "Character", "Scanner"], answer: "StringBuilder", explanation: "StringBuilder allows modifications without creating a new string for every operation." }
        ]
    },
    {
        title: "Arrays and ArrayList",
        description: "Store, access and manage collections of elements using arrays and ArrayList.",
        explanation: [
            { heading: "1. What is an Array?", content: "An array stores multiple values of the same data type in a fixed-size structure. Array indexes start at zero." },
            { heading: "2. Creating Arrays", content: "Declare an array using a data type followed by square brackets. Use new to create an array with a specified size." },
            { heading: "3. Accessing Array Elements", content: "Use an index to access or update an element. The length property gives the number of elements." },
            { heading: "4. Looping Through Arrays", content: "Use a for loop or enhanced for loop to process array elements one by one." },
            { heading: "5. What is ArrayList?", content: "ArrayList is a resizable collection from java.util. Unlike arrays, its size can grow or shrink dynamically." },
            { heading: "6. ArrayList Methods", content: "add() inserts an element, get() accesses an element, set() updates an element, remove() deletes an element and size() returns the number of elements." }
        ],
        syntax: `int[] numbers = {10, 20, 30};

ArrayList<String> names = new ArrayList<>();

names.add("Basha");
names.get(0);
names.set(0, "Ravi");
names.remove(0);`,
        example: `import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        int[] numbers = {10, 20, 30};

        for (int number : numbers) {
            System.out.println(number);
        }

        ArrayList<String> names = new ArrayList<>();
        names.add("Basha");
        names.add("Ravi");

        System.out.println(names);
        System.out.println(names.get(0));
        System.out.println(names.size());
    }
}`,
        output: `10
20
30
[Basha, Ravi]
Basha
2`,
        realWorld: "Student management systems use arrays and ArrayLists to store marks, student names, course registrations and other collections.",
        keyPoints: [
            "Arrays have a fixed size.",
            "Array indexes start at zero.",
            "The length property gives array size.",
            "Enhanced for loops simplify array traversal.",
            "ArrayList is resizable.",
            "add() inserts elements.",
            "get(), set() and remove() manage elements.",
            "size() returns the ArrayList element count."
        ],
        practice: [
            {
                question: "Find the sum of all array elements.",
                code: `public class Main {
    public static void main(String[] args) {
        int[] numbers = {10, 20, 30};
        int sum = 0;

        for (int number : numbers) {
            sum += number;
        }

        System.out.println(sum);
    }
}`,
                output: "60"
            },
            {
                question: "Create an ArrayList and display its elements.",
                code: `import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<String> courses = new ArrayList<>();

        courses.add("Java");
        courses.add("Python");
        courses.add("SQL");

        System.out.println(courses);
    }
}`,
                output: "[Java, Python, SQL]"
            }
        ],
        questions: [
            { question: "What is the starting index of a Java array?", options: ["1", "0", "-1", "2"], answer: "0", explanation: "Java array indexing starts from zero." },
            { question: "Which collection can grow dynamically?", options: ["Array", "ArrayList", "int", "String"], answer: "ArrayList", explanation: "ArrayList can increase or decrease its size dynamically." },
            { question: "Which method returns the number of elements in an ArrayList?", options: ["length", "count()", "size()", "getSize()"], answer: "size()", explanation: "ArrayList uses size() to return the number of stored elements." }
        ]
    },
    {
        title: "Methods and Method Overloading",
        description: "Create reusable methods and understand method parameters, return values and overloading.",
        explanation: [
            { heading: "1. What is a Method?", content: "A method is a block of code that performs a particular task. Methods help organize programs and avoid repeated code." },
            { heading: "2. Method Declaration", content: "A method declaration includes an access modifier, return type, method name and parameters. The method body contains the statements to execute." },
            { heading: "3. Parameters and Arguments", content: "Parameters are variables declared in a method. Arguments are the actual values passed when calling that method." },
            { heading: "4. Return Values", content: "A method can return a value using return. If a method does not return a value, its return type is void." },
            { heading: "5. Method Overloading", content: "Method overloading allows multiple methods in the same class to have the same name with different parameter lists." },
            { heading: "6. Overloading Rules", content: "Overloaded methods must differ in their parameter number, types or order. Changing only the return type is not sufficient." }
        ],
        syntax: `returnType methodName(parameters) {
    // statements
    return value;
}

int add(int a, int b) {
    return a + b;
}`,
        example: `public class Main {

    static int add(int a, int b) {
        return a + b;
    }

    static double add(double a, double b) {
        return a + b;
    }

    static void greet(String name) {
        System.out.println("Hello " + name);
    }

    public static void main(String[] args) {
        System.out.println(add(10, 20));
        System.out.println(add(5.5, 2.5));
        greet("Basha");
    }
}`,
        output: `30
8.0
Hello Basha`,
        realWorld: "Shopping applications can use overloaded methods to calculate prices with or without discounts, taxes or delivery charges.",
        keyPoints: [
            "Methods perform reusable tasks.",
            "A method has a name and return type.",
            "Parameters receive input values.",
            "return sends a result back.",
            "void means no return value.",
            "Method overloading uses the same method name.",
            "Overloaded methods must have different parameter lists."
        ],
        practice: [
            {
                question: "Create a method that returns the square of a number.",
                code: `public class Main {
    static int square(int number) {
        return number * number;
    }

    public static void main(String[] args) {
        System.out.println(square(5));
    }
}`,
                output: "25"
            },
            {
                question: "Overload a method to add two integers and three integers.",
                code: `public class Main {
    static int add(int a, int b) {
        return a + b;
    }

    static int add(int a, int b, int c) {
        return a + b + c;
    }

    public static void main(String[] args) {
        System.out.println(add(10, 20));
        System.out.println(add(10, 20, 30));
    }
}`,
                output: `30
60`
            }
        ],
        questions: [
            { question: "Which keyword sends a value back from a method?", options: ["break", "return", "continue", "static"], answer: "return", explanation: "return sends the result back to the caller." },
            { question: "What is method overloading?", options: ["Deleting methods", "Same method name with different parameters", "Using no methods", "Changing only the return type"], answer: "Same method name with different parameters", explanation: "Overloaded methods share a name but have different parameter lists." },
            { question: "Which return type indicates that a method returns no value?", options: ["null", "int", "void", "empty"], answer: "void", explanation: "void indicates that a method does not return a value." }
        ]
    },
    {
        title: "Constructors and this Keyword",
        description: "Initialize objects using constructors and refer to current objects using this.",
        explanation: [
            { heading: "1. What is a Constructor?", content: "A constructor is a special member of a class used to initialize objects. Its name must match the class name and it has no return type." },
            { heading: "2. Default Constructor", content: "If no constructor is declared, Java provides a default no-argument constructor. Once you declare a constructor, Java does not automatically provide that default constructor." },
            { heading: "3. Parameterized Constructor", content: "A parameterized constructor accepts arguments so that objects can be initialized with different values." },
            { heading: "4. Constructor Overloading", content: "A class can have multiple constructors with different parameter lists. This allows objects to be created in different ways." },
            { heading: "5. What is this?", content: "The this keyword refers to the current object. It is commonly used to distinguish instance variables from parameters with the same name." },
            { heading: "6. Constructor Chaining", content: "this() can call another constructor in the same class. When used, it must be the first statement in that constructor." }
        ],
        syntax: `class Student {
    String name;

    Student(String name) {
        this.name = name;
    }
}`,
        example: `class Student {
    String name;
    int age;

    Student() {
        this("Unknown", 0);
    }

    Student(String name, int age) {
        this.name = name;
        this.age = age;
    }

    void display() {
        System.out.println(name + " - " + age);
    }
}

public class Main {
    public static void main(String[] args) {
        Student s1 = new Student();
        Student s2 = new Student("Basha", 22);

        s1.display();
        s2.display();
    }
}`,
        output: `Unknown - 0
Basha - 22`,
        realWorld: "A student registration application uses constructors to initialize student names, ages, IDs and course details when creating student objects.",
        keyPoints: [
            "A constructor initializes an object.",
            "Constructor name matches the class name.",
            "Constructors have no return type.",
            "Parameterized constructors accept arguments.",
            "Constructor overloading supports different initialization options.",
            "this refers to the current object.",
            "this() calls another constructor in the same class."
        ],
        practice: [
            {
                question: "Create an Employee class with a parameterized constructor.",
                code: `class Employee {
    String name;
    int salary;

    Employee(String name, int salary) {
        this.name = name;
        this.salary = salary;
    }

    void display() {
        System.out.println(name);
        System.out.println(salary);
    }
}

public class Main {
    public static void main(String[] args) {
        Employee e = new Employee("Ravi", 30000);
        e.display();
    }
}`,
                output: `Ravi
30000`
            },
            {
                question: "Use constructor overloading to create two objects.",
                code: `class Product {
    String name;

    Product() {
        name = "Unknown";
    }

    Product(String name) {
        this.name = name;
    }

    void display() {
        System.out.println(name);
    }
}

public class Main {
    public static void main(String[] args) {
        new Product().display();
        new Product("Laptop").display();
    }
}`,
                output: `Unknown
Laptop`
            }
        ],
        questions: [
            { question: "What is the main purpose of a constructor?", options: ["Delete an object", "Initialize an object", "Import a package", "Return a value"], answer: "Initialize an object", explanation: "Constructors initialize an object's state when it is created." },
            { question: "Which keyword refers to the current object?", options: ["super", "static", "this", "new"], answer: "this", explanation: "this refers to the current object." },
            { question: "Does a constructor have a return type?", options: ["Yes, int", "Yes, void", "No", "Yes, String"], answer: "No", explanation: "Constructors do not declare a return type, including void." }
        ]
    },
    {
        title: "Inheritance and super Keyword",
        description: "Reuse parent class features and access parent class constructors and methods.",
        explanation: [
            { heading: "1. What is Inheritance?", content: "Inheritance allows one class to acquire accessible fields and methods from another class. It supports code reuse and class hierarchies." },
            { heading: "2. Parent and Child Classes", content: "The class being inherited from is the parent or superclass. The class that inherits is the child or subclass." },
            { heading: "3. extends Keyword", content: "Java uses extends to create a subclass from a class. A Java class can directly extend only one class." },
            { heading: "4. Types of Inheritance", content: "Java supports single, multilevel and hierarchical class inheritance. Multiple inheritance of classes is not supported, but similar behavior can be achieved through interfaces." },
            { heading: "5. super Keyword", content: "super refers to the immediate parent class. It can access parent methods and fields when accessible, and call a parent constructor." },
            { heading: "6. Constructor Execution", content: "A parent constructor executes before the child constructor. If no explicit constructor call is written, Java inserts a call to the parent's no-argument constructor when available." }
        ],
        syntax: `class Parent {
    void display() {
        System.out.println("Parent");
    }
}

class Child extends Parent {
    void show() {
        super.display();
    }
}`,
        example: `class Animal {
    void eat() {
        System.out.println("Animal eats");
    }
}

class Dog extends Animal {
    void bark() {
        System.out.println("Dog barks");
    }

    void display() {
        super.eat();
        bark();
    }
}

public class Main {
    public static void main(String[] args) {
        Dog dog = new Dog();
        dog.display();
    }
}`,
        output: `Animal eats
Dog barks`,
        realWorld: "A company application can define a common Employee class and extend it into Manager and Developer classes with specialized features.",
        keyPoints: [
            "Inheritance supports code reuse.",
            "extends creates a subclass.",
            "Parent class is also called superclass.",
            "Child class is also called subclass.",
            "Java classes support single class inheritance.",
            "super accesses parent class members.",
            "Parent constructor executes before child constructor."
        ],
        practice: [
            {
                question: "Create a parent class and inherit it in a child class.",
                code: `class Vehicle {
    void start() {
        System.out.println("Vehicle started");
    }
}

class Car extends Vehicle {
    void drive() {
        System.out.println("Car is moving");
    }
}

public class Main {
    public static void main(String[] args) {
        Car car = new Car();
        car.start();
        car.drive();
    }
}`,
                output: `Vehicle started
Car is moving`
            },
            {
                question: "Use super to call a parent class method.",
                code: `class Parent {
    void show() {
        System.out.println("Parent method");
    }
}

class Child extends Parent {
    void show() {
        super.show();
        System.out.println("Child method");
    }
}

public class Main {
    public static void main(String[] args) {
        new Child().show();
    }
}`,
                output: `Parent method
Child method`
            }
        ],
        questions: [
            { question: "Which keyword is used to inherit a class?", options: ["implements", "extends", "inherits", "super"], answer: "extends", explanation: "extends is used when one class inherits another class." },
            { question: "Which keyword refers to the immediate parent class?", options: ["this", "parent", "super", "base"], answer: "super", explanation: "super refers to the immediate parent class." },
            { question: "Can a Java class directly extend multiple classes?", options: ["Yes", "No", "Only two", "Only abstract classes"], answer: "No", explanation: "Java does not support multiple inheritance through classes." }
        ]
    },
    {
        title: "Polymorphism",
        description: "Understand compile-time and runtime polymorphism using overloading and overriding.",
        explanation: [
            { heading: "1. What is Polymorphism?", content: "Polymorphism means one interface or reference can represent different forms of behavior. It allows flexible and reusable code." },
            { heading: "2. Compile-Time Polymorphism", content: "Method overloading is an example of compile-time polymorphism. The compiler selects the matching method based on the arguments." },
            { heading: "3. Runtime Polymorphism", content: "Method overriding allows a subclass to provide its own implementation of an inherited method. The method implementation is selected at runtime." },
            { heading: "4. Method Overriding", content: "An overriding method uses the same method signature as the inherited method, subject to Java's overriding rules." },
            { heading: "5. Dynamic Method Dispatch", content: "A parent class reference can refer to a child class object. When an overridden instance method is called, Java executes the child implementation." },
            { heading: "6. @Override Annotation", content: "The @Override annotation tells the compiler that a method is intended to override an inherited method. It helps identify mistakes." }
        ],
        syntax: `class Animal {
    void sound() {
        System.out.println("Animal sound");
    }
}

class Dog extends Animal {
    @Override
    void sound() {
        System.out.println("Dog barks");
    }
}`,
        example: `class Animal {
    void sound() {
        System.out.println("Animal makes a sound");
    }
}

class Dog extends Animal {
    @Override
    void sound() {
        System.out.println("Dog barks");
    }
}

class Cat extends Animal {
    @Override
    void sound() {
        System.out.println("Cat meows");
    }
}

public class Main {
    public static void main(String[] args) {
        Animal a;

        a = new Dog();
        a.sound();

        a = new Cat();
        a.sound();
    }
}`,
        output: `Dog barks
Cat meows`,
        realWorld: "A payment application can define a common payment operation and provide different implementations for UPI, card and net banking.",
        keyPoints: [
            "Polymorphism means many forms.",
            "Overloading is compile-time polymorphism.",
            "Overriding supports runtime polymorphism.",
            "Overriding occurs between inherited classes.",
            "A parent reference can hold a child object.",
            "Dynamic method dispatch selects the runtime implementation.",
            "@Override helps verify overriding."
        ],
        practice: [
            {
                question: "Override a method in a child class.",
                code: `class Shape {
    void draw() {
        System.out.println("Drawing shape");
    }
}

class Circle extends Shape {
    @Override
    void draw() {
        System.out.println("Drawing circle");
    }
}

public class Main {
    public static void main(String[] args) {
        Shape s = new Circle();
        s.draw();
    }
}`,
                output: "Drawing circle"
            },
            {
                question: "Demonstrate method overloading.",
                code: `public class Main {
    static void display(int number) {
        System.out.println(number);
    }

    static void display(String text) {
        System.out.println(text);
    }

    public static void main(String[] args) {
        display(100);
        display("Java");
    }
}`,
                output: `100
Java`
            }
        ],
        questions: [
            { question: "Which concept allows a child class to redefine an inherited method?", options: ["Overloading", "Overriding", "Encapsulation", "Compilation"], answer: "Overriding", explanation: "Method overriding allows a subclass to provide its own implementation." },
            { question: "Which type of polymorphism is method overloading?", options: ["Runtime", "Compile-time", "Dynamic only", "None"], answer: "Compile-time", explanation: "The compiler selects an overloaded method based on its arguments." },
            { question: "What happens when an overridden method is called through a parent reference holding a child object?", options: ["Parent method always runs", "Child implementation runs", "Program always fails", "No method runs"], answer: "Child implementation runs", explanation: "Runtime polymorphism selects the overridden implementation of the actual object." }
        ]
    },
    {
        title: "Encapsulation and Abstraction",
        description: "Protect object data and expose essential functionality through abstraction.",
        explanation: [
            { heading: "1. What is Encapsulation?", content: "Encapsulation combines data and methods inside a class and controls how outside code accesses that data." },
            { heading: "2. Access Modifiers", content: "private restricts access to the declaring class, public allows access wherever the class is accessible, protected allows package access and subclass access, and default access is package-private." },
            { heading: "3. Getters and Setters", content: "Getters read private fields and setters update them. Setters can validate values before changing the object's state." },
            { heading: "4. What is Abstraction?", content: "Abstraction hides implementation details and exposes essential behavior to the user." },
            { heading: "5. Abstract Classes", content: "An abstract class is declared using abstract. It can contain abstract methods without bodies as well as normal methods and fields." },
            { heading: "6. Abstract Methods", content: "A concrete subclass must implement inherited abstract methods unless that subclass is also abstract." }
        ],
        syntax: `class Account {
    private double balance;

    public double getBalance() {
        return balance;
    }

    public void setBalance(double balance) {
        if (balance >= 0) {
            this.balance = balance;
        }
    }
}

abstract class Shape {
    abstract void draw();
}`,
        example: `class Account {
    private double balance;

    public void setBalance(double balance) {
        if (balance >= 0) {
            this.balance = balance;
        }
    }

    public double getBalance() {
        return balance;
    }
}

abstract class Shape {
    abstract void draw();
}

class Circle extends Shape {
    @Override
    void draw() {
        System.out.println("Drawing circle");
    }
}

public class Main {
    public static void main(String[] args) {
        Account account = new Account();
        account.setBalance(5000);

        System.out.println(account.getBalance());

        Shape shape = new Circle();
        shape.draw();
    }
}`,
        output: `5000.0
Drawing circle`,
        realWorld: "Banking applications use encapsulation to protect account balances and abstraction to expose operations such as deposit and withdraw without revealing internal implementation.",
        keyPoints: [
            "Encapsulation protects object data.",
            "private restricts direct access.",
            "Getters read private values.",
            "Setters update and validate values.",
            "Abstraction hides implementation details.",
            "Abstract classes cannot be instantiated directly.",
            "Concrete subclasses implement inherited abstract methods."
        ],
        practice: [
            {
                question: "Create a class with a private field and getter method.",
                code: `class Student {
    private String name = "Basha";

    public String getName() {
        return name;
    }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student();
        System.out.println(s.getName());
    }
}`,
                output: "Basha"
            },
            {
                question: "Create an abstract class and implement its method.",
                code: `abstract class Animal {
    abstract void sound();
}

class Dog extends Animal {
    void sound() {
        System.out.println("Dog barks");
    }
}

public class Main {
    public static void main(String[] args) {
        Animal a = new Dog();
        a.sound();
    }
}`,
                output: "Dog barks"
            }
        ],
        questions: [
            { question: "Which access modifier restricts direct access to the declaring class?", options: ["public", "protected", "private", "default"], answer: "private", explanation: "private members can be accessed directly only within their declaring class." },
            { question: "Which method is commonly used to read a private field?", options: ["Setter", "Getter", "Constructor only", "Main"], answer: "Getter", explanation: "A getter returns the value of a private field." },
            { question: "Which keyword declares an abstract class?", options: ["interface", "virtual", "abstract", "private"], answer: "abstract", explanation: "The abstract keyword declares an abstract class or method." }
        ]
    },
    {
        title: "Interfaces and Packages",
        description: "Build flexible Java programs using interfaces and organize code using packages.",
        explanation: [
            { heading: "1. What is an Interface?", content: "An interface defines a contract that implementing classes agree to follow. It is declared using the interface keyword." },
            { heading: "2. Implementing an Interface", content: "A class uses implements to implement an interface. It must implement the interface's abstract methods unless the class is abstract." },
            { heading: "3. Multiple Interfaces", content: "A Java class can implement multiple interfaces. This provides a way to combine multiple contracts without extending multiple classes." },
            { heading: "4. Default and Static Methods", content: "Interfaces can contain default methods with implementations and static methods that belong to the interface itself." },
            { heading: "5. What is a Package?", content: "A package groups related classes and interfaces. Packages help organize code, avoid naming conflicts and control package-level access." },
            { heading: "6. Importing Packages", content: "Use import to access types from other packages. Classes in java.lang are available automatically without an explicit import." }
        ],
        syntax: `interface Printable {
    void print();
}

class Document implements Printable {
    public void print() {
        System.out.println("Printing");
    }
}

import java.util.ArrayList;`,
        example: `interface Payment {
    void pay(double amount);
}

class UpiPayment implements Payment {
    public void pay(double amount) {
        System.out.println("UPI payment: " + amount);
    }
}

class CardPayment implements Payment {
    public void pay(double amount) {
        System.out.println("Card payment: " + amount);
    }
}

public class Main {
    public static void main(String[] args) {
        Payment payment = new UpiPayment();
        payment.pay(1500);

        payment = new CardPayment();
        payment.pay(2500);
    }
}`,
        output: `UPI payment: 1500.0
Card payment: 2500.0`,
        realWorld: "Payment applications can use a Payment interface to define a common payment operation and implement separate classes for different payment methods.",
        keyPoints: [
            "An interface defines a contract.",
            "The interface keyword declares an interface.",
            "implements connects a class to an interface.",
            "A class can implement multiple interfaces.",
            "Interfaces can contain default and static methods.",
            "Packages organize related Java types.",
            "import makes types from other packages accessible."
        ],
        practice: [
            {
                question: "Create an interface and implement it in a class.",
                code: `interface Greeting {
    void sayHello();
}

class Welcome implements Greeting {
    public void sayHello() {
        System.out.println("Hello Basha");
    }
}

public class Main {
    public static void main(String[] args) {
        Greeting g = new Welcome();
        g.sayHello();
    }
}`,
                output: "Hello Basha"
            },
            {
                question: "Import ArrayList and add two values.",
                code: `import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<String> list = new ArrayList<>();

        list.add("Java");
        list.add("SQL");

        System.out.println(list);
    }
}`,
                output: "[Java, SQL]"
            }
        ],
        questions: [
            { question: "Which keyword declares an interface?", options: ["class", "interface", "implements", "package"], answer: "interface", explanation: "The interface keyword declares an interface." },
            { question: "Which keyword connects a class to an interface?", options: ["extends", "inherits", "implements", "import"], answer: "implements", explanation: "A class uses implements to implement an interface." },
            { question: "Which keyword is used to access types from another package?", options: ["include", "import", "using", "package"], answer: "import", explanation: "The import statement makes types from another package available by their simple names." }
        ]
    },
    {
        title: "Exception Handling and File Handling",
        description: "Handle runtime errors and read or write files using Java APIs.",
        explanation: [
            { heading: "1. What is an Exception?", content: "An exception is an event that interrupts the normal flow of program execution. Java provides exception-handling mechanisms to respond to errors." },
            { heading: "2. try and catch", content: "The try block contains code that may throw an exception. A catch block handles a matching exception." },
            { heading: "3. finally", content: "The finally block normally executes whether an exception occurs or not. It is commonly used for cleanup." },
            { heading: "4. throw and throws", content: "throw explicitly throws an exception object. throws declares exceptions that a method may pass to its caller." },
            { heading: "5. Checked and Unchecked Exceptions", content: "Checked exceptions are checked by the compiler and must be caught or declared. Unchecked exceptions are subclasses of RuntimeException and are not subject to that compile-time requirement." },
            { heading: "6. File Handling", content: "Java provides classes such as File, FileWriter, FileReader and BufferedReader for working with files. The java.nio.file package provides modern file operations." },
            { heading: "7. try-with-resources", content: "try-with-resources automatically closes resources that implement AutoCloseable, helping prevent resource leaks." }
        ],
        syntax: `try {
    // risky code
} catch (Exception e) {
    System.out.println(e.getMessage());
} finally {
    // cleanup
}

try (FileWriter writer = new FileWriter("notes.txt")) {
    writer.write("Hello Java");
}`,
        example: `import java.io.FileWriter;
import java.io.IOException;

public class Main {
    public static void main(String[] args) {
        try {
            int result = 10 / 2;
            System.out.println("Result: " + result);

            try (FileWriter writer = new FileWriter("sample.txt")) {
                writer.write("Welcome to Java");
            }

            System.out.println("File written successfully");

        } catch (ArithmeticException e) {
            System.out.println("Cannot divide by zero");

        } catch (IOException e) {
            System.out.println("File error: " + e.getMessage());

        } finally {
            System.out.println("Program finished");
        }
    }
}`,
        output: `Result: 5
File written successfully
Program finished`,
        realWorld: "Banking and student management applications handle invalid inputs and file errors safely while storing reports and application data.",
        keyPoints: [
            "Exceptions interrupt normal program flow.",
            "try contains code that may throw exceptions.",
            "catch handles matching exceptions.",
            "finally is used for cleanup.",
            "throw explicitly throws an exception.",
            "throws declares possible exceptions.",
            "Checked exceptions require handling or declaration.",
            "try-with-resources automatically closes supported resources."
        ],
        practice: [
            {
                question: "Handle division by zero using try and catch.",
                code: `public class Main {
    public static void main(String[] args) {
        try {
            int result = 10 / 0;
            System.out.println(result);
        } catch (ArithmeticException e) {
            System.out.println("Cannot divide by zero");
        }
    }
}`,
                output: "Cannot divide by zero"
            },
            {
                question: "Write text into a file using FileWriter.",
                code: `import java.io.FileWriter;
import java.io.IOException;

public class Main {
    public static void main(String[] args) {
        try (FileWriter writer = new FileWriter("notes.txt")) {
            writer.write("Learning Java File Handling");
            System.out.println("File written successfully");
        } catch (IOException e) {
            System.out.println("File error");
        }
    }
}`,
                output: "File written successfully"
            }
        ],
        questions: [
            { question: "Which block handles an exception?", options: ["try", "catch", "finally", "throw"], answer: "catch", explanation: "The catch block handles an exception thrown from the associated try block." },
            { question: "Which keyword explicitly throws an exception?", options: ["throws", "catch", "throw", "finally"], answer: "throw", explanation: "throw is used to explicitly throw an exception object." },
            { question: "Which Java feature automatically closes supported resources?", options: ["Inheritance", "Overloading", "try-with-resources", "Method overriding"], answer: "try-with-resources", explanation: "try-with-resources automatically closes resources that implement AutoCloseable." }
        ]
    }
];

function JavaIntermediate() {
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

    // Load Java Intermediate course progress
    useEffect(() => {
        let isMounted = true;

        const fetchProgress = async () => {
            try {
                const token = localStorage.getItem("accessToken");

                if (!token) return;

                const response = await API.get("learning/progress/", {
                    params: {
                        subject: "Java",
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
                            /^java-intermediate-(\d+)$/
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
                    "Error loading Java Intermediate progress:",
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
                    level: "Intermediate",
                    topic_key: `java-intermediate-${topicIndex + 1}`,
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
                "Error saving Java lesson progress:",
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
                "Error saving Java quiz result:",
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

                    <h1>Java Intermediate Course ☕</h1>

                    <p>
                        Strengthen your Java skills with intermediate concepts and practical examples.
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

                        <p>Take the Java Intermediate assessment.</p>

                        <button
                            onClick={() =>
                                navigate("/learning/java/intermediate/quiz")
                            }
                        >
                            Start Intermediate Quiz
                        </button>

                        <button
                            onClick={() =>
                                navigate("/learning/java/intermediate/editor")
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

export default JavaIntermediate;
