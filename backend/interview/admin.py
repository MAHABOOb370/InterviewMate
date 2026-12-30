
from django.contrib import admin
from .models import (
    PracticeTestQuestion,
    PracticeTestAttempt,
    PracticeTestAnswer
)


@admin.register(PracticeTestQuestion)
class PracticeTestQuestionAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'subject',
        'level',
        'question_text',
        'created_at'
    )

    list_filter = ('subject', 'level')

    search_fields = ('question_text', 'subject')

    ordering = ('subject', 'level', 'id')


@admin.register(PracticeTestAttempt)
class PracticeTestAttemptAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'user',
        'subject',
        'level',
        'total_questions',
        'score',
        'percentage',
        'status',
        'started_at'
    )

    list_filter = ('subject', 'level', 'status')

    search_fields = ('user__username', 'subject')

    readonly_fields = (
        'started_at',
        'completed_at'
    )


@admin.register(PracticeTestAnswer)
class PracticeTestAnswerAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'attempt',
        'question',
        'selected_option',
        'is_correct'
    )

    list_filter = ('is_correct',)

    search_fields = (
        'attempt__user__username',
        'question__question_text'
    )
