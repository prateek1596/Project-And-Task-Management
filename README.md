🚀 Project & Task Management Tool

A full-stack web application for managing projects, assigning tasks, and tracking progress efficiently — built with Spring Boot (Backend) and React (Frontend).

🧩 Tech Stack
Layer	Technology
Frontend	React.js, Axios, React Router, Material-UI
Backend	Spring Boot, Spring Data JPA, Hibernate
Database	MySQL
Build Tools	Maven (backend) + npm (frontend)
API Format	REST (JSON)
⚙️ Features

✅ Project Management

Create, update, and delete projects

Assign tasks to specific projects

View project details with task list

✅ Task Management

Add, edit, delete, and mark tasks as complete

Link tasks to users and deadlines

✅ User Management

Role-based access (Admin / User)

Secure authentication and authorization

✅ Other

Integrated frontend and backend build

RESTful API design

Responsive and modern UI (Material-UI)

🏁 Quick Start (Local Setup)
1️⃣ Prerequisites

Make sure you have installed:

Java 8

Maven 2.7

Node.js 18+

MySQL Server

2️⃣ Database Setup

Start MySQL and create the database:

CREATE DATABASE project_tool;


Database credentials can be configured in
backend/src/main/resources/application.properties

Example:

spring.datasource.url=jdbc:mysql://localhost:3306/project_tool
spring.datasource.username=root
spring.datasource.password=yourpassword
spring.jpa.hibernate.ddl-auto=update

3️⃣ Build & Run the App

From the project root:

cd backend
mvn clean package


4️⃣ Access the App

Open your browser and go to:
👉 http://localhost:8080

🧠 Project Structure
project-task-tool/
│
├── backend/                 # Spring Boot backend
│   ├── src/main/java/...    # Java source code
│   ├── src/main/resources/  # Configuration files
│   └── target/              # Build output
│
├── frontend/                # React frontend
│   ├── src/                 # React components
│   ├── public/              # Static assets
│   └── build/               # Production build
│
├── .gitignore
└── README.md

🧰 Common Commands

Backend

cd backend
mvn spring-boot:run


Frontend (for development)

cd frontend
npm install
npm start

🔐 Authentication (Optional Feature)

If implemented, the app supports:

JWT-based login and token validation

Role-based routes (Admin / User)

🧾 Future Enhancements

✅ Email notifications for task updates

✅ File uploads for tasks/projects

✅ Analytics dashboard

✅ Docker containerization

💡 Author

Prateek
📧 prateekyadav1596@gmail.com
]
🌐 github.com/prateek1596
