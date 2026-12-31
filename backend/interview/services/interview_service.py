
import re
import random

from interview.models import InterviewQuestionBank


# ============================================================
# KEYWORD SYNONYMS AND EQUIVALENT EXPRESSIONS
# ============================================================

KEYWORD_ALIASES = {
    # Python data types
    "string": [
        "str", "text", "string data type", "text data type"
    ],
    "str": [
        "string", "text", "string data type"
    ],
    "dictionary": [
        "dict", "mapping", "key value pair", "key value pairs"
    ],
    "dict": [
        "dictionary", "mapping", "key value pair", "key value pairs"
    ],
    "boolean": [
        "bool", "true or false", "true false"
    ],
    "bool": [
        "boolean", "true or false", "true false"
    ],
    "integer": [
        "int", "whole number", "whole numbers", "integer value"
    ],
    "int": [
        "integer", "whole number", "whole numbers"
    ],
    "float": [
        "floating point", "decimal number", "decimal numbers"
    ],
    "floating point": [
        "float", "decimal number", "decimal numbers"
    ],

    # Functions
    "def": [
        "function definition", "define a function",
        "defined using def", "def keyword"
    ],
    "parameter": [
        "parameters", "argument", "arguments",
        "function parameter", "input parameter"
    ],
    "return": [
        "returns", "return value", "return statement",
        "returning a value", "gives back a value",
        "produces a result"
    ],
    "reusability": [
        "reuse", "reusable", "code reuse",
        "avoid code duplication", "reusing code"
    ],
    "reuse": [
        "reusability", "reusable", "code reuse",
        "avoid code duplication"
    ],

    # Collections
    "ordered": [
        "maintains order", "preserves order",
        "order is preserved", "insertion order",
        "ordered collection", "maintain order",
        "maintain their order", "keep order"
    ],
    "index": [
        "indexing", "indices", "indexed access",
        "access by position", "position based access"
    ],
    "mutable": [
        "can be changed", "can be modified",
        "changeable", "modifiable"
    ],
    "immutable": [
        "cannot be changed", "cannot be modified",
        "unchangeable", "not modifiable"
    ],

    # OOP
    "inheritance": [
        "inherit", "inherits", "inherited",
        "class inheritance"
    ],
    "parent class": [
        "base class", "superclass", "super class"
    ],
    "child class": [
        "derived class", "subclass", "sub class"
    ],
    "override": [
        "overriding",
        "overrides",
        "method overriding",
        "redefine inherited method",
        "redefines inherited method",
        "replace inherited method",
        "specialized behavior",
        "redefine an inherited method",
        "redefines an inherited method"
    ],

    # Exception handling
    "error": [
        "errors", "exception", "exceptions",
        "runtime error", "runtime errors",
        "handle errors", "handle exceptions"
    ],
    "exception": [
        "exceptions", "error", "errors",
        "runtime error", "runtime errors"
    ],
    "try": [
        "try block", "try statement"
    ],
    "except": [
        "except block", "exception handler",
        "exception handling block"
    ],
    "finally": [
        "finally block", "cleanup code",
        "always executes", "always run"
    ],

    # List comprehensions and iteration
    "list comprehension": [
        "list comprehensions",
        "comprehension",
        "comprehensions",
        "create a list using a for loop",
        "list creation using a loop",
        "creating lists with a loop",
        "build lists using a short syntax",
        "build a list using a short syntax",
        "create lists using concise syntax",
        "create a list using concise syntax",
        "short syntax for creating lists",
        "concise way to create a list",
        "concise way of creating a list"
    ],
    "iteration": [
        "iterate",
        "iterating",
        "loop",
        "for each item",
        "traversal",
        "traverse",
        "go through each item",
        "going through each item",
        "process each item",
        "process every item",
        "loop through each item"
    ],
    "iterable": [
        "iterables", "collection of items",
        "sequence of items", "objects that can be iterated"
    ],
    "filtering": [
        "filter", "filters", "filter items",
        "select matching items"
    ],
    "condition": [
        "conditions",
        "conditional",
        "if condition",
        "if statement",
        "conditional check",
        "meets a requirement",
        "meets the requirement",
        "satisfies a requirement",
        "satisfies the condition",
        "check a requirement",
        "check whether an item meets a requirement"
    ],
    "expression": [
        "expressions",
        "evaluate expression",
        "evaluated expression",
        "calculate the output value",
        "calculate an output value",
        "calculate output",
        "compute a value",
        "produce an output value"
    ],

    # Memory management
    "memory management": [
        "manage memory", "manages memory",
        "automatic memory management",
        "object memory", "memory allocation",
        "memory deallocation"
    ],
    "garbage collection": [
        "garbage collector", "gc",
        "collects garbage", "removes unreachable objects",
        "clean up reference cycles",
        "cleans up reference cycles"
    ],
    "reference counting": [
        "reference count", "counts references",
        "counting references",
        "number of references"
    ],
    "reference cycles": [
        "circular references", "circular reference",
        "cyclic references"
    ],

    # Decorators
    "decorator": [
        "decorators", "function decorator",
        "function wrapper"
    ],
    "wrapper": [
        "wrapper function", "nested wrapper",
        "wraps a function"
    ],
    "closure": [
        "enclosing scope",
        "remembers variables from enclosing scope",
        "remembers the enclosing scope",
        "free variables",
        "nested function remembers",
        "nested function retains"
    ],
    "callable": [
        "can be called", "function or class",
        "object that can be called"
    ],

    # Generators
    "generator": [
        "generators", "generator function",
        "generator object"
    ],
    "yield": [
        "yield keyword", "yield statement",
        "pauses execution", "suspends execution",
        "preserves execution state",
        "resumes execution"
    ],
    "lazy evaluation": [
        "lazy", "on demand", "on-demand",
        "one at a time", "only when needed",
        "as requested", "values when requested",
        "produces values one at a time",
        "generates values on demand"
    ],

    "variable": [
    "variables",
    "variable name",
    "variable names",
],

"value": [
    "values",
    "stored value",
    "stored values",
],

"data type": [
    "data types",
    "type of data",
    "types of data",
],
}


