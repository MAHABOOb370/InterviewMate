import os
import json
import urllib.request
import urllib.error

from django.utils import timezone
from django.db import transaction

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import generics, permissions, status
from rest_framework_simplejwt.views import TokenObtainPairView

from .models import (
    InterviewSession,
    InterviewQuestion,
    InterviewAnswer,
    InterviewResult,
    LessonProgress,
    QuizAttempt,
    PracticeTestQuestion,
    PracticeTestAttempt,
    PracticeTestAnswer
)

from .serializers import (
    InterviewSessionSerializer,
    RegisterSerializer,
    EmailTokenObtainPairSerializer,
    LessonProgressSerializer,
    QuizAttemptSerializer,
    PracticeTestQuestionSerializer,
    PracticeTestAttemptSerializer
)

from .services.interview_service import (
    generate_interview_question,
    evaluate_interview_answer,
    generate_interview_report
)


# =====================================================
# AI MOCK INTERVIEW QUESTION CATEGORY PLANS
# =====================================================

TEXT_QUESTION_PLAN = {
    1: "Concept explanation",
    2: "Practical usage",
    3: "Coding challenge",
    4: "Output prediction",
    5: "Debugging",
    6: "Real-world scenario",
    7: "Practical implementation",
    8: "Advanced technical concepts",
    9: "Problem-solving and optimization",
    10: "Project-based question"
}


VOICE_QUESTION_PLAN = {
    1: "Technical concept explanation",
    2: "Practical application",
    3: "Explain program behaviour",
    4: "Technical reasoning",
    5: "Debugging approach",
    6: "Real-world scenario",
    7: "Implementation approach",
    8: "Advanced technical concepts",
    9: "Problem-solving",
    10: "Project discussion"
}


def get_interview_question_type(mode, question_number):

    plans = {
        "text": TEXT_QUESTION_PLAN,
        "voice": VOICE_QUESTION_PLAN
    }

    if mode not in plans:
        raise ValueError("Invalid interview mode.")

    if question_number not in plans[mode]:
        raise ValueError("Invalid interview question number.")

    return plans[mode][question_number]


# =====================================================
# CANDIDATE REGISTRATION
# =====================================================

class RegisterView(generics.CreateAPIView):

    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]


# =====================================================
# INTERVIEW SESSIONS
# =====================================================

class InterviewSessionListCreateView(generics.ListCreateAPIView):

    serializer_class = InterviewSessionSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):

        return InterviewSession.objects.filter(
            user=self.request.user
        ).order_by('-started_at')

    def perform_create(self, serializer):

        serializer.save(user=self.request.user)


# =====================================================
# EMAIL LOGIN
# =====================================================

class EmailLoginView(TokenObtainPairView):

    serializer_class = EmailTokenObtainPairSerializer


# =====================================================
# CANDIDATE PROFILE
# =====================================================

class CandidateProfileView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        user = request.user

        return Response({
            "id": user.id,
            "full_name": user.first_name,
            "email": user.email,
        })


# =====================================================
# LEARNING PROGRESS
# =====================================================

class LessonProgressView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        queryset = LessonProgress.objects.filter(
            user=request.user
        ).order_by('-completed_at')

        subject = request.query_params.get('subject')
        level = request.query_params.get('level')

        if subject:
            queryset = queryset.filter(subject=subject)

        if level:
            queryset = queryset.filter(level=level)

        serializer = LessonProgressSerializer(
            queryset,
            many=True
        )

        return Response(serializer.data)

    def post(self, request):

        serializer = LessonProgressSerializer(
            data=request.data
        )

        serializer.is_valid(raise_exception=True)

        data = serializer.validated_data

        progress, created = LessonProgress.objects.update_or_create(
            user=request.user,
            subject=data['subject'],
            level=data['level'],
            topic_key=data['topic_key'],
            defaults={
                'topic_title': data['topic_title'],
                'is_completed': data.get('is_completed', True),
            }
        )

        response_serializer = LessonProgressSerializer(progress)

        return Response(
            response_serializer.data,
            status=(
                status.HTTP_201_CREATED
                if created
                else status.HTTP_200_OK
            )
        )


