
from django.core.management.base import BaseCommand

from interview.models import InterviewQuestionBank
from interview.services.interview_service import evaluate_interview_answer


class Command(BaseCommand):

    help = "Test answer evaluation for all active interview questions."

    def handle(self, *args, **options):

        questions = InterviewQuestionBank.objects.filter(
            is_active=True
        ).order_by("subject", "id")

        if not questions.exists():
            self.stdout.write(self.style.ERROR("No active questions found."))
            return

        total_tests = 0
        passed = 0
        failed = 0

        current_subject = None

        self.stdout.write("\n========== ALL SUBJECTS EVALUATOR TEST ==========\n")

        for q in questions:

            if q.subject != current_subject:
                current_subject = q.subject

                self.stdout.write(
                    self.style.WARNING(f"\n\nSUBJECT: {current_subject}")
                )

            keywords = q.expected_keywords or []

            # Strong answer: includes all expected keywords.
            strong_answer = (
                "The important concepts are "
                + ", ".join(str(k) for k in keywords)
                + ". These concepts explain the topic and its purpose."
            )

            strong_result = evaluate_interview_answer(
                q.subject,
                q,
                strong_answer
            )

            total_tests += 1

            if strong_result["score"] == 10:
                passed += 1
                strong_status = self.style.SUCCESS("PASS")
            else:
                failed += 1
                strong_status = self.style.ERROR("FAIL")

            self.stdout.write(
                f"{q.topic} | Strong: "
                f"{strong_result['score']}/10 | {strong_status}"
            )

            # Partial answer: include approximately half the keywords.
            partial_keywords = keywords[::2]

            partial_answer = (
                "This topic includes "
                + ", ".join(str(k) for k in partial_keywords)
                + ". These concepts are useful."
            )

            partial_result = evaluate_interview_answer(
                q.subject,
                q,
                partial_answer
            )

            total_tests += 1

            # Partial score is reported for inspection, not forced
            # into a particular range because keyword weights vary.
            self.stdout.write(
                f"{q.topic} | Partial: "
                f"{partial_result['score']}/10"
            )

            # Weak answer: should receive zero.
            weak_result = evaluate_interview_answer(
                q.subject,
                q,
                "I do not know."
            )

            total_tests += 1

            if weak_result["score"] == 0:
                passed += 1
                weak_status = self.style.SUCCESS("PASS")
            else:
                failed += 1
                weak_status = self.style.ERROR("FAIL")

            self.stdout.write(
                f"{q.topic} | Weak: "
                f"{weak_result['score']}/10 | {weak_status}"
            )

        self.stdout.write("\n========== FINAL REPORT ==========")

        self.stdout.write(f"Total questions: {questions.count()}")
        self.stdout.write(f"Total tests: {total_tests}")

        self.stdout.write(
            self.style.SUCCESS(f"Passed: {passed}")
        )

        self.stdout.write(
            self.style.ERROR(f"Failed: {failed}")
        )

        if failed == 0:
            self.stdout.write(
                self.style.SUCCESS(
                    "\nAll strong-answer and weak-answer checks passed!"
                )
            )
        else:
            self.stdout.write(
                self.style.WARNING(
                    "\nSome checks failed. Review the affected questions."
                )
            )
