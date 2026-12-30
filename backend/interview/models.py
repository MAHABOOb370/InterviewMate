
from django.db import models
from django.contrib.auth.models import User


class InterviewSession(models.Model):

    SUBJECT_CHOICES = [
    ('Python', 'Python'),
    ('Java', 'Java'),
    ('SQL', 'SQL'),
    ('HTML & CSS', 'HTML & CSS'),
    ('JavaScript', 'JavaScript'),
    ('Django', 'Django'),
    ('React', 'React'),
    ('Software Testing', 'Software Testing'),

    # Keep older options for existing interview records
    ('React.js', 'React.js'),
    ('Manual Testing', 'Manual Testing'),
    ('Automation Testing', 'Automation Testing'),
    ('HR Interview', 'HR Interview'),
    ('Aptitude', 'Aptitude'),
]

    LEVEL_CHOICES = [
        ('Beginner', 'Beginner'),
        ('Intermediate', 'Intermediate'),
        ('Advanced', 'Advanced'),
    ]

    INTERVIEW_MODES = [
        ('text', 'Text Interview'),
        ('voice', 'Voice Interview'),
    ]

    STATUS_CHOICES = [
        ('in_progress', 'In Progress'),
        ('completed', 'Completed'),
        ('abandoned', 'Abandoned'),
    ]

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='interview_sessions'
    )

    subject = models.CharField(
        max_length=100,
        choices=SUBJECT_CHOICES,
        default='Python'
    )

    level = models.CharField(
        max_length=20,
        choices=LEVEL_CHOICES,
        default='Beginner'
    )

    interview_mode = models.CharField(
        max_length=10,
        choices=INTERVIEW_MODES,
        default='text'
    )

    total_questions = models.PositiveIntegerField(default=5)

    attempt_number = models.PositiveIntegerField(default=1)

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='in_progress'
    )

    started_at = models.DateTimeField(auto_now_add=True)

    completed_at = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return f"{self.user.username} - {self.subject} - {self.level}"


class InterviewQuestion(models.Model):

    session = models.ForeignKey(
        InterviewSession,
        on_delete=models.CASCADE,
        related_name='questions'
    )

    question_text = models.TextField()

    question_number = models.PositiveIntegerField()

    topic = models.CharField(max_length=100, blank=True)

    difficulty = models.CharField(
        max_length=20,
        choices=InterviewSession.LEVEL_CHOICES,
        default='Beginner'
    )

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['question_number']
        constraints = [
            models.UniqueConstraint(
                fields=['session', 'question_number'],
                name='unique_question_number_per_session'
            )
        ]

    def __str__(self):
        return f"{self.session.subject} - Question {self.question_number}"

class InterviewQuestionBank(models.Model):

    SUBJECT_CHOICES = InterviewSession.SUBJECT_CHOICES
    LEVEL_CHOICES = InterviewSession.LEVEL_CHOICES

    subject = models.CharField(
        max_length=100,
        choices=SUBJECT_CHOICES
    )

    difficulty = models.CharField(
        max_length=20,
        choices=LEVEL_CHOICES
    )

    question_text = models.TextField()

    topic = models.CharField(max_length=100)

    expected_keywords = models.JSONField(default=list)

    keyword_weights = models.JSONField(default=dict)

    reference_answer = models.TextField()

    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.subject} - {self.difficulty} - {self.topic}"

class InterviewAnswer(models.Model):

    question = models.OneToOneField(
        InterviewQuestion,
        on_delete=models.CASCADE,
        related_name='answer'
    )

    answer_text = models.TextField(blank=True)

    is_skipped = models.BooleanField(default=False)

    score = models.PositiveSmallIntegerField(
        null=True,
        blank=True
    )

    ideal_answer = models.TextField(blank=True)

    mistakes = models.TextField(blank=True)

    improvement_suggestions = models.TextField(blank=True)

    submitted_at = models.DateTimeField(auto_now_add=True)

    evaluated_at = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return f"Answer to Question {self.question.question_number}"


