import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const topics = [
  {
    title: "Introduction to Java",
    description: "Understand Java, its features, applications, and your first Java program.",
    explanation: [
      { heading: "1. What is Java?", content: "Java is a high-level, class-based, object-oriented programming language. Java source code is compiled into bytecode, which runs on the Java Virtual Machine (JVM)." },
      { heading: "2. History of Java", content: "Java was developed by James Gosling and his team at Sun Microsystems. It was first released publicly in 1995." },
      { heading: "3. Features of Java", content: "Java is object-oriented, platform-independent through bytecode and the JVM, strongly typed, robust, secure, and supports multithreading." },
      { heading: "4. JDK, JRE and JVM", content: "JDK (Java Development Kit) contains tools for developing Java programs. JRE (Java Runtime Environment) provides what is needed to run Java applications. JVM (Java Virtual Machine) executes Java bytecode." },
      { heading: "5. How Java Executes", content: "You write source code in a .java file. The Java compiler javac converts it into bytecode in a .class file. The JVM then runs that bytecode." },
      { heading: "6. First Java Program", content: "A basic Java program defines a class and a main method. The main method is the entry point used to start a simple Java application." },
      { heading: "7. Java Comments", content: "Single-line comments begin with //, multi-line comments use /* ... */, and documentation comments use /** ... */." }
    ],
    syntax: `public class Main {
    public static void main(String[] args) {
        System.out.println("Your message");
    }
}`,
    example: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
        System.out.println("Welcome to Java");
        System.out.println("I am learning programming");
    }
}`,
    output: `Hello, World!
Welcome to Java
I am learning programming`,
    realWorld: "Java is used in enterprise applications, banking systems, Android development, backend services, and large business platforms.",
    keyPoints: [
      "Java was developed by James Gosling and his team.",
      "Java was first released in 1995.",
      "Java is class-based and object-oriented.",
      "Java source files use the .java extension.",
      "javac compiles source code into bytecode.",
      "The JVM executes Java bytecode.",
      "The main() method is the entry point of a basic Java application.",
      "System.out.println() prints a line."
    ],
    practice: [
      {
        question: "Write a Java program to print your name.",
        code: `public class Main {
    public static void main(String[] args) {
        System.out.println("My name is Basha");
    }
}`,
        output: "My name is Basha"
      },
      {
        question: "Print your name, course and city on separate lines.",
        code: `public class Main {
    public static void main(String[] args) {
        System.out.println("Basha");
        System.out.println("Java Beginner");
        System.out.println("Bengaluru");
    }
}`,
        output: `Basha
Java Beginner
Bengaluru`
      }
    ],
    questions: [
      { question: "Who is known as the creator of Java?", options: ["Dennis Ritchie", "James Gosling", "Guido van Rossum", "Bjarne Stroustrup"], answer: "James Gosling", explanation: "James Gosling led the team that developed Java at Sun Microsystems." },
      { question: "Which component executes Java bytecode?", options: ["JDK", "JVM", "JRE compiler", "HTML"], answer: "JVM", explanation: "The Java Virtual Machine executes compiled Java bytecode." },
      { question: "Which method is the entry point of a basic Java application?", options: ["start()", "run()", "main()", "print()"], answer: "main()", explanation: "The JVM starts a basic Java application by invoking its main method." },
      { question: "Which command compiles a Java source file?", options: ["java", "javac", "python", "node"], answer: "javac", explanation: "javac is the Java compiler command." }
    ]
  },

  {
    title: "Java Variables and Data Types",
    description: "Learn how Java stores information using variables and data types.",
    explanation: [
      { heading: "1. What is a Variable?", content: "A variable is a named memory location used by a program to store a value. In Java, you must declare a variable with its data type before using it." },
      { heading: "2. Declaring and Initializing", content: "Declaration specifies the type and name, such as int age;. Initialization assigns a value, such as age = 22;. You can do both together: int age = 22;." },
      { heading: "3. Primitive Data Types", content: "Java has eight primitive types: byte, short, int, long, float, double, char, and boolean." },
      { heading: "4. Reference Types", content: "Reference types include classes, arrays, and interfaces. String is a commonly used class for storing text." },
      { heading: "5. Naming Rules", content: "Variable names may contain letters, digits, underscore, and dollar sign, but cannot begin with a digit. Names are case-sensitive and cannot be Java keywords." },
      { heading: "6. Constants", content: "Use the final keyword when a variable should not be reassigned after initialization." },
      { heading: "7. Type Casting", content: "Widening conversions such as int to double happen automatically. Narrowing conversions, such as double to int, require an explicit cast and may lose information." }
    ],
    syntax: `int age = 22;
