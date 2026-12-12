# Personal Expense Tracker

A full-stack web application to manage personal income and expenses. Users can register, log in, track transactions, view financial summaries, and manage their expenses.

## Features

- User registration and login
- JWT authentication
- Forgot password and password reset
- Dashboard with income, expenses, and available balance
- Add, edit, and delete transactions
- View transaction history
- Search and filter transactions
- User-specific transaction management
- MySQL database integration

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML, CSS |
| Backend | Python, Django, Django REST Framework |
| Database | MySQL |
| Authentication | JWT |
| API Integration | Axios |
| API Testing | Postman |
| Version Control | Git, GitHub |

## Project Structure

```text
personal-expense-tracker/
│
├── backend/
│   ├── config/
│   ├── expenses/
│   └── manage.py
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/saravakotacharan/Full-Stack-Personal-Expense-Tracker-using-React-Django-and-MySQL.git
```

### 2. Backend Setup

```bash
cd personal-expense-tracker/backend
```

Create and activate a virtual environment:

```bash
python -m venv venv
```

Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

Install the required Python packages, configure your MySQL database, and apply migrations:

```bash
pip install django djangorestframework django-cors-headers djangorestframework-simplejwt mysqlclient
python manage.py migrate
```

Start the backend server:

```bash
python manage.py runserver
```

Backend: `http://127.0.0.1:8000/`

### 3. Frontend Setup

Open another terminal:

```bash
cd personal-expense-tracker/frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Frontend: `http://localhost:5173/`

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/register/` | Register user |
| POST | `/api/token/` | User login |
| POST | `/api/token/refresh/` | Refresh access token |
| GET, POST | `/api/transactions/` | View and create transactions |
| PATCH, DELETE | `/api/transactions/` | Update and delete transactions |
| GET | `/api/dashboard/` | Dashboard summary |
| POST | `/api/forgot-password/` | Request password reset |
| POST | `/api/reset-password/` | Reset password |

## Testing

Run backend tests:

```bash
python manage.py test expenses
```

## Author

**Saravakota Charan**

GitHub: https://github.com/saravakotacharan

## License

This project is available for learning and educational purposes.
