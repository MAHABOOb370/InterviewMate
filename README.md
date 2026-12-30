# InterviewMate

**A Full-Stack Interview Preparation and Learning Platform**

InterviewMate is a web-based platform designed to help users improve their technical knowledge and prepare for job interviews through structured learning, mock interviews, practice tests, and performance tracking.

## Features

- **User Authentication:** Secure registration and login using JWT authentication.
- **Learning Center:** Learn technical subjects through structured learning materials.
- **Mock Interviews:** Practice interviews in text and voice modes.
- **Automatic Answer Evaluation:** Evaluate answers using predefined keywords and rule-based logic.
- **Practice Tests:** Take subject-based tests with 10 questions.
- **Performance Reports:** Review interview history, scores, strengths, and areas for improvement.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- Axios

### Backend
- Python
- Django
- Django REST Framework
- Simple JWT

### Database
- MySQL

## Project Structure

```text
InterviewMate/
├── backend/
│   ├── config/
│   ├── interview/
│   ├── manage.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/MAHABOOb370/InterviewMate.git
cd InterviewMate
```

### 2. Backend Setup

```bash
cd backend
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Configure your environment variables in a `.env` file.

Run database migrations:

```bash
python manage.py migrate
```

Start the backend:

```bash
python manage.py runserver
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

## Application Modules

1. Learning Center
2. Mock Interview
3. Practice Tests
4. Performance Reports

## Project Repository

[GitHub - InterviewMate](https://github.com/MAHABOOb370/InterviewMate)

---

**InterviewMate – Learn, Practice, and Prepare for Your Next Interview.**