# ============================================================
# QUESTION SELECTION
# ============================================================

def generate_interview_question(
    subject,
    question_number,
    previous_answers=None,
    mode="text",
    question_type=None
):
    """
    Select a predefined question from the database.
    No AI or external API is used.
    """

    previous_answers = previous_answers or []

    used_questions = {
        str(item.get("question", "")).strip().lower()
        for item in previous_answers
    }

    questions = InterviewQuestionBank.objects.filter(
        subject__iexact=subject,
        is_active=True
    )

    if not questions.exists():
        raise ValueError(
            f"No interview questions are available for {subject}. "
            "Please add questions to the question bank."
        )

    if question_number <= 4:
        preferred_difficulty = "Beginner"
    elif question_number <= 7:
        preferred_difficulty = "Intermediate"
    else:
        preferred_difficulty = "Advanced"

    available = questions.filter(
        difficulty=preferred_difficulty
    )

    if not available.exists():
        available = questions

    available = [
        item for item in available
        if item.question_text.strip().lower() not in used_questions
    ]

    if not available:
        raise ValueError(
            f"Not enough unique questions for {subject}. "
            "Please add more questions to the question bank."
        )

    selected = random.choice(available)

    return {
        "question": selected.question_text,
        "topic": selected.topic,
        "difficulty": selected.difficulty,
        "question_type": question_type or "Technical question",
    }


# ============================================================
# TEXT NORMALIZATION
# ============================================================

def normalize_text(value):
    """
    Normalize text for consistent keyword matching.
    """

    value = str(value or "").lower()

    value =re.sub(r"[^a-z0-9+#.@]", " ", value)

    value = re.sub(
        r"\s+",
        " ",
        value
    )

    return value.strip()


# ============================================================
# KEYWORD MATCHING
# ============================================================

def contains_phrase(text, phrase):
    """
    Check whether a complete word or phrase exists.
    Prevents partial matches inside unrelated words.
    """

    phrase = normalize_text(phrase)

    if not phrase:
        return False

    pattern = (
        r"(?<![a-z0-9])"
        + re.escape(phrase)
        + r"(?![a-z0-9])"
    )

    return bool(re.search(pattern, text))


def keyword_is_present(answer, keyword):
    """
    Check the expected keyword and its predefined
    synonyms or equivalent expressions.
    """

    normalized_keyword = normalize_text(keyword)

    if not normalized_keyword:
        return False

    # Check the exact expected keyword first.
    if contains_phrase(answer, normalized_keyword):
        return True

    # Check predefined equivalent expressions.
    aliases = KEYWORD_ALIASES.get(
        normalized_keyword,
        []
    )

    for alias in aliases:
        if contains_phrase(answer, alias):
            return True

    return False


# ============================================================
# ANSWER EVALUATION
# ============================================================

