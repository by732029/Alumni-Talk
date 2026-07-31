# Alumni Talk — Full-Stack Networking Platform

A full-stack web platform connecting students and alumni for networking, mentorship, and knowledge sharing — built with role-aware access control and secure authentication.

![Java](https://img.shields.io/badge/Java-ED8B00?style=flat&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-6DB33F?style=flat&logo=springboot&logoColor=white)
![React](https://img.shields.io/badge/React.js-61DAFB?style=flat&logo=react&logoColor=black)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat&logo=mysql&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-black?style=flat&logo=jsonwebtokens)

---

## 🚀 Overview

Alumni Talk connects two distinct user roles — **Students** and **Alumni** — on a single platform, enabling posts, comments, and direct messaging with full role-aware access control across every endpoint.

## ✨ Features

- 🔐 **Secure Authentication** — JWT-based login with BCrypt password hashing via Spring Security
- 👥 **Role-Based Access Control** — separate permissions and views for Student and Alumni roles
- 📝 **Posts & Comments** — students and alumni can post, comment, and engage in discussions
- 💬 **Messaging** — direct messaging between users
- 🔄 **Protected Routing** — frontend route protection tied to authentication state
- 📡 **REST API** — clean, resource-based API design connecting frontend and backend

## 🛠️ Tech Stack

**Backend:** Java, Spring Boot, Spring Security, Hibernate/JPA, MySQL
**Frontend:** React.js, Context API, Axios
**Auth:** JWT, BCrypt
**Tools:** Git, Postman, MySQL Workbench

## 🗄️ Database Design

Relational schema across four core entities, modeled with Hibernate/JPA:

- **User** — 1:N with Post, Comment, Message
- **Post** — N:1 with User, 1:N with Comment
- **Comment** — N:1 with User and Post
- **Message** — N:1 with User (sender/receiver)

## 📷 Screenshots

> _Add 2–3 screenshots here: login page, feed/dashboard, and a post/comment view._
> `![Dashboard](screenshots/dashboard.png)`

## ⚙️ Getting Started

```bash
# Clone the repo
git clone https://github.com/by732029/alumni-talk.git

# Backend setup
cd backend
mvn spring-boot:run

# Frontend setup
cd frontend
npm install
npm start
```

Configure your MySQL connection and JWT secret in `application.properties` before running the backend.

## 📌 Future Improvements

- Email notifications for new messages/comments
- Alumni verification workflow
- Search and filter by graduation year / industry

---

**Author:** Bablu Yadav — [LinkedIn](https://linkedin.com/in/bablu-yadav-485a24274) · [GitHub](https://github.com/by732029)