double price = 99.50;
char grade = 'A';
boolean isActive = true;
String name = "Basha";
final double PI = 3.14159;`,
    example: `public class Main {
    public static void main(String[] args) {
        String name = "Basha";
        int age = 22;
        double percentage = 85.5;
        char grade = 'A';
        boolean isStudent = true;

        System.out.println(name);
        System.out.println(age);
        System.out.println(percentage);
        System.out.println(grade);
        System.out.println(isStudent);
    }
}`,
    output: `Basha
22
85.5
A
true`,
    realWorld: "A student portal stores a student's name as String, age as int, percentage as double, and active status as boolean.",
    keyPoints: [
      "Declare a variable with a data type before using it.",
      "int stores whole numbers.",
      "double stores decimal numbers.",
      "char stores one character in single quotes.",
      "boolean stores true or false.",
      "String stores text and is a reference type.",
      "Java variable names are case-sensitive.",
      "final prevents reassignment of a variable."
    ],
    practice: [
      {
        question: "Create variables for a product name, price and availability, then print them.",
        code: `public class Main {
    public static void main(String[] args) {
        String product = "Keyboard";
        double price = 799.50;
        boolean available = true;

        System.out.println(product);
        System.out.println(price);
        System.out.println(available);
    }
}`,
        output: `Keyboard
799.5
true`
      },
      {
        question: "Declare two integer variables and print their total.",
        code: `public class Main {
    public static void main(String[] args) {
        int first = 10;
        int second = 20;
        int total = first + second;
        System.out.println("Total: " + total);
    }
}`,
        output: "Total: 30"
      }
    ],
    questions: [
      { question: "Which Java type stores whole numbers such as 25?", options: ["int", "boolean", "char", "String"], answer: "int", explanation: "int is a primitive type used for whole numbers." },
      { question: "Which type stores true or false?", options: ["double", "boolean", "char", "long"], answer: "boolean", explanation: "boolean has two possible values: true and false." },
      { question: "Which keyword makes a variable non-reassignable?", options: ["static", "void", "final", "private"], answer: "final", explanation: "A final variable cannot be assigned a new value after initialization." },
      { question: "How is a single char value written?", options: ['"A"', "'A'", "`A`", "{A}"], answer: "'A'", explanation: "A char literal uses single quotation marks." }
    ]
  },

  {
    title: "Operators and Expressions",
    description: "Perform calculations, comparisons and logical operations in Java.",
    explanation: [
      { heading: "1. What is an Operator?", content: "An operator is a symbol that performs an operation on one or more values. The values used with an operator are called operands." },
      { heading: "2. Arithmetic Operators", content: "The arithmetic operators are +, -, *, /, and %. They perform addition, subtraction, multiplication, division, and remainder." },
      { heading: "3. Relational Operators", content: "Relational operators compare values: ==, !=, >, <, >=, and <=. A comparison produces a boolean result." },
      { heading: "4. Logical Operators", content: "The logical operators && (AND), || (OR), and ! (NOT) combine or reverse boolean conditions." },
      { heading: "5. Assignment Operators", content: "The = operator assigns a value. Compound operators such as +=, -=, *=, and /= update a variable using its current value." },
      { heading: "6. Increment and Decrement", content: "++ increases a variable by one and -- decreases it by one." },
      { heading: "7. Expressions and Precedence", content: "An expression combines values, variables, and operators to produce a result. Parentheses can make the intended order of operations clear." }
    ],
    syntax: `int total = a + b;
boolean eligible = age >= 18;
boolean valid = hasId && eligible;`,
    example: `public class Main {
    public static void main(String[] args) {
        int a = 10;
        int b = 3;

        System.out.println(a + b);
        System.out.println(a - b);
        System.out.println(a * b);
        System.out.println(a / b);
        System.out.println(a % b);
        System.out.println(a > b);
    }
}`,
    output: `13
7
30
3
1
true`,
    realWorld: "Shopping applications use arithmetic operators for totals and discounts, and comparison and logical operators to validate orders and offers.",
    keyPoints: [
      "+ adds values and - subtracts values.",
      "* multiplies and / divides.",
      "% returns the remainder.",
      "== compares equality; = assigns a value.",
      "&& means AND and || means OR.",
      "! reverses a boolean value.",
      "++ increments and -- decrements.",
      "Use parentheses to make complex expressions clear."
    ],
    practice: [
      {
        question: "Calculate the total and average of three marks.",
        code: `public class Main {
    public static void main(String[] args) {
        int a = 80, b = 90, c = 70;
        int total = a + b + c;
        double average = total / 3.0;
        System.out.println("Total: " + total);
        System.out.println("Average: " + average);
    }
}`,
        output: `Total: 240
