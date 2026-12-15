# 💰 Personal Expense Tracker

A full-stack web application built to help users manage their personal finances. Users can register, log in securely, track income and expenses, view financial summaries, and manage their transactions.

## 🌐 Live Application

| Component | Link |
|---|---|
| **Frontend Application** | [Personal Expense Tracker](https://my-expense-tracker.up.railway.app/) |
| **Backend API** | [Django REST API](https://full-stack-personal-expense-tracker-using-react-production.up.railway.app/api/) |
| **Django Admin Panel** | [Admin Dashboard](https://full-stack-personal-expense-tracker-using-react-production.up.railway.app/admin/) |

> The frontend is the application users interact with. The backend provides the APIs used by the frontend to manage data and authentication.

## 📸 Application Preview

Visit the [Live Application](https://my-expense-tracker.up.railway.app/) to explore the deployed project.

## ✨ Features

- **User Authentication:** User registration and login.
- **JWT Authentication:** Secure API access using JSON Web Tokens.
- **Password Recovery:** Forgot-password and password-reset functionality.
- **Dashboard:** View total income, total expenses, and available balance.
- **Transaction Management:** Add, edit, view, and delete transactions.
- **Transaction History:** View previously recorded transactions.
- **Search and Filter:** Find transactions easily.
- **User-Specific Data:** Each user manages their own transactions.
- **Database Integration:** Store application data using MySQL.
- **Admin Panel:** Manage users and transactions through Django Admin.

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML5, CSS3 |
| Backend | Python, Django, Django REST Framework |
| Database | MySQL |
| Authentication | JWT |
| API Integration | Axios |
| API Testing | Postman |
| Backend Testing | Django Test Framework |
| Version Control | Git, GitHub |
| Containerization | Docker, Docker Compose |
| Continuous Integration | GitHub Actions |
| Deployment | Railway |

## 🏗️ Application Architecture

The application follows a frontend-backend architecture.

1. Users interact with the React frontend.
2. Axios sends HTTP requests to the Django REST API.
3. Django REST Framework processes requests and handles business logic.
4. MySQL stores user and transaction information.
5. The backend sends responses to the frontend in JSON format.
6. React displays the updated information to users.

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
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── Dockerfile
│
├── .github/
│   └── workflows/
│
├── docker-compose.yml
└── README.md
```

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

### Prerequisites

Install the following:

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

Create a Python virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment on Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

Install the required packages:

```bash
pip install -r requirements.txt
```

### 3. Database Configuration

Create a MySQL database:

```sql
CREATE DATABASE expense_tracker;
```

Configure the following backend environment variables with your local MySQL credentials:

```text
SECRET_KEY=your_django_secret_key
DEBUG=True
DB_NAME=expense_tracker
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_HOST=localhost
DB_PORT=3306
```

Do not upload secret keys or database passwords to GitHub.

### 4. Run Database Migrations

```bash
python manage.py migrate
```

### 5. Start the Django Backend

```bash
python manage.py runserver
```

Backend URL:

```text
http://127.0.0.1:8000/
```

API root:

```text
http://127.0.0.1:8000/api/
```

### 6. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://127.0.0.1:8000/api/
```

Start the React development server:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173/
```

## 🔗 API Endpoints

The Django REST Framework backend provides the following API endpoints:

| HTTP Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/` | View available API resources |
| POST | `/api/register/` | Register a new user |
| POST | `/api/token/` | Login and obtain JWT tokens |
| POST | `/api/token/refresh/` | Refresh an access token |
| GET, POST | `/api/transactions/` | View and create transactions |
| GET, PUT, PATCH, DELETE | `/api/transactions/{id}/` | Retrieve, update, and delete a transaction |
| GET | `/api/dashboard/` | Retrieve financial summary |
| POST | `/api/forgot-password/` | Request a password reset |
| POST | `/api/reset-password/` | Reset the password |

**Note:** Protected endpoints require a valid JWT access token.

## 🧪 Testing

Run backend tests using Django's test framework:

```bash
python manage.py test expenses
```

API endpoints can also be tested using Postman.

## 🐳 Docker Setup

The project includes Docker configuration for containerized development.

Build and start the application:

```bash
docker compose up --build
```

Stop the containers:

```bash
docker compose down
```

## 🚀 Deployment

The application is deployed using Railway.

- React frontend hosted on Railway.
- Django REST Framework backend hosted on Railway.
- MySQL database hosted on Railway.
- Static files served using WhiteNoise.
- Environment variables configured through Railway.
- GitHub repository connected for deployment.
- GitHub Actions configured for continuous integration.

## 🎯 Project Objective

This project was developed to gain practical experience in full-stack web development, including frontend development, backend API development, database integration, authentication, testing, containerization, version control, and cloud deployment.

## 👨‍💻 Author

**Saravakota Charan**

- **GitHub Profile:** [saravakotacharan](https://github.com/saravakotacharan)
- **Project Repository:** [Personal Expense Tracker](https://github.com/saravakotacharan/Full-Stack-Personal-Expense-Tracker-using-React-Django-and-MySQL)
- **Live Application:** [Personal Expense Tracker](https://my-expense-tracker.up.railway.app/)

## 📄 License

This project was developed for learning and educational purposes.