# =====================================================
# QUIZ ATTEMPTS
# =====================================================

class QuizAttemptView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        queryset = QuizAttempt.objects.filter(
            user=request.user
        ).order_by('-attempted_at')

        subject = request.query_params.get('subject')
        level = request.query_params.get('level')

        if subject:
            queryset = queryset.filter(subject=subject)

        if level:
            queryset = queryset.filter(level=level)

        serializer = QuizAttemptSerializer(
            queryset,
            many=True
        )

        return Response(serializer.data)

    def post(self, request):

        serializer = QuizAttemptSerializer(
            data=request.data
        )

        serializer.is_valid(raise_exception=True)

        data = serializer.validated_data

        score = data['score']
        total_questions = data['total_questions']

        if total_questions <= 0:

            return Response(
                {"error": "Total questions must be greater than zero."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if score > total_questions:

            return Response(
                {"error": "Score cannot exceed total questions."},
                status=status.HTTP_400_BAD_REQUEST
            )

        percentage = round(
            (score / total_questions) * 100,
            2
        )

        quiz_attempt = serializer.save(
            user=request.user,
            percentage=percentage
        )

        return Response(
            QuizAttemptSerializer(quiz_attempt).data,
            status=status.HTTP_201_CREATED
        )


# =====================================================
# PRACTICE TEST - START TEST
# =====================================================

class StartPracticeTestView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        subject = request.data.get('subject')
        level = request.data.get('level')
        total_questions = request.data.get('questionCount')
        duration = request.data.get('duration')

        valid_subjects = [
            choice[0]
            for choice in PracticeTestQuestion.SUBJECT_CHOICES
        ]

        valid_levels = [
            choice[0]
            for choice in InterviewSession.LEVEL_CHOICES
        ]

        if subject not in valid_subjects:

            return Response(
                {"error": "Invalid subject."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if level not in valid_levels:

            return Response(
                {"error": "Invalid difficulty level."},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:

            total_questions = int(total_questions)
            duration = int(duration)

        except (TypeError, ValueError):

            return Response(
                {"error": "Invalid question count or duration."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if total_questions not in [10, 15, 20]:

            return Response(
                {"error": "Choose 10, 15 or 20 questions."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if duration not in [10, 15, 20]:

            return Response(
                {"error": "Choose 10, 15 or 20 minutes."},
                status=status.HTTP_400_BAD_REQUEST
            )

        available_questions = PracticeTestQuestion.objects.filter(
            subject=subject,
            level=level
        )

        if available_questions.count() < total_questions:

            return Response(
                {
                    "error": (
                        f"Only {available_questions.count()} questions "
                        f"are available for {subject} - {level}. "
                        f"Please add more questions."
                    )
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        selected_questions = list(
            available_questions.order_by('?')[:total_questions]
        )

        with transaction.atomic():

            attempt = PracticeTestAttempt.objects.create(
                user=request.user,
                subject=subject,
                level=level,
                total_questions=total_questions,
                duration_minutes=duration
            )

            PracticeTestAnswer.objects.bulk_create([
                PracticeTestAnswer(
                    attempt=attempt,
                    question=question
                )
                for question in selected_questions
            ])

        question_serializer = PracticeTestQuestionSerializer(
            selected_questions,
            many=True
        )

        return Response(
            {
                "message": "Practice test started successfully.",
                "attempt": PracticeTestAttemptSerializer(attempt).data,
                "questions": question_serializer.data
            },
            status=status.HTTP_201_CREATED
        )


# =====================================================
# PRACTICE TEST - SUBMIT TEST
# =====================================================

class SubmitPracticeTestView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        attempt_id = request.data.get('attempt_id')
        submitted_answers = request.data.get('answers')

        if not attempt_id:

            return Response(
                {"error": "Attempt ID is required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if not isinstance(submitted_answers, list):

            return Response(
                {"error": "Answers must be provided as a list."},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:

            with transaction.atomic():

                attempt = PracticeTestAttempt.objects.select_for_update().get(
                    id=attempt_id,
                    user=request.user
                )

                if attempt.status == 'completed':

                    return Response(
                        {"error": "This test has already been submitted."},
                        status=status.HTTP_400_BAD_REQUEST
                    )

                answer_records = {
                    answer.question_id: answer
                    for answer in PracticeTestAnswer.objects.filter(
                        attempt=attempt
                    ).select_related('question')
                }

                submitted_ids = set()

                for item in submitted_answers:

                    if not isinstance(item, dict):

                        return Response(
                            {"error": "Invalid answer format."},
                            status=status.HTTP_400_BAD_REQUEST
                        )

                    question_id = item.get('question_id')
                    selected_option = item.get('selected_option', '')

                    if not isinstance(selected_option, str):

                        return Response(
                            {"error": "Invalid selected option."},
                            status=status.HTTP_400_BAD_REQUEST
                        )

                    try:

                        question_id = int(question_id)

                    except (TypeError, ValueError):

                        return Response(
                            {"error": "Invalid question ID."},
                            status=status.HTTP_400_BAD_REQUEST
                        )

                    if question_id in submitted_ids:

                        return Response(
                            {"error": "Duplicate question answers found."},
                            status=status.HTTP_400_BAD_REQUEST
                        )

                    submitted_ids.add(question_id)

                    answer = answer_records.get(question_id)

                    if answer is None:

                        return Response(
                            {"error": "Question does not belong to this test."},
                            status=status.HTTP_400_BAD_REQUEST
                        )

                    answer.selected_option = selected_option.strip()

                    answer.is_correct = (
                        answer.selected_option.upper()
                        == answer.question.correct_option.upper()
                    )

                    answer.save(
                        update_fields=[
                            'selected_option',
                            'is_correct'
                        ]
                    )

                correct_count = sum(
                    1
                    for answer in answer_records.values()
                    if answer.is_correct
                )

                total_questions = attempt.total_questions

                percentage = round(
                    (correct_count / total_questions) * 100,
                    2
                )

                attempt.score = correct_count
                attempt.percentage = percentage
                attempt.status = 'completed'
                attempt.completed_at = timezone.now()

                attempt.save(
                    update_fields=[
                        'score',
                        'percentage',
                        'status',
                        'completed_at'
                    ]
                )

                result_answers = []

                for answer in answer_records.values():

                    result_answers.append({
                        "question_id": answer.question_id,
                        "question_text": answer.question.question_text,
                        "options": answer.question.options,
                        "selected_option": answer.selected_option,
                        "correct_option": answer.question.correct_option,
                        "is_correct": answer.is_correct,
                        "explanation": answer.question.explanation
                    })

        except PracticeTestAttempt.DoesNotExist:

            return Response(
                {"error": "Practice test attempt not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        return Response({
            "message": "Practice test submitted successfully.",
            "result": {
                "attempt_id": attempt.id,
                "subject": attempt.subject,
                "level": attempt.level,
                "total_questions": total_questions,
                "correct_answers": correct_count,
                "wrong_answers": total_questions - correct_count,
                "score": attempt.score,
                "percentage": attempt.percentage,
                "answers": result_answers
            }
        }, status=status.HTTP_200_OK)


# =====================================================
# PRACTICE TEST - ATTEMPT HISTORY
# =====================================================

class PracticeTestHistoryView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        attempts = PracticeTestAttempt.objects.filter(
            user=request.user
        ).order_by('-started_at')

        serializer = PracticeTestAttemptSerializer(
            attempts,
            many=True
        )

        return Response(serializer.data)


# =====================================================
# JAVA CODE EXECUTION
# =====================================================

class JavaCodeExecutionView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        code = request.data.get("code", "")
        stdin = request.data.get("stdin", "")

        if not isinstance(code, str) or not code.strip():

            return Response(
                {"error": "Please enter Java code."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if len(code) > 20000:

            return Response(
                {"error": "Java code is too long."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if not isinstance(stdin, str) or len(stdin) > 5000:

            return Response(
                {"error": "Invalid standard input."},
                status=status.HTTP_400_BAD_REQUEST
            )

        client_id = os.getenv("JDOODLE_CLIENT_ID")
        client_secret = os.getenv("JDOODLE_CLIENT_SECRET")

        if not client_id or not client_secret:

            return Response(
                {"error": "Java execution service is not configured."},
                status=status.HTTP_503_SERVICE_UNAVAILABLE
            )

        payload = {
            "clientId": client_id,
            "clientSecret": client_secret,
            "script": code,
            "language": "java",
            "versionIndex": "5",
            "stdin": stdin
        }

        try:

            data = json.dumps(payload).encode("utf-8")

            api_request = urllib.request.Request(
                "https://api.jdoodle.com/v1/execute",
                data=data,
                headers={
                    "Content-Type": "application/json"
                },
                method="POST"
            )

            with urllib.request.urlopen(
                api_request,
                timeout=30
            ) as api_response:

                result = json.loads(
                    api_response.read().decode("utf-8")
                )

            return Response({
                "output": result.get("output", ""),
                "statusCode": result.get("statusCode"),
                "memory": result.get("memory"),
                "cpuTime": result.get("cpuTime")
            })

        except urllib.error.HTTPError:

            return Response(
                {"error": "Java execution service rejected the request."},
                status=status.HTTP_502_BAD_GATEWAY
            )

        except urllib.error.URLError:

            return Response(
                {"error": "Unable to connect to Java execution service."},
                status=status.HTTP_502_BAD_GATEWAY
            )

        except TimeoutError:

            return Response(
                {"error": "Java execution timed out. Please try again."},
                status=status.HTTP_504_GATEWAY_TIMEOUT
            )

        except (json.JSONDecodeError, UnicodeDecodeError):

            return Response(
                {"error": "Invalid response from Java execution service."},
                status=status.HTTP_502_BAD_GATEWAY
            )


# =====================================================
# AI MOCK INTERVIEW - START
# =====================================================

class StartMockInterviewView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        subject = request.data.get("subject")
        mode = request.data.get("mode")

        valid_subjects = [
            choice[0]
            for choice in InterviewSession.SUBJECT_CHOICES
        ]

        if subject not in valid_subjects:

            return Response(
                {"error": "Invalid interview subject."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if mode not in ["text", "voice"]:

            return Response(
                {"error": "Select Text or Voice Interview."},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:

            question_type = get_interview_question_type(
                mode,
                1
            )

            question_data = generate_interview_question(
                subject=subject,
                question_number=1,
                previous_answers=[],
                mode=mode,
                question_type=question_type
            )

            with transaction.atomic():

                session = InterviewSession.objects.create(
                    user=request.user,
                    subject=subject,
                    interview_mode=mode,
                    total_questions=10,
                    status="in_progress"
                )

                question = InterviewQuestion.objects.create(
                    session=session,
                    question_text=question_data["question"],
                    question_number=1,
                    topic=question_data["topic"],
                    difficulty=question_data["difficulty"]
                )

                InterviewAnswer.objects.create(
                    question=question
                )

            return Response(
                {
                    "message": "AI Mock Interview started successfully.",
                    "session_id": session.id,
                    "subject": session.subject,
                    "mode": session.interview_mode,
                    "total_questions": 10,
                    "current_question": {
                        "id": question.id,
                        "question_number": question.question_number,
                        "question": question.question_text,
                        "topic": question.topic,
                        "difficulty": question.difficulty
                    }
                },
                status=status.HTTP_201_CREATED
            )

        except Exception as e:

            print("MOCK INTERVIEW START ERROR:", repr(e))

            return Response(
                {
                    "error": "Unable to start the interview. Please try again."
                },
                status=status.HTTP_503_SERVICE_UNAVAILABLE
            )


# =====================================================
# AI MOCK INTERVIEW - SUBMIT ANSWER
# =====================================================

class SubmitMockInterviewAnswerView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        session_id = request.data.get("session_id")
        question_id = request.data.get("question_id")
        candidate_answer = request.data.get("answer")

        if not session_id or not question_id:

            return Response(
                {"error": "Session ID and question ID are required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if (
            not isinstance(candidate_answer, str)
            or not candidate_answer.strip()
        ):

            return Response(
                {"error": "Please submit your answer."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if len(candidate_answer) > 10000:

            return Response(
                {"error": "Answer is too long. Maximum 10000 characters."},
                status=status.HTTP_400_BAD_REQUEST
            )

        question = InterviewQuestion.objects.filter(
            id=question_id,
            session_id=session_id,
            session__user=request.user
        ).select_related("session").first()

        if question is None:

            return Response(
                {"error": "Interview question not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        session = question.session

        if session.status != "in_progress":

            return Response(
                {"error": "This interview is no longer active."},
                status=status.HTTP_400_BAD_REQUEST
            )

        answer_record = InterviewAnswer.objects.filter(
            question=question
        ).first()

        if answer_record is not None and answer_record.score is not None:

            return Response(
                {"error": "This question has already been answered."},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:

            evaluation = evaluate_interview_answer(
                subject=session.subject,
                question=question.question_text,
                candidate_answer=candidate_answer.strip()
            )

            with transaction.atomic():

                locked_question = InterviewQuestion.objects.select_for_update().get(
                    id=question.id,
                    session__user=request.user
                )

                answer_record, created = InterviewAnswer.objects.get_or_create(
                    question=locked_question
                )

                if answer_record.score is not None:

                    return Response(
                        {"error": "This question has already been answered."},
                        status=status.HTTP_400_BAD_REQUEST
                    )

                answer_record.answer_text = candidate_answer.strip()
                answer_record.is_skipped = False
                answer_record.score = evaluation["score"]
                answer_record.ideal_answer = evaluation["ideal_answer"]
                answer_record.mistakes = evaluation["mistakes"]
                answer_record.improvement_suggestions = (
                    evaluation["improvement_suggestions"]
                )
                answer_record.evaluated_at = timezone.now()

                answer_record.save()

            return Response(
                {
                    "message": "Answer evaluated successfully.",
                    "question_number": question.question_number,
                    "score": evaluation["score"],
                    "ideal_answer": evaluation["ideal_answer"],
                    "mistakes": evaluation["mistakes"],
                    "improvement_suggestions": (
                        evaluation["improvement_suggestions"]
                    )
                },
                status=status.HTTP_200_OK
            )

        except Exception as e:

            print("MOCK INTERVIEW ANSWER ERROR:", repr(e))

            return Response(
                {
                    "error": (
                        "Unable to evaluate your answer. "
                        "Please try again."
                    )
                },
                status=status.HTTP_503_SERVICE_UNAVAILABLE
            )


# =====================================================
# AI MOCK INTERVIEW - NEXT QUESTION
# =====================================================

class NextMockInterviewQuestionView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        session_id = request.data.get("session_id")

        if not session_id:

            return Response(
                {"error": "Session ID is required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        session = InterviewSession.objects.filter(
            id=session_id,
            user=request.user
        ).first()

        if session is None:

            return Response(
                {"error": "Interview session not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        if session.status != "in_progress":

            return Response(
                {"error": "This interview is no longer active."},
                status=status.HTTP_400_BAD_REQUEST
            )

        previous_questions = list(
            InterviewQuestion.objects.filter(
                session=session
            ).order_by("question_number")
        )

        current_count = len(previous_questions)

        if current_count >= session.total_questions:

            return Response(
                {
                    "message": "All interview questions are completed.",
                    "completed": True
                },
                status=status.HTTP_200_OK
            )

        latest_question = (
            previous_questions[-1]
            if previous_questions
            else None
        )

        if latest_question is None:

            return Response(
                {"error": "No previous interview question found."},
                status=status.HTTP_400_BAD_REQUEST
            )

        latest_answer = InterviewAnswer.objects.filter(
            question=latest_question,
            score__isnull=False
        ).first()

        if latest_answer is None:

            return Response(
                {
                    "error": "Please submit your previous answer first."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        interview_history = []

        for question in previous_questions:

            answer = InterviewAnswer.objects.filter(
                question=question,
                score__isnull=False
            ).first()

            if answer is not None:

                interview_history.append({
                    "question": question.question_text,
                    "topic": question.topic,
                    "difficulty": question.difficulty,
                    "candidate_answer": answer.answer_text,
                    "score": answer.score,
                    "mistakes": answer.mistakes
                })

        next_question_number = current_count + 1

        try:

            question_type = get_interview_question_type(
                session.interview_mode,
                next_question_number
            )

            question_data = generate_interview_question(
                subject=session.subject,
                question_number=next_question_number,
                previous_answers=interview_history,
                mode=session.interview_mode,
                question_type=question_type
            )

            with transaction.atomic():

                session = InterviewSession.objects.select_for_update().get(
                    id=session_id,
                    user=request.user
                )

                existing_count = InterviewQuestion.objects.filter(
                    session=session
                ).count()

                if existing_count >= session.total_questions:

                    return Response(
                        {
                            "message": "All interview questions are completed.",
                            "completed": True
                        },
                        status=status.HTTP_200_OK
                    )

                if InterviewQuestion.objects.filter(
                    session=session,
                    question_number=next_question_number
                ).exists():

                    return Response(
                        {
                            "error": (
                                "This question has already been generated. "
                                "Please refresh."
                            )
                        },
                        status=status.HTTP_409_CONFLICT
                    )

                question = InterviewQuestion.objects.create(
                    session=session,
                    question_text=question_data["question"],
                    question_number=next_question_number,
                    topic=question_data["topic"],
                    difficulty=question_data["difficulty"]
                )

                InterviewAnswer.objects.create(
                    question=question
                )

            return Response(
                {
                    "message": "Next question generated successfully.",
                    "completed": False,
                    "question": {
                        "id": question.id,
                        "question_number": question.question_number,
                        "question": question.question_text,
                        "topic": question.topic,
                        "difficulty": question.difficulty
                    }
                },
                status=status.HTTP_201_CREATED
            )

        except Exception as e:

            print("NEXT MOCK INTERVIEW QUESTION ERROR:", repr(e))

            return Response(
                {
                    "error": (
                        "Unable to generate the next question. "
                        "Please try again."
                    )
                },
                status=status.HTTP_503_SERVICE_UNAVAILABLE
            )


# =====================================================
# AI MOCK INTERVIEW - FINISH
# =====================================================

class FinishMockInterviewView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        session_id = request.data.get("session_id")

        if not session_id:

            return Response(
                {"error": "Session ID is required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        session = InterviewSession.objects.filter(
            id=session_id,
            user=request.user
        ).first()

        if session is None:

            return Response(
                {"error": "Interview session not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        if session.status == "completed":

            return Response(
                {"error": "This interview has already been completed."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if session.status != "in_progress":

            return Response(
                {"error": "This interview is not active."},
                status=status.HTTP_400_BAD_REQUEST
            )

        questions = list(
            InterviewQuestion.objects.filter(
                session=session
            ).order_by("question_number")
        )

        if len(questions) != session.total_questions:

            return Response(
                {
                    "error": (
                        f"Complete all {session.total_questions} "
                        "questions before finishing the interview."
                    )
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        answers = list(
            InterviewAnswer.objects.filter(
                question__session=session
            ).select_related("question")
        )

        evaluated_answers = [
            answer for answer in answers
            if answer.score is not None
        ]

        if len(evaluated_answers) != session.total_questions:

            return Response(
                {
                    "error": (
                        "Please submit all interview answers "
                        "before finishing."
                    )
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        total_answered = len(evaluated_answers)

        total_skipped = sum(
            1 for answer in answers if answer.is_skipped
        )

        total_score = sum(
            answer.score for answer in evaluated_answers
        )

        maximum_score = session.total_questions * 10

        percentage = round(
            (total_score / maximum_score) * 100,
            2
        )

        interview_history = []

        for answer in evaluated_answers:

            interview_history.append({
                "question": answer.question.question_text,
                "topic": answer.question.topic,
                "difficulty": answer.question.difficulty,
                "candidate_answer": answer.answer_text,
                "score": answer.score,
                "ideal_answer": answer.ideal_answer,
                "mistakes": answer.mistakes,
                "improvement_suggestions": (
                    answer.improvement_suggestions
                )
            })

        try:

            report = generate_interview_report(
                subject=session.subject,
                interview_history=interview_history
            )

            with transaction.atomic():

                locked_session = InterviewSession.objects.select_for_update().get(
                    id=session_id,
                    user=request.user
                )

                if locked_session.status != "in_progress":

                    return Response(
                        {"error": "This interview is no longer active."},
                        status=status.HTTP_400_BAD_REQUEST
                    )

                result = InterviewResult.objects.create(
                    session=locked_session,
                    total_answered=total_answered,
                    total_skipped=total_skipped,
                    total_score=total_score,
                    maximum_score=maximum_score,
                    percentage=percentage,
                    overall_feedback=report["overall_feedback"],
                    strengths=report["strengths"],
                    areas_to_improve=(
                        report["areas_to_improve"]
                        + "\n\nRecommendations:\n"
                        + report["recommendations"]
                    )
                )

                locked_session.status = "completed"
                locked_session.completed_at = timezone.now()

                locked_session.save(
                    update_fields=["status", "completed_at"]
                )

            return Response(
                {
                    "message": "Mock interview completed successfully.",
                    "result": {
                        "session_id": session.id,
                        "subject": session.subject,
                        "total_questions": session.total_questions,
                        "total_answered": result.total_answered,
                        "total_skipped": result.total_skipped,
                        "total_score": result.total_score,
                        "maximum_score": result.maximum_score,
                        "percentage": result.percentage,
                        "overall_feedback": result.overall_feedback,
                        "strengths": result.strengths,
                        "areas_to_improve": result.areas_to_improve
                    }
                },
                status=status.HTTP_201_CREATED
            )

        except Exception as e:

            print("MOCK INTERVIEW FINISH ERROR:", repr(e))

            return Response(
                {
                    "error": (
                        "Unable to generate the final report. "
                        "Please try again."
                    )
                },
                status=status.HTTP_503_SERVICE_UNAVAILABLE
            )


# =====================================================
# AI MOCK INTERVIEW - RESULT
# =====================================================

class MockInterviewResultView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, session_id):

        session = InterviewSession.objects.filter(
            id=session_id,
            user=request.user
        ).first()

        if session is None:
            return Response(
                {"error": "Interview session not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        try:
            result = InterviewResult.objects.get(session=session)

        except InterviewResult.DoesNotExist:
            return Response(
                {"error": "Interview result is not available yet."},
                status=status.HTTP_404_NOT_FOUND
            )

        return Response({
            "session_id": session.id,
            "subject": session.subject,
            "status": session.status,
            "total_questions": session.total_questions,
            "total_answered": result.total_answered,
            "total_skipped": result.total_skipped,
            "total_score": result.total_score,
            "maximum_score": result.maximum_score,
            "percentage": result.percentage,
            "overall_feedback": result.overall_feedback,
            "strengths": result.strengths,
            "areas_to_improve": result.areas_to_improve,
            "created_at": result.created_at
        })

# =====================================================
# MOCK INTERVIEW - HISTORY
# =====================================================

class MockInterviewHistoryView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        sessions = (
            InterviewSession.objects
            .filter(
                user=request.user,
                status="completed",
                result__isnull=False
            )
            .select_related("result")
            .order_by("-completed_at")
        )

        subject = request.query_params.get("subject")

        if subject:
            sessions = sessions.filter(subject=subject)

        history = []

        for session in sessions:

            result = session.result

            history.append({
                "session_id": session.id,
                "subject": session.subject,
                "level": session.level,
                "interview_mode": session.interview_mode,
                "status": session.status,
                "total_questions": session.total_questions,
                "total_answered": result.total_answered,
                "total_skipped": result.total_skipped,
                "total_score": result.total_score,
                "maximum_score": result.maximum_score,
                "percentage": result.percentage,
                "overall_feedback": result.overall_feedback,
                "strengths": result.strengths,
                "areas_to_improve": result.areas_to_improve,
                "completed_at": session.completed_at,
                "created_at": result.created_at
            })

        return Response(history)