Average: 80.0`
      },
      {
        question: "Check whether a number is even using the remainder operator.",
        code: `public class Main {
    public static void main(String[] args) {
        int number = 12;
        System.out.println(number % 2 == 0);
    }
}`,
        output: "true"
      }
    ],
    questions: [
      { question: "Which operator returns the remainder?", options: ["/", "%", "*", "+"], answer: "%", explanation: "The modulus operator % returns the remainder after division." },
      { question: "Which operator checks equality?", options: ["=", "==", "===", "!="], answer: "==", explanation: "In Java, == compares primitive values for equality." },
      { question: "Which operator represents logical AND?", options: ["||", "!", "&&", "&="], answer: "&&", explanation: "&& returns true when both boolean conditions are true." },
      { question: "What is the result of 10 / 3 when both values are int?", options: ["3.33", "3", "1", "0"], answer: "3", explanation: "Integer division discards the fractional part." }
    ]
  },

  {
    title: "Input and Output",
    description: "Display information and receive input from users in Java.",
    explanation: [
      { heading: "1. Output with println()", content: "System.out.println() displays a value and moves to the next line. System.out.print() displays a value without automatically moving to a new line." },
      { heading: "2. Using Scanner", content: "The Scanner class reads input. Import it with import java.util.Scanner; and create an object using new Scanner(System.in)." },
      { heading: "3. Reading Different Values", content: "nextInt() reads an integer, nextDouble() reads a decimal number, and next() reads one word. nextLine() reads a complete line of text." },
      { heading: "4. Common Scanner Issue", content: "After nextInt() or nextDouble(), a newline may remain in the input buffer. If you then call nextLine(), it may read that leftover newline. Call an extra nextLine() when needed before reading the full text line." },
      { heading: "5. Closing Scanner", content: "Call scanner.close() when you have finished reading input in a small standalone program." }
    ],
    syntax: `import java.util.Scanner;

Scanner scanner = new Scanner(System.in);
String name = scanner.nextLine();
int age = scanner.nextInt();
System.out.println(name + " " + age);
scanner.close();`,
    example: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        System.out.print("Enter your name: ");
        String name = scanner.nextLine();

        System.out.print("Enter your age: ");
        int age = scanner.nextInt();

        System.out.println("Welcome " + name);
        System.out.println("Your age is " + age);

        scanner.close();
    }
}`,
    output: `Enter your name: Basha
Enter your age: 22
Welcome Basha
Your age is 22`,
    realWorld: "Registration, login, banking, and shopping applications collect user input and display confirmation or calculated results.",
    keyPoints: [
      "System.out.print() prints without a new line.",
      "System.out.println() prints and moves to a new line.",
      "Scanner belongs to java.util.",
      "Use new Scanner(System.in) for keyboard input.",
      "nextInt() reads an integer.",
      "nextDouble() reads a decimal number.",
      "nextLine() reads a complete line.",
      "Close the Scanner when finished in a standalone program."
    ],
    practice: [
      {
        question: "Read two integers and print their sum.",
        code: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        System.out.println("Sum: " + (a + b));
        sc.close();
    }
}`,
        output: `Input:
