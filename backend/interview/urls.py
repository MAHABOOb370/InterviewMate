
from django.urls import path

from rest_framework_simplejwt.views import (
    TokenRefreshView,
    TokenBlacklistView,
)

from .views import (
    RegisterView,
    EmailLoginView,
    InterviewSessionListCreateView,
    CandidateProfileView,
    LessonProgressView,
    QuizAttemptView,
    JavaCodeExecutionView,
    StartPracticeTestView,
    SubmitPracticeTestView,
    PracticeTestHistoryView,
    StartMockInterviewView,
    SubmitMockInterviewAnswerView,
    NextMockInterviewQuestionView,
    FinishMockInterviewView,
    MockInterviewResultView,
    MockInterviewHistoryView,
)


urlpatterns = [

    # Candidate Registration
    path(
        'register/',
        RegisterView.as_view(),
        name='register'
    ),

    # Email Login
    path(
        'token/',
        EmailLoginView.as_view(),
        name='token'
    ),

    # JWT Refresh
    path(
        'token/refresh/',
        TokenRefreshView.as_view(),
        name='token-refresh'
    ),

    # JWT Logout
    path(
        'logout/',
        TokenBlacklistView.as_view(),
        name='logout'
    ),

    # Interview Sessions
    path(
        'sessions/',
        InterviewSessionListCreateView.as_view(),
        name='interview-sessions'
    ),

    # Candidate Profile
    path(
        'profile/',
        CandidateProfileView.as_view(),
        name='candidate-profile'
    ),

    # Learning Progress
    path(
        'learning/progress/',
        LessonProgressView.as_view(),
        name='learning-progress'
    ),

    # Quiz Attempts
    path(
        'learning/quizzes/',
        QuizAttemptView.as_view(),
        name='quiz-attempts'
    ),

    # Java Code Execution
    path(
        'java/execute/',
        JavaCodeExecutionView.as_view(),
        name='java-code-execution'
    ),

    # -------------------------------
    # PRACTICE TEST APIs
    # -------------------------------

    # Start Practice Test
    path(
        'practice-tests/start/',
        StartPracticeTestView.as_view(),
        name='practice-test-start'
    ),

    # Submit Practice Test
    path(
        'practice-tests/submit/',
        SubmitPracticeTestView.as_view(),
        name='practice-test-submit'
    ),

    # Practice Test History
    path(
        'practice-tests/history/',
        PracticeTestHistoryView.as_view(),
        name='practice-test-history'
    ),

    path(
    'mock-interview/start/',
    StartMockInterviewView.as_view(),
    name='start-mock-interview'
    ),

    path(
    'mock-interview/answer/',
    SubmitMockInterviewAnswerView.as_view(),
    name='submit-mock-interview-answer'
    ),

    path(
    'mock-interview/next/',
    NextMockInterviewQuestionView.as_view(),
    name='next-mock-interview-question'
    ),

    path(
    'mock-interview/finish/',
    FinishMockInterviewView.as_view(),
    name='finish-mock-interview'
),

path(
    'mock-interview/result/<int:session_id>/',
    MockInterviewResultView.as_view(),
    name='mock-interview-result'
),

path(
    'mock-interview/history/',
    MockInterviewHistoryView.as_view(),
    name='mock-interview-history'
),


]
