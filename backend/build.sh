#!/usr/bin/env bash

set -o errexit

echo "Installing Python dependencies..."
pip install -r requirements.txt

echo "Collecting static files..."
python manage.py collectstatic --noinput

echo "Running database migrations..."
python manage.py migrate --fake-initial --noinput

echo "Importing interview questions..."
python manage.py import_interview_questions

echo "Importing practice test questions..."
python manage.py import_practice_questions

echo "Build completed successfully!"