10
20
Output:
Sum: 30`
      },
      {
        question: "Read a person's name and city, then print a welcome message.",
        code: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String name = sc.nextLine();
        String city = sc.nextLine();
        System.out.println("Hello " + name + " from " + city);
        sc.close();
    }
}`,
        output: `Input:
Basha
Bengaluru
Output:
Hello Basha from Bengaluru`
      }
    ],
    questions: [
      { question: "Which class is commonly used to read keyboard input?", options: ["Printer", "Scanner", "ReaderOnly", "Input"], answer: "Scanner", explanation: "Scanner from java.util can read values from System.in." },
      { question: "Which method reads a complete line of text?", options: ["nextInt()", "nextDouble()", "nextLine()", "println()"], answer: "nextLine()", explanation: "nextLine() reads the remaining text on a line." },
      { question: "Which statement prints and moves to a new line?", options: ["System.in.read()", "System.out.print()", "System.out.println()", "Scanner.next()"], answer: "System.out.println()", explanation: "println() prints the value and then moves to a new line." },
      { question: "Which import makes Scanner available?", options: ["import java.io.Scanner;", "import java.util.Scanner;", "import java.Scanner;", "import util.java.Scanner;"], answer: "import java.util.Scanner;", explanation: "Scanner is in the java.util package." }
    ]
  },

  {
    title: "Conditional Statements",
    description: "Control program decisions using if, else if, else and switch.",
    explanation: [
      { heading: "1. What are Conditions?", content: "A condition is an expression that evaluates to true or false. Conditional statements choose which code block should run." },
      { heading: "2. if Statement", content: "The if statement executes its block only when its condition is true." },
      { heading: "3. if-else Statement", content: "The else block runs when the if condition is false. This is useful when a program has two possible paths." },
      { heading: "4. else-if Ladder", content: "Use else if to test multiple conditions in order. The first true branch runs; otherwise the final else block runs if provided." },
      { heading: "5. Nested if", content: "An if statement can be placed inside another if statement when a decision depends on an earlier condition." },
      { heading: "6. switch Statement", content: "switch selects a matching case from several choices. In the traditional switch form, use break to prevent execution from continuing into the next case." },
      { heading: "7. Ternary Operator", content: "The conditional operator condition ? value1 : value2 is a compact way to choose between two values." }
    ],
    syntax: `if (condition) {
    // statements
} else if (anotherCondition) {
    // statements
} else {
    // statements
}`,
    example: `public class Main {
    public static void main(String[] args) {
        int marks = 82;

        if (marks >= 90) {
            System.out.println("Grade A");
        } else if (marks >= 75) {
            System.out.println("Grade B");
        } else if (marks >= 50) {
            System.out.println("Grade C");
        } else {
            System.out.println("Needs improvement");
        }
    }
}`,
    output: "Grade B",
    realWorld: "A login system checks credentials, and an online store checks stock and payment status before confirming an order.",
    keyPoints: [
      "if runs a block when its condition is true.",
      "else handles the false path.",
      "else if checks additional conditions.",
      "Conditions must evaluate to boolean values.",
      "Use braces to group statements clearly.",
      "switch is useful for selecting among multiple cases.",
      "break commonly ends a traditional switch case.",
      "The ternary operator chooses between two values."
    ],
    practice: [
      {
        question: "Check whether a number is positive, negative or zero.",
        code: `public class Main {
    public static void main(String[] args) {
        int number = -5;
        if (number > 0) {
            System.out.println("Positive");
        } else if (number < 0) {
            System.out.println("Negative");
        } else {
            System.out.println("Zero");
        }
    }
}`,
        output: "Negative"
      },
      {
        question: "Check whether a person is eligible to vote.",
        code: `public class Main {
    public static void main(String[] args) {
        int age = 20;
        if (age >= 18) {
            System.out.println("Eligible to vote");
        } else {
            System.out.println("Not eligible");
        }
    }
}`,
        output: "Eligible to vote"
      }
    ],
    questions: [
      { question: "Which keyword handles the alternative when an if condition is false?", options: ["repeat", "else", "case", "return"], answer: "else", explanation: "The else block runs when the preceding if condition is false." },
      { question: "Which statement is useful for selecting among multiple fixed choices?", options: ["switch", "while", "import", "package"], answer: "switch", explanation: "switch selects a case based on the value of an expression." },
      { question: "What type must an if condition produce in Java?", options: ["String", "int", "boolean", "double"], answer: "boolean", explanation: "Java requires a boolean expression in an if condition." },
      { question: "Which operator is the conditional (ternary) operator?", options: ["::", "?:", "&&", "++"], answer: "?:", explanation: "The conditional operator uses condition ? value1 : value2." }
    ]
  },

  {
    title: "Loops",
    description: "Repeat tasks using for, while and do-while loops.",
    explanation: [
      { heading: "1. What is a Loop?", content: "A loop repeats a block of code while a condition or iteration rule allows it. Loops help avoid writing the same statements repeatedly." },
      { heading: "2. for Loop", content: "A for loop is useful when the number of repetitions is known or controlled by a counter. It contains initialization, condition, and update parts." },
      { heading: "3. while Loop", content: "A while loop checks its condition before each iteration. It may execute zero times if the condition is false at the beginning." },
      { heading: "4. do-while Loop", content: "A do-while loop checks its condition after executing the body, so it always runs at least once." },
      { heading: "5. break", content: "The break statement immediately exits the nearest loop or switch." },
      { heading: "6. continue", content: "The continue statement skips the remaining statements in the current iteration and proceeds to the next iteration." },
      { heading: "7. Nested Loops", content: "A nested loop is a loop inside another loop. It is often used for patterns, tables, and two-dimensional data." }
    ],
    syntax: `for (int i = 1; i <= 5; i++) {
    System.out.println(i);
}

while (condition) {
    // statements
}

do {
    // statements
} while (condition);`,
    example: `public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 5; i++) {
            System.out.println(i);
        }

        int count = 1;
        while (count <= 3) {
            System.out.println("Hello");
            count++;
        }
    }
}`,
    output: `1
2
3
4
5
Hello
Hello
Hello`,
    realWorld: "A library application can use loops to display every book, process student records, or calculate totals for many transactions.",
    keyPoints: [
      "for is useful for counter-controlled repetition.",
      "while checks its condition before running the body.",
      "do-while runs its body at least once.",
      "The update expression changes the loop counter.",
      "break exits the nearest loop.",
      "continue skips to the next iteration.",
      "Nested loops place one loop inside another.",
      "Avoid infinite loops by ensuring the condition can eventually become false."
    ],
    practice: [
      {
        question: "Print the multiplication table of 5.",
        code: `public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 10; i++) {
            System.out.println("5 x " + i + " = " + (5 * i));
        }
    }
}`,
        output: `5 x 1 = 5
5 x 2 = 10
5 x 3 = 15
...
5 x 10 = 50`
      },
      {
        question: "Find the sum of numbers from 1 to 5 using a while loop.",
        code: `public class Main {
    public static void main(String[] args) {
        int i = 1;
        int sum = 0;
        while (i <= 5) {
            sum += i;
            i++;
        }
        System.out.println("Sum: " + sum);
    }
}`,
        output: "Sum: 15"
      }
    ],
    questions: [
      { question: "Which loop always executes at least once?", options: ["for", "while", "do-while", "enhanced for"], answer: "do-while", explanation: "A do-while loop checks its condition after the body executes." },
      { question: "Which keyword exits a loop immediately?", options: ["skip", "break", "continue", "next"], answer: "break", explanation: "break exits the nearest enclosing loop." },
      { question: "Which loop is commonly used when the repetition count is known?", options: ["for", "switch", "if", "try"], answer: "for", explanation: "A for loop conveniently groups initialization, condition, and update." },
      { question: "What does continue do?", options: ["Ends the program", "Exits every loop", "Skips to the next iteration", "Restarts the JVM"], answer: "Skips to the next iteration", explanation: "continue skips the rest of the current iteration." }
    ]
  },

  {
    title: "Arrays and Strings",
    description: "Store collections of values in arrays and work with text using String.",
    explanation: [
      { heading: "1. What is an Array?", content: "An array stores a fixed number of values of the same type. Array positions are called indexes and begin at zero." },
      { heading: "2. Declaring an Array", content: "You can declare an array using int[] numbers; and create it using new int[5]. You can also initialize it directly with int[] numbers = {10, 20, 30};." },
      { heading: "3. Accessing Array Elements", content: "Use an index to read or update an element, such as numbers[0]. The last valid index is length - 1." },
      { heading: "4. Array length", content: "The length field gives the number of elements in an array. Accessing an invalid index causes an ArrayIndexOutOfBoundsException." },
      { heading: "5. Looping Through Arrays", content: "A for loop can use indexes to process elements. An enhanced for loop, also called for-each, visits each element directly." },
      { heading: "6. What is a String?", content: "String is a Java class used to represent text. String objects are immutable, meaning their contents are not changed after creation." },
      { heading: "7. Common String Methods", content: "Useful methods include length(), charAt(), toUpperCase(), toLowerCase(), contains(), and equals(). Use equals() to compare String contents rather than ==." }
    ],
    syntax: `int[] numbers = {10, 20, 30};

for (int number : numbers) {
    System.out.println(number);
}

String name = "Java";
System.out.println(name.length());`,
    example: `public class Main {
    public static void main(String[] args) {
        int[] marks = {80, 90, 70};

        for (int mark : marks) {
            System.out.println(mark);
        }

        String language = "Java";
        System.out.println(language.length());
        System.out.println(language.toUpperCase());
    }
}`,
    output: `80
90
70
4
JAVA`,
    realWorld: "An application can store a student's subject marks in an array and use String methods to validate or format names and search text.",
    keyPoints: [
      "An array stores multiple values of one type.",
      "Array indexes start at zero.",
      "Array length is fixed after creation.",
      "Use arrayName.length to get its size.",
      "for-each loops visit each element.",
      "String stores text and is immutable.",
      "length() returns the number of characters in a String.",
      "Use equals() to compare String contents."
    ],
    practice: [
      {
        question: "Create an integer array and calculate the sum of its elements.",
        code: `public class Main {
    public static void main(String[] args) {
        int[] values = {10, 20, 30};
        int sum = 0;
        for (int value : values) {
            sum += value;
        }
        System.out.println("Sum: " + sum);
    }
}`,
        output: "Sum: 60"
      },
      {
        question: "Print a string in uppercase and display its length.",
        code: `public class Main {
    public static void main(String[] args) {
        String city = "Bengaluru";
        System.out.println(city.toUpperCase());
        System.out.println(city.length());
    }
}`,
        output: `BENGALURU
9`
      }
    ],
    questions: [
      { question: "What is the first index of a Java array?", options: ["1", "-1", "0", "It depends"], answer: "0", explanation: "Java array indexes begin at zero." },
      { question: "Which field gives the number of elements in an array?", options: ["size()", "length", "count()", "capacity()"], answer: "length", explanation: "Arrays use the length field, without parentheses." },
      { question: "Which method compares String contents?", options: ["==", "compare", "equals()", "same()"], answer: "equals()", explanation: "equals() compares String contents; == compares references for objects." },
      { question: "What does String immutability mean?", options: ["Strings cannot be printed", "String contents cannot be changed after creation", "Strings store only numbers", "Strings have no methods"], answer: "String contents cannot be changed after creation", explanation: "String operations produce new String values rather than changing the original object." }
    ]
  },

  {
    title: "Methods",
    description: "Organize reusable program logic using methods, parameters and return values.",
    explanation: [
      { heading: "1. What is a Method?", content: "A method is a named block of code that performs a task. Methods help organize a program and reuse logic." },
      { heading: "2. Defining a Method", content: "A method declaration includes an access modifier when needed, optional other modifiers, a return type, a method name, parameters, and a body." },
      { heading: "3. Calling a Method", content: "A method runs when it is called. In a static main method, a static method in the same class can be called directly." },
      { heading: "4. Parameters and Arguments", content: "Parameters are variables listed in a method declaration. Arguments are the actual values supplied when calling the method." },
      { heading: "5. Return Values", content: "A method uses a return type such as int or String to send a value back. Use void when the method does not return a value." },
      { heading: "6. Method Overloading", content: "Method overloading allows methods to share a name when their parameter lists differ by number, types, or order. Changing only the return type is not enough." },
      { heading: "7. Static and Instance Methods", content: "A static method belongs to the class and can be called using the class name. An instance method belongs to an object and generally requires an object to call it." }
    ],
    syntax: `static int add(int a, int b) {
    return a + b;
}

public static void main(String[] args) {
    int result = add(10, 20);
}`,
    example: `public class Main {
    static int add(int a, int b) {
        return a + b;
    }

    static void greet(String name) {
        System.out.println("Hello " + name);
    }

    public static void main(String[] args) {
        int total = add(10, 20);
        System.out.println(total);
        greet("Basha");
    }
}`,
    output: `30
Hello Basha`,
    realWorld: "A shopping application can use separate methods to calculate totals, apply discounts, validate addresses, and display order details.",
    keyPoints: [
      "A method is a reusable block of code.",
      "A method must be called to execute.",
      "Parameters receive argument values.",
      "A return statement sends a result back.",
      "void means the method returns no value.",
      "Overloaded methods have different parameter lists.",
      "A static method belongs to the class.",
      "An instance method is called through an object."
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
        question: "Create a method that checks whether a number is even.",
        code: `public class Main {
    static boolean isEven(int number) {
        return number % 2 == 0;
    }

    public static void main(String[] args) {
        System.out.println(isEven(8));
    }
}`,
        output: "true"
      }
    ],
    questions: [
      { question: "Which keyword indicates that a method returns no value?", options: ["null", "empty", "void", "static"], answer: "void", explanation: "void indicates that a method does not return a value." },
      { question: "What are values passed when calling a method called?", options: ["Parameters", "Arguments", "Classes", "Packages"], answer: "Arguments", explanation: "Arguments are the actual values supplied to a method call." },
      { question: "What is method overloading?", options: ["Using the same method name with different parameter lists", "Deleting a method", "Changing only the return type", "Calling a method repeatedly"], answer: "Using the same method name with different parameter lists", explanation: "Overloaded methods share a name but have different parameter lists." },
      { question: "Which keyword declares a class-level method?", options: ["final", "static", "this", "new"], answer: "static", explanation: "A static method belongs to the class rather than a particular object." }
    ]
  },

  {
    title: "Object-Oriented Programming Basics",
    description: "Understand classes, objects, constructors, encapsulation, inheritance and polymorphism.",
    explanation: [
      { heading: "1. What is OOP?", content: "Object-Oriented Programming organizes software around objects that combine data and behavior. Java is a class-based object-oriented language." },
      { heading: "2. Class", content: "A class is a blueprint that defines fields (data) and methods (behavior) for objects." },
      { heading: "3. Object", content: "An object is an instance of a class. Use the new keyword to create an object in a typical Java example." },
      { heading: "4. Constructor", content: "A constructor initializes a new object. It has the same name as the class and has no return type. Java provides a default constructor only when no constructor is declared." },
      { heading: "5. Encapsulation", content: "Encapsulation keeps data and related methods together. A common approach is to make fields private and provide public getter and setter methods when appropriate." },
      { heading: "6. Inheritance", content: "Inheritance allows a class to extend another class using extends, reusing and specializing its behavior." },
      { heading: "7. Polymorphism", content: "Polymorphism allows a parent type reference to refer to a child object. Overridden instance methods can execute according to the actual object at runtime." },
      { heading: "8. Abstraction", content: "Abstraction exposes essential behavior while hiding implementation details. Java supports abstraction using abstract classes and interfaces." },
      { heading: "9. this Keyword", content: "this refers to the current object. It is commonly used to distinguish an instance field from a parameter with the same name." }
    ],
    syntax: `class Student {
    private String name;

    Student(String name) {
        this.name = name;
    }

    public void display() {
        System.out.println(name);
    }
}

Student student = new Student("Basha");
student.display();`,
    example: `class Student {
    private String name;

    Student(String name) {
        this.name = name;
    }

    void displayDetails() {
        System.out.println("Student: " + name);
    }
}

public class Main {
    public static void main(String[] args) {
        Student student = new Student("Basha");
        student.displayDetails();
    }
}`,
    output: "Student: Basha",
    realWorld: "A library system can model Book, Student, and Librarian as classes. Each object stores its own data and uses methods to perform actions.",
    keyPoints: [
      "A class is a blueprint.",
      "An object is an instance of a class.",
      "new commonly creates an object.",
      "A constructor initializes an object.",
      "Encapsulation protects data using access control.",
      "Inheritance uses extends for class-to-class inheritance.",
      "Polymorphism allows a parent reference to refer to a child object.",
      "Abstraction hides implementation details.",
      "this refers to the current object."
    ],
    practice: [
      {
        question: "Create a Student class with a name and a method to display it.",
        code: `class Student {
    String name;

    Student(String name) {
        this.name = name;
    }

    void display() {
        System.out.println("Name: " + name);
    }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student("Basha");
        s.display();
    }
}`,
        output: "Name: Basha"
      },
      {
        question: "Create a simple Book class with title and author fields, then display them.",
        code: `class Book {
    String title;
    String author;

    Book(String title, String author) {
        this.title = title;
        this.author = author;
    }

    void display() {
        System.out.println(title + " by " + author);
    }
}

public class Main {
    public static void main(String[] args) {
        Book book = new Book("Java Basics", "Ravi");
        book.display();
    }
}`,
        output: "Java Basics by Ravi"
      }
    ],
    questions: [
      { question: "What is a class in Java?", options: ["A blueprint for objects", "A loop", "A data type conversion", "A package manager"], answer: "A blueprint for objects", explanation: "A class defines the fields and methods that its objects can have." },
      { question: "Which keyword is commonly used to create an object?", options: ["class", "this", "new", "extends"], answer: "new", explanation: "The new keyword creates an object and invokes its constructor." },
      { question: "Which OOP concept bundles data and methods and controls access to data?", options: ["Looping", "Encapsulation", "Compilation", "Iteration"], answer: "Encapsulation", explanation: "Encapsulation combines state and behavior and can protect fields using access modifiers." },
      { question: "Which keyword is used when one class extends another class?", options: ["implements", "extends", "inherits", "superclass"], answer: "extends", explanation: "A Java class uses extends to inherit from another class." },
      { question: "What does this refer to?", options: ["Parent class", "Current object", "JVM", "A static method"], answer: "Current object", explanation: "this refers to the current instance." }
    ]
  }
];