def evaluate_interview_answer(
    subject,
    question,
    candidate_answer
):
    """
    Evaluate an answer using predefined weighted keywords,
    synonyms, and equivalent expressions.

    No AI or external API is used.
    """

    question_text = (
        question.question_text
        if hasattr(question, "question_text")
        else str(question)
    )

    bank_question = InterviewQuestionBank.objects.filter(
        subject__iexact=subject,
        question_text=question_text,
        is_active=True
    ).first()

    if not bank_question:
        raise ValueError(
            "The question was not found in the interview question bank."
        )

    answer = normalize_text(candidate_answer)

    word_count = len(answer.split())

    if word_count < 5:
        return {
            "score": 0,
            "ideal_answer": bank_question.reference_answer,
            "mistakes": [
                "Your answer is too short to demonstrate sufficient understanding."
            ],
            "improvement_suggestions": [
                "Explain the concept in more detail.",
                "Include its purpose, working, and a practical example."
            ],
        }

    keywords = bank_question.expected_keywords or []
    weights = bank_question.keyword_weights or {}

    if not keywords:
        raise ValueError(
            "Evaluation keywords are missing for this question."
        )

    matched = []
    missing = []

    total_weight = 0
    earned_weight = 0

    for keyword in keywords:

        keyword_text = str(keyword).strip()

        if not keyword_text:
            continue

        normalized_keyword = normalize_text(keyword_text)

        weight = float(
            weights.get(keyword_text, 1)
        )

        if weight <= 0:
            raise ValueError(
                "Keyword weights must be positive."
            )

        total_weight += weight

        if keyword_is_present(answer, normalized_keyword):
            matched.append(keyword_text)
            earned_weight += weight
        else:
            missing.append(keyword_text)

    if total_weight <= 0:
        raise ValueError(
            "Invalid keyword weights for this question."
        )

    score = round(
        (earned_weight / total_weight) * 10
    )

    # The weighted keyword coverage determines the score.
    # No arbitrary score cap is applied to concise answers.

    mistakes = []

    if missing:
        mistakes.append(
            "These expected concepts were not clearly identified: "
            + ", ".join(missing)
        )
    else:
        mistakes.append(
            "All expected keyword concepts were identified."
        )

    suggestions = []

    if missing:
        suggestions.append(
            "Review and explain these concepts: "
            + ", ".join(missing)
            + "."
        )

    if score < 7:
        suggestions.append(
            "Explain the concept step by step and include "
            "a practical example."
        )
    else:
        suggestions.append(
            "Good explanation. Continue practising with "
            "real-world examples and detailed reasoning."
        )

    return {
        "score": score,
        "ideal_answer": bank_question.reference_answer,
        "mistakes": mistakes,
        "improvement_suggestions": suggestions,
    }


# ============================================================
# INTERVIEW REPORT
# ============================================================

def generate_interview_report(subject, interview_history):
    """
    Generate a final interview report using stored scores.
    No AI or external API is used.
    """

    evaluated = [
        item for item in interview_history
        if item.get("score") is not None
    ]

    if not evaluated:
        return {
            "overall_feedback": "No evaluated answers are available.",
            "strengths": "No strengths identified yet.",
            "areas_to_improve": "No improvement areas identified yet.",
            "recommendations": (
                "Complete an interview to receive recommendations."
            )
        }

    scores = [
        int(item["score"])
        for item in evaluated
    ]

    average = sum(scores) / len(scores)

    if average >= 8:
        feedback = (
            f"Excellent performance in {subject}. "
            "You demonstrated strong knowledge across "
            "the evaluated questions."
        )
    elif average >= 6:
        feedback = (
            f"Good effort in {subject}. "
            "You understand several important concepts, "
            "but some areas need improvement."
        )
    elif average >= 4:
        feedback = (
            f"You have a basic understanding of {subject}. "
            "More practice and revision will help improve "
            "your performance."
        )
    else:
        feedback = (
            f"You need more preparation in {subject}. "
            "Review the fundamentals and practise "
            "answering technical questions."
        )

    strengths = []
    areas_to_improve = []

    for item in evaluated:

        topic = item.get("topic") or "General concepts"
        score = int(item["score"])

        if score >= 7 and topic not in strengths:
            strengths.append(topic)

        elif score < 7 and topic not in areas_to_improve:
            areas_to_improve.append(topic)

    recommendations = []

    if average < 7:
        recommendations.append(
            f"Revise the fundamental concepts of {subject}."
        )

    if areas_to_improve:
        recommendations.append(
            "Practise these topics: "
            + ", ".join(areas_to_improve)
            + "."
        )

    if average >= 7:
        recommendations.append(
            "Continue practising advanced questions "
            "and real-world scenarios."
        )

    return {
        "overall_feedback": feedback,
        "strengths": (
            ", ".join(strengths)
            if strengths
            else "No strong topics identified yet."
        ),
        "areas_to_improve": (
            ", ".join(areas_to_improve)
            if areas_to_improve
            else "No major improvement areas identified."
        ),
        "recommendations": " ".join(recommendations)
    }
