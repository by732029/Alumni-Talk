# Alumni Talk

A full-stack platform connecting students and alumni for networking, mentorship, and knowledge sharing. Students ask questions and get career guidance; alumni share experience, answer questions, and mentor students still on campus.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Database Design](#database-design)
- [Installation Steps](#installation-steps)
- [Backend Setup](#backend-setup)
- [Frontend Setup](#frontend-setup)
- [API Documentation](#api-documentation)
- [Screenshots](#screenshots)
- [Future Enhancements](#future-enhancements)

---

## Project Overview

Alumni Talk gives a university community a permanent, searchable place to keep the conversation going after graduation. Students post questions, browse alumni by branch and class year, and message people directly for mentorship. Alumni maintain a public profile, answer questions, and stay connected to their department.

## Features

**Authentication & Accounts**
- Registration and login as either a Student or an Alumnus/Alumna
- JWT-based stateless authentication with BCrypt-hashed passwords

**Profiles**
- View any user's public profile
- Edit your own name, bio, branch, graduation year, and profile image
- Browse dedicated alumni and student directories with search

**Knowledge Sharing**
- Create, view, and delete posts (owner-only delete)
- Comment threads on every post
- Feed sorted newest-first

**Messaging**
- Direct one-to-one messaging between any two users
- Full conversation history, threaded chronologically

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React 19.2, React Router 8, Axios, Context API, Vite |
| Backend | Java 25, Spring Boot 4.1, Spring MVC, Spring Data JPA, Hibernate, Spring Security 7 |
| Auth | JWT (jjwt 0.12), BCrypt |
| Database | MySQL 8+ |
| Build Tools | Maven (backend), npm/Vite (frontend) |
| Testing | Postman collection (included) |

> **Version note:** This project targets the current, actively supported release lines as of mid-2026 — Spring Boot 3 reached end-of-life on June 30, 2026, so the backend is built on **Spring Boot 4.1 / Spring Security 7**, and the frontend uses **React Router 8**, which replaced the `react-router-dom` package. If you're following older tutorials for either framework, expect some API differences (see inline code comments, especially in `SecurityConfig.java`).

## Architecture

The backend follows a standard layered architecture:

```
Controller  → handles HTTP requests/responses, delegates to Service
Service     → interface defining business operations
ServiceImpl → business logic implementation
Repository  → Spring Data JPA data access
Entity      → JPA/Hibernate-mapped database tables
DTO         → request/response shapes (never expose entities directly)
Security    → JWT filter, UserDetailsService, UserPrincipal
Config      → SecurityConfig, CORS
Exception   → custom exceptions + centralized @RestControllerAdvice handler
Util        → entity <-> DTO mappers
```

The frontend mirrors this separation:

```
pages/      → one component per route
components/ → reusable, presentation-focused pieces
services/   → Axios calls grouped by API domain
context/    → AuthContext (global auth state)
hooks/      → useAuth
routes/     → ProtectedRoute guard
```

## Database Design

**User** — id, name, email (unique), password (BCrypt hash), role (`STUDENT`/`ALUMNI`), profileImage, bio, graduationYear, branch, createdAt

**Post** — id, title, description, createdAt, author (`ManyToOne` → User)

**Comment** — id, commentText, createdAt, author (`ManyToOne` → User), post (`ManyToOne` → Post)

**Message** — id, sender (`ManyToOne` → User), receiver (`ManyToOne` → User), message, timestamp

Relationships:
- One `User` → many `Post` (author)
- One `User` → many `Comment` (author)
- One `Post` → many `Comment`
- `Message` links two `User`s (sender/receiver) — modeled as real foreign keys, not free-text names, for referential integrity

`spring.jpa.hibernate.ddl-auto=update` auto-generates and updates the schema from these entities on startup — no manual SQL needed for local development.

## Installation Steps

**Prerequisites**
- Java 25 (JDK)
- Node.js 22+ and npm
- MySQL 8+
- Maven (or use the included wrapper if you generate one via your IDE)

## Backend Setup

1. Create a MySQL user/password you'll use locally (the app will auto-create the database itself).
2. Open `backend/src/main/resources/application.properties` and set your MySQL credentials:
   ```properties
   spring.datasource.username=root
   spring.datasource.password=YOUR_MYSQL_PASSWORD
   ```
3. Also replace `app.jwt.secret` with your own Base64-encoded 256-bit+ secret before deploying anywhere beyond your own machine.
4. From the `backend/` directory:
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```
5. The API starts on `http://localhost:8080`. `createDatabaseIfNotExist=true` means the `alumni_talk_db` schema is created automatically on first run.

## Frontend Setup

1. From the `frontend/` directory:
   ```bash
   npm install
   cp .env.example .env
   ```
2. Confirm `.env` points at your backend (defaults to `http://localhost:8080/api`).
3. Start the dev server:
   ```bash
   npm run dev
   ```
4. The app runs on `http://localhost:3000` (matches the backend's CORS allowlist in `SecurityConfig.java`).

## API Documentation

A ready-to-import Postman collection is included at `backend/postman/AlumniTalk.postman_collection.json`, covering every endpoint below plus a few negative-path tests (duplicate email, wrong password).

### Auth (public)
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register as STUDENT or ALUMNI |
| POST | `/api/auth/login` | Log in, receive a JWT |

### Users
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/users/{id}` | — | View a profile |
| PUT | `/api/users/profile` | Required | Update your own profile |
| GET | `/api/users/alumni` | — | List all alumni |
| GET | `/api/users/students` | — | List all students |

### Posts
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/posts` | Required | Create a post |
| GET | `/api/posts` | — | List all posts (newest first) |
| GET | `/api/posts/{id}` | — | Get one post |
| DELETE | `/api/posts/{id}` | Required, owner-only | Delete a post |

### Comments
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/comments` | Required | Comment on a post |
| GET | `/api/comments/post/{postId}` | — | Get a post's comments |

### Messages
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/messages/send` | Required | Send a direct message |
| GET | `/api/messages/conversation/{userId}` | Required | Full thread with one user |

**Authentication header:** once logged in, send `Authorization: Bearer <token>` on every protected request. The frontend's Axios instance (`src/services/api.js`) does this automatically.

**Error format:** every failed request returns a consistent shape:
```json
{
  "timestamp": "2026-07-16T10:15:30",
  "status": 404,
  "error": "Not Found",
  "message": "Post not found with id: 42",
  "path": "/api/posts/42",
  "validationErrors": null
}
```

## Screenshots

_Add screenshots of the Dashboard, Post feed, Alumni directory, and Chat interface here once you've run the app locally._

| Page | Screenshot |
|---|---|
| Dashboard | _add image_ |
| Posts feed | _add image_ |
| Alumni directory | _add image_ |
| Messages | _add image_ |

## Future Enhancements

- Dedicated "inbox" endpoint (`GET /api/messages/conversations`) listing everyone you've messaged, rather than the frontend's local-storage-based recent-contacts list
- Role-scoped endpoints (e.g. alumni-only mentorship requests) if STUDENT/ALUMNI permissions diverge further
- File upload for profile images instead of URL-only
- Real-time messaging via WebSocket instead of request/response polling
- Post categories/tags and search
- Email verification on registration
- Pagination on posts, alumni, and student listings
- Refresh-token rotation (an `app.jwt.refresh-expiration-ms` property is already reserved in `application.properties` for this)