function JavaBeginner() {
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

  // Load saved Java Beginner progress.
  useEffect(() => {
    let isMounted = true;

    const fetchProgress = async () => {
      const token = localStorage.getItem("accessToken");

      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const response = await API.get("learning/progress/", {
          params: {
            subject: "Java",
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
              /^java-beginner-(\d+)$/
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
          "Error loading Java lesson progress:",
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
  }, [navigate]);

  // Save completed lesson.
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
          level: "Beginner",
          topic_key: `java-beginner-${topicIndex + 1}`,
          topic_title: topics[topicIndex].title,
          is_completed: true
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setCompletedTopics(previous => [
        ...new Set([...previous, topicIndex])
      ]);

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

  // Manual lesson completion.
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

  // Reset quiz when changing or retaking a lesson.
  const resetLessonQuiz = () => {
    setSelectedAnswers({});
    setQuizSubmitted(false);
    setSavingQuiz(false);
    setQuizSaved(false);
    setQuizSaveError("");
    setAutoCompletionError("");
  };

  const changeTopic = index => {
    if (index < 0 || index >= topics.length) {
      return;
    }

    setActiveTopic(index);
    resetLessonQuiz();
  };

  // Calculate quiz score.
  const score = topic.questions.filter(
    (item, index) => selectedAnswers[index] === item.answer
  ).length;

  const percentage = Math.round(
    (score / topic.questions.length) * 100
  );

  // Submit quiz and save result.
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

      // Automatically complete the lesson if score is 70% or above.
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

  // Retry saving quiz.
  const retryQuizSave = async () => {
    if (savingQuiz) return;

    setQuizSaveError("");
    setQuizSubmitted(false);

    await submitQuiz();
  };

  // Retry saving lesson completion.
  const retryLessonCompletion = async () => {
    if (savingProgress || savingQuiz) return;

    const saved = await saveLessonCompletion(activeTopic);

    setAutoCompletionError(
      saved
        ? ""
        : "Unable to save lesson progress. Please try again."
    );
  };

  const progress = Math.round(
    (completedTopics.length / topics.length) * 100
  );

  return (
    <div className="beginner-container">

      {/* Navbar */}
      <nav className="beginner-navbar">
        <h2>InterviewMate</h2>

        <button onClick={() => navigate("/learning/java")}>
          Back to Java Course
        </button>
      </nav>

      {/* Course Header */}
      <div className="beginner-header">
        <div>
          <span className="beginner-tag">
            JAVA LEARNING PATH
          </span>

          <h1>Java Beginner Course ☕</h1>

          <p>
            Learn Java step by step with practical examples.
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

      {/* Main Layout */}
      <div className="beginner-layout">

        {/* Sidebar */}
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

            <p>Take the Java Beginner assessment.</p>

            <button
              onClick={() =>
                navigate("/learning/java/beginner/quiz")
              }
            >
              Start Beginner Quiz
            </button>

            <button
              onClick={() =>
                navigate("/learning/java/beginner/editor")
              }
            >
              Open Java Code Editor
            </button>
          </div>
        </aside>

        {/* Lesson Content */}
        <main className="beginner-lesson">

          <span className="lesson-label">
            LESSON {activeTopic + 1} OF {topics.length}
          </span>

          <h1>{topic.title}</h1>

          <p className="lesson-description">
            {topic.description}
          </p>

          {/* Explanation */}
          <div className="lesson-section">
            <h2>📖 Detailed Explanation</h2>

            {topic.explanation.map((item, index) => (
              <div key={index}>
                <h3>{item.heading}</h3>
                <p>{item.content}</p>
              </div>
            ))}
          </div>

          {/* Syntax */}
          <div className="lesson-section">
            <h2>📝 Syntax</h2>

            <pre>
              <code>{topic.syntax}</code>
            </pre>
          </div>

          {/* Example */}
          <div className="lesson-section">
            <h2>💻 Practical Code Example</h2>

            <pre>
              <code>{topic.example}</code>
            </pre>
          </div>

          {/* Output */}
          <div className="lesson-section">
            <h2>🖥️ Expected Output</h2>

            <pre>
              <code>{topic.output}</code>
            </pre>
          </div>

          {/* Real World */}
          <div className="lesson-section real-world-section">
            <h2>🌍 Real-World Application</h2>

            <p>{topic.realWorld}</p>
          </div>

          {/* Key Points */}
          <div className="lesson-section">
            <h2>⭐ Important Key Points</h2>

            <ul>
              {topic.keyPoints.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>
          </div>

          {/* Practice */}
          <div className="lesson-section">
            <h2>🎯 Practice Programs</h2>

            {topic.practice.map((item, index) => (
              <div key={index}>
                <h3>Practice {index + 1}</h3>

                <p>{item.question}</p>

                <pre>
                  <code>{item.code}</code>
                </pre>

                <details>
                  <summary>Show expected output</summary>

                  <pre>
                    <code>{item.output}</code>
                  </pre>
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
              Questions answered: {Object.keys(selectedAnswers).length} / {topic.questions.length}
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
                  const isSelected = selectedAnswers[index] === option;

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
                        cursor: quizSubmitted ? "default" : "pointer",
                        border,
                        background
                      }}
                    >
                      <input
                        type="radio"
                        name={`java-question-${activeTopic}-${index}`}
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
                      <strong>Correct Answer:</strong> {item.answer}
                    </p>

                    <p>{item.explanation}</p>
                  </div>
                )}
              </div>
            ))}

            {/* Submit Quiz */}
            {!quizSubmitted ? (
              <button
                onClick={submitQuiz}
                disabled={
                  Object.keys(selectedAnswers).length !== topic.questions.length ||
                  savingQuiz ||
                  savingProgress
                }
              >
                {savingQuiz ? "Saving Quiz..." : "Submit Quiz"}
              </button>
            ) : (
              <div>
                <h3>
                  Your Score: {score} / {topic.questions.length}
                </h3>

                <h3>Percentage: {percentage}%</h3>

                {percentage >= 70 ? (
                  <p>
                    🎉 Congratulations! You passed this lesson quiz.
                  </p>
                ) : (
                  <p>
                    Keep practicing. You need at least 70% to complete
                    this lesson through the quiz.
                  </p>
                )}

                {quizSaved && (
                  <p>✓ Quiz result saved successfully.</p>
                )}

                {quizSaveError && (
                  <div>
                    <p>{quizSaveError}</p>

                    <button
                      onClick={retryQuizSave}
                      disabled={savingQuiz}
                    >
                      Retry Saving Quiz
                    </button>
                  </div>
                )}

                {autoCompletionError && (
                  <div>
                    <p>{autoCompletionError}</p>

                    <button
                      onClick={retryLessonCompletion}
                      disabled={savingProgress}
                    >
                      Retry Lesson Completion
                    </button>
                  </div>
                )}

                <button onClick={resetLessonQuiz}>
                  Retake Quiz
                </button>
              </div>
            )}
          </div>

          {/* Lesson Navigation */}
          <div className="lesson-actions">
            <button
              className="previous-btn"
              onClick={() => changeTopic(activeTopic - 1)}
              disabled={activeTopic === 0}
            >
              Previous Lesson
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
              {completedTopics.includes(activeTopic)
                ? "✓ Completed"
                : savingProgress
                  ? "Saving..."
                  : "Mark as Completed"}
            </button>

            <button
              className="next-btn"
              onClick={() => changeTopic(activeTopic + 1)}
              disabled={activeTopic === topics.length - 1}
            >
              Next Lesson
            </button>
          </div>

        </main>
      </div>
    </div>
  );
}

export default JavaBeginner;