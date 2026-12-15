# 💰 Personal Expense Tracker

A full-stack web application built to manage personal income and expenses. Users can register, log in securely, track transactions, view financial summaries, and manage their personal finances.

## 🌐 Live Application

| Component | URL |
|---|---|
| Frontend | [Personal Expense Tracker](https://my-expense-tracker.up.railway.app/) |
| Backend API | [Django Backend](https://full-stack-personal-expense-tracker-using-react-production.up.railway.app/) |
| Django Admin | [Admin Panel](https://full-stack-personal-expense-tracker-using-react-production.up.railway.app/admin/) |

## 📌 GitHub Repository

[Full-Stack Personal Expense Tracker using React, Django and MySQL](https://github.com/saravakotacharan/Full-Stack-Personal-Expense-Tracker-using-React-Django-and-MySQL)

## ✨ Features

- User registration and login
- JWT-based authentication
- Forgot password and password reset
- Dashboard displaying total income, expenses, and available balance
- Add, edit, and delete transactions
- View transaction history
- Search and filter transactions
- User-specific transaction management
- MySQL database integration
- Django Admin panel

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML, CSS |
| Backend | Python, Django, Django REST Framework |
| Database | MySQL |
| Authentication | JSON Web Token (JWT) |
| API Integration | Axios |
| API Testing | Postman |
| Testing | Django Test Framework |
| Version Control | Git, GitHub |
| Containerization | Docker, Docker Compose |
| CI | GitHub Actions |
| Deployment | Railway |

## 📁 Project Structure

```text
personal-expense-tracker/
│
├── backend/
│   ├── config/
│   ├── expenses/
│   ├── manage.py
│   ├── requirements.txt
│   └── Procfile
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── .github/
│   └── workflows/
│
├── docker-compose.yml
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

Install the following before running the project:

- Python 3.13 or compatible version
- Node.js and npm
- MySQL 8
- Git
- Docker Desktop (optional)

### 1. Clone the Repository

```bash
git clone https://github.com/saravakotacharan/Full-Stack-Personal-Expense-Tracker-using-React-Django-and-MySQL.git
```

Navigate to the project directory:

```bash
cd Full-Stack-Personal-Expense-Tracker-using-React-Django-and-MySQL
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment on Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

Install the required dependencies:

```bash
pip install -r requirements.txt
```

### 3. Database Configuration

Create a MySQL database named:

```sql
CREATE DATABASE expense_tracker;
```

Configure the database connection and Django environment variables in your backend settings.

Do not commit secret keys or database passwords to GitHub.

### 4. Run Database Migrations

```bash
python manage.py makemigrations
```

```bash
python manage.py migrate
```

### 5. Start the Django Backend

```bash
python manage.py runserver
```

Backend URL:

http://127.0.0.1:8000/

### 6. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install frontend dependencies:

```bash
npm install
```

Configure the frontend API URL in a `.env` file:

```env
VITE_API_URL=http://127.0.0.1:8000/api/
```

Start the React development server:

```bash
npm run dev
```

Frontend URL:

http://localhost:5173/

## 🔗 API Endpoints

| HTTP Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/register/` | Register a new user |
| POST | `/api/token/` | Login and generate JWT tokens |
| POST | `/api/token/refresh/` | Refresh access token |
| GET, POST | `/api/transactions/` | View and create transactions |
| GET, PATCH, DELETE | `/api/transactions/{id}/` | Retrieve, update, and delete a transaction |
| GET | `/api/dashboard/` | Retrieve financial summary |
| POST | `/api/forgot-password/` | Request password reset |
| POST | `/api/reset-password/` | Reset password |

## 🧪 Testing

Run backend tests using Django's test framework:

```bash
python manage.py test expenses
```

## 🐳 Docker Setup

The project includes Docker configuration for containerized development.

Build and start the application:

```bash
docker compose up --build
```

To stop the containers:

```bash
docker compose down
```

## 🚀 Deployment

The application is deployed using Railway.

- React frontend deployed on Railway.
- Django REST Framework backend deployed on Railway.
- MySQL database hosted on Railway.
- Static files served using WhiteNoise.
- Environment variables configured through Railway.
- GitHub repository connected for deployment.

## 👨‍💻 Author

**Saravakota Charan**

- GitHub Profile: [saravakotacharan](https://github.com/saravakotacharan)
- Project Repository: [Personal Expense Tracker](https://github.com/saravakotacharan/Full-Stack-Personal-Expense-Tracker-using-React-Django-and-MySQL)
- Live Application: [Personal Expense Tracker](https://my-expense-tracker.up.railway.app/)

## 📄 License

This project is created for learning and educational purposes.
