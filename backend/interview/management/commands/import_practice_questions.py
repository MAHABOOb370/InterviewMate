
import json
from pathlib import Path

from django.core.management.base import BaseCommand, CommandError

from interview.models import PracticeTestQuestion


class Command(BaseCommand):
    help = "Import Practice Test MCQs from a JSON file"

    def add_arguments(self, parser):
        parser.add_argument(
            "--file",
            type=str,
            default="interview/data/practice_questions.json"
        )

    def handle(self, *args, **options):
        file_path = Path(options["file"])

        if not file_path.is_absolute():
            file_path = Path.cwd() / file_path

        if not file_path.exists():
            raise CommandError(
                f"Question file not found: {file_path}"
            )

        try:
            with file_path.open("r", encoding="utf-8") as file:
                questions = json.load(file)
        except json.JSONDecodeError as error:
            raise CommandError(
                f"Invalid JSON file: {error}"
            )

        if not isinstance(questions, list):
            raise CommandError(
                "Question data must be a JSON list."
            )

        added = 0
        skipped = 0

        valid_subjects = {
            value for value, label
            in PracticeTestQuestion.SUBJECT_CHOICES
        }

        valid_levels = {"Beginner", "Intermediate", "Advanced"}

        for index, item in enumerate(questions, start=1):
            required_fields = {
                "subject",
                "level",
                "question_text",
                "options",
                "correct_option",
                "explanation"
            }

            if not isinstance(item, dict):
                raise CommandError(
                    f"Question {index} must be an object."
                )

            missing = required_fields - item.keys()

            if missing:
                raise CommandError(
                    f"Question {index} is missing: {missing}"
                )

            if item["subject"] not in valid_subjects:
                raise CommandError(
                    f"Invalid subject in question {index}."
                )

            if item["level"] not in valid_levels:
                raise CommandError(
                    f"Invalid difficulty in question {index}."
                )

            if (
                not isinstance(item["options"], list)
                or len(item["options"]) != 4
                or not all(
                    isinstance(option, str) and option.strip()
                    for option in item["options"]
                )
            ):
                raise CommandError(
                    f"Question {index} must have four text options."
                )

            if item["correct_option"] not in ["A", "B", "C", "D"]:
                raise CommandError(
                    f"Invalid correct option in question {index}."
                )

            if not item["question_text"].strip():
                raise CommandError(
                    f"Question {index} has empty question text."
                )

            _, created = PracticeTestQuestion.objects.get_or_create(
                subject=item["subject"],
                level=item["level"],
                question_text=item["question_text"].strip(),
                defaults={
                    "options": item["options"],
                    "correct_option": item["correct_option"],
                    "explanation": item["explanation"]
                }
            )

            if created:
                added += 1
            else:
                skipped += 1

        self.stdout.write(
            self.style.SUCCESS(
                f"Import completed! Added: {added}, "
                f"Skipped existing: {skipped}"
            )
        )
