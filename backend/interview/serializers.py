
import re

from django.contrib.auth import authenticate
from django.contrib.auth.models import User

from rest_framework import serializers
from rest_framework.exceptions import AuthenticationFailed
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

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


# -------------------------------
# INTERVIEW SERIALIZERS
# -------------------------------

class InterviewSessionSerializer(serializers.ModelSerializer):

    class Meta:
        model = InterviewSession
        fields = '__all__'

        read_only_fields = [
            'id',
            'user',
            'attempt_number',
            'status',
            'started_at',
            'completed_at'
        ]


class InterviewQuestionSerializer(serializers.ModelSerializer):

    class Meta:
        model = InterviewQuestion
        fields = '__all__'

        read_only_fields = [
            'id',
            'session',
            'created_at'
        ]


class InterviewAnswerSerializer(serializers.ModelSerializer):

    class Meta:
        model = InterviewAnswer
        fields = '__all__'

        read_only_fields = [
            'id',
            'score',
            'ideal_answer',
            'mistakes',
            'improvement_suggestions',
            'submitted_at',
            'evaluated_at'
        ]


class InterviewResultSerializer(serializers.ModelSerializer):

    class Meta:
        model = InterviewResult
        fields = '__all__'
        read_only_fields = '__all__'


# -------------------------------
# LEARNING PROGRESS SERIALIZER
# -------------------------------

class LessonProgressSerializer(serializers.ModelSerializer):

    class Meta:
        model = LessonProgress
        fields = [
            'id',
            'subject',
            'level',
            'topic_key',
            'topic_title',
            'is_completed',
            'completed_at'
        ]

        read_only_fields = [
            'id',
            'completed_at'
        ]


# -------------------------------
# QUIZ ATTEMPT SERIALIZER
# -------------------------------

class QuizAttemptSerializer(serializers.ModelSerializer):

    class Meta:
        model = QuizAttempt
        fields = [
            'id',
            'subject',
            'level',
            'quiz_name',
            'score',
            'total_questions',
            'percentage',
            'attempted_at'
        ]

        read_only_fields = [
            'id',
            'attempted_at'
        ]


# -------------------------------
# PRACTICE TEST SERIALIZERS
# -------------------------------

class PracticeTestQuestionSerializer(serializers.ModelSerializer):

    class Meta:
        model = PracticeTestQuestion
        fields = [
            'id',
            'subject',
            'level',
            'question_text',
            'options'
        ]

        read_only_fields = fields


class PracticeTestAttemptSerializer(serializers.ModelSerializer):

    class Meta:
        model = PracticeTestAttempt
        fields = [
            'id',
            'subject',
            'level',
            'total_questions',
            'duration_minutes',
            'score',
            'percentage',
            'status',
            'started_at',
            'completed_at'
        ]

        read_only_fields = [
            'id',
            'score',
            'percentage',
            'status',
            'started_at',
            'completed_at'
        ]


class PracticeTestAnswerSerializer(serializers.ModelSerializer):

    class Meta:
        model = PracticeTestAnswer
        fields = [
            'id',
            'question',
            'selected_option',
            'is_correct'
        ]

        read_only_fields = [
            'id',
            'is_correct'
        ]


# -------------------------------
# REGISTRATION SERIALIZER
# -------------------------------

class RegisterSerializer(serializers.ModelSerializer):

    full_name = serializers.CharField(write_only=True, max_length=150)
    password = serializers.CharField(write_only=True, min_length=8)

    class Meta:
        model = User
        fields = ['id', 'full_name', 'email', 'password']
        read_only_fields = ['id']

    def validate_full_name(self, value):
        value = " ".join(value.split())

        if not value:
            raise serializers.ValidationError("Full name is required.")

        if not any(char.isalpha() for char in value):
            raise serializers.ValidationError("Enter a valid full name.")

        if not re.fullmatch(r"[^\W\d_][\w .'-]*", value, flags=re.UNICODE):
            raise serializers.ValidationError(
                "Use letters, spaces, hyphens, apostrophes or periods only."
            )

        return value

    def validate_email(self, value):
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError(
                "This email is already registered."
            )
        return value

    def create(self, validated_data):
        full_name = validated_data.pop('full_name')
        email = validated_data['email']

        base_username = re.sub(
            r'[^a-zA-Z0-9]',
            '',
            email.split('@')[0]
        ) or 'candidate'

        username = base_username
        counter = 1

        while User.objects.filter(username=username).exists():
            username = f"{base_username}{counter}"
            counter += 1

        return User.objects.create_user(
            username=username,
            first_name=full_name,
            email=email,
            password=validated_data['password']
        )


# -------------------------------
# EMAIL LOGIN SERIALIZER
# -------------------------------

class EmailTokenObtainPairSerializer(TokenObtainPairSerializer):

    username_field = 'email'

    def validate(self, attrs):

        email = attrs.get('email')
        password = attrs.get('password')

        user = User.objects.filter(
            email__iexact=email
        ).first()

        if not user:
            raise AuthenticationFailed(
                'Invalid email or password.'
            )

        authenticated_user = authenticate(
            username=user.username,
            password=password
        )

        if not authenticated_user:
            raise AuthenticationFailed(
                'Invalid email or password.'
            )

        if not authenticated_user.is_active:
            raise AuthenticationFailed(
                'This account is inactive.'
            )

        refresh = self.get_token(authenticated_user)

        return {
            'refresh': str(refresh),
            'access': str(refresh.access_token),
        }