class InterviewResult(models.Model):

    session = models.OneToOneField(
        InterviewSession,
        on_delete=models.CASCADE,
        related_name='result'
    )

    total_answered = models.PositiveIntegerField(default=0)

    total_skipped = models.PositiveIntegerField(default=0)

    total_score = models.PositiveIntegerField(default=0)

    maximum_score = models.PositiveIntegerField(default=0)

    percentage = models.FloatField(default=0.0)

    overall_feedback = models.TextField(blank=True)

    strengths = models.TextField(blank=True)

    areas_to_improve = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.session.subject} - {self.session.user.username} - Result"

class LessonProgress(models.Model):

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='lesson_progress'
    )

    subject = models.CharField(max_length=100, default='Python')

    level = models.CharField(
        max_length=20,
        choices=InterviewSession.LEVEL_CHOICES,
        default='Beginner'
    )

    topic_key = models.CharField(max_length=100)

    topic_title = models.CharField(max_length=200)

    is_completed = models.BooleanField(default=True)

    completed_at = models.DateTimeField(auto_now=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['user', 'subject', 'level', 'topic_key'],
                name='unique_user_lesson_progress'
            )
        ]

    def __str__(self):
        return f"{self.user.username} - {self.topic_title}"


class QuizAttempt(models.Model):

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='quiz_attempts'
    )

    subject = models.CharField(max_length=100, default='Python')

    level = models.CharField(
        max_length=20,
        choices=InterviewSession.LEVEL_CHOICES,
        default='Beginner'
    )

    quiz_name = models.CharField(max_length=200)

    score = models.PositiveIntegerField(default=0)

    total_questions = models.PositiveIntegerField(default=0)

    percentage = models.FloatField(default=0.0)

    attempted_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.quiz_name} - {self.score}"


class PracticeTestQuestion(models.Model):

    SUBJECT_CHOICES = [
        ('Python', 'Python'),
        ('Java', 'Java'),
        ('SQL', 'SQL'),
        ('HTML & CSS', 'HTML & CSS'),
        ('JavaScript', 'JavaScript'),
        ('Django', 'Django'),
        ('React', 'React'),
        ('Software Testing', 'Software Testing'),
    ]

    subject = models.CharField(
        max_length=100,
        choices=SUBJECT_CHOICES
    )

    level = models.CharField(
        max_length=20,
        choices=InterviewSession.LEVEL_CHOICES
    )

    question_text = models.TextField()

    options = models.JSONField(default=list)

    correct_option = models.CharField(max_length=1)

    explanation = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.subject} - {self.level}"


class PracticeTestAttempt(models.Model):

    STATUS_CHOICES = [
        ('in_progress', 'In Progress'),
        ('completed', 'Completed'),
    ]

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='practice_test_attempts'
    )

    subject = models.CharField(max_length=100)

    level = models.CharField(
        max_length=20,
        choices=InterviewSession.LEVEL_CHOICES
    )

    total_questions = models.PositiveIntegerField()

    duration_minutes = models.PositiveIntegerField()

    score = models.PositiveIntegerField(default=0)

    percentage = models.FloatField(default=0.0)

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='in_progress'
    )

    started_at = models.DateTimeField(auto_now_add=True)

    completed_at = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return f"{self.user.username} - {self.subject} Practice Test"


class PracticeTestAnswer(models.Model):

    attempt = models.ForeignKey(
        PracticeTestAttempt,
        on_delete=models.CASCADE,
        related_name='answers'
    )

    question = models.ForeignKey(
        PracticeTestQuestion,
        on_delete=models.CASCADE,
        related_name='practice_answers'
    )

    selected_option = models.CharField(
        max_length=1,
        blank=True
    )

    is_correct = models.BooleanField(default=False)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['attempt', 'question'],
                name='unique_practice_answer'
            )
        ]

    def __str__(self):
        return f"{self.attempt.user.username} - Practice Answer"