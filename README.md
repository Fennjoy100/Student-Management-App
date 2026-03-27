# Student Management System – Full-Stack Educational Administration Platform

A comprehensive web application for managing students, courses, attendance, and exams. Built with React, Tailwind CSS, Node.js, Express, and MongoDB. The system offers a real‑time dashboard, role‑based access, and cloud deployment.

🚀 **Live Demo**  
[student-management-app-tawny.vercel.app](https://student-management-app-tawny.vercel.app)

---

## 📌 Project Overview

Student Management System is a modern, full‑stack solution that replaces fragmented manual processes with a unified platform. It enables administrators to:

- View real‑time metrics (total students, active courses, staff count, average attendance) with percentage changes.
- Manage student records (add, edit, delete) with validation.
- Track attendance per course and date.
- Schedule and view upcoming exams.
- Log all important activities automatically.

The frontend is built with **React** and **Tailwind CSS**, the backend uses **Node.js/Express** with **MongoDB**, and the application is deployed on **Vercel** with authentication via **JWT**.

---

## 🛠 Technologies Used

- **HTML5 / JSX** – Semantic structure with React components.
- **Tailwind CSS** – Utility‑first styling, responsive design, and theme consistency.
- **JavaScript (ES6+)** – React hooks, Axios for API calls, state management.
- **Node.js / Express** – RESTful API, middleware, JWT authentication.
- **MongoDB / Mongoose** – Flexible document storage, schema validation.
- **Vercel** – Frontend hosting with continuous deployment.
- **Render (optional)** – Backend hosting (or serverless functions).
- **Font Awesome / React Icons** – Iconography for dashboard cards.

---

## ✨ Features

### 🔹 Dashboard
- **Key Metrics Cards** – Real‑time counts for students, courses, staff, and attendance, each with a percentage change indicator.
- **Recent Activity Feed** – Automatically logs actions (student added, grade updated, attendance marked, exam scheduled) with timestamps.
- **Upcoming Exams** – Displays a table of scheduled exams with date and class.

### 🔹 Student Management
- **CRUD Operations** – Add, edit, delete student profiles (name, email, class, enrollment date).
- **Search & Pagination** – Quick filtering and browsing of large student lists.
- **Form Validation** – Frontend and backend validation to ensure data integrity.

### 🔹 Course & Attendance Tracking
- **Course List** – View all courses with teacher and schedule.
- **Mark Attendance** – Select a date and course, then toggle present/absent for each student.
- **Attendance Summary** – View attendance percentages per student.

### 🔹 Exam Scheduler
- **Upcoming Exams** – List exams with title, subject, date, and class.
- **Add / Delete Exams** – Administrators can schedule new exams or remove outdated ones.

### 🔹 Authentication & Security
- **JWT‑based Authentication** – Secure login with token storage.
- **Protected Routes** – Only authenticated users can access dashboard, student management, and other core features.
- **Password Hashing** – Using bcrypt to store passwords securely.

### 🔹 Persistent User Preferences (Optional)
- **Theme Persistence** – (Future enhancement) Use localStorage to remember UI themes or dashboard layout preferences.

---

## 📱 Responsive Design

- **Mobile‑First** – Optimized for small screens with collapsible navigation and flexible grid layouts.
- **Tailwind Grid & Flex** – Adaptive layouts that shift from 1‑column on mobile to multi‑column on desktop.
- **Card Consistency** – All cards and tables maintain proper spacing and readability across devices.

---

## 🧠 Development Process

1. **Requirement Analysis** – Interviewed administrators to identify pain points and key metrics.
2. **Wireframing & Design** – Created low‑fidelity wireframes and a professional color scheme.
3. **Database Design** – Defined MongoDB collections and relationships using Mongoose.
4. **Backend API Development** – Built REST endpoints with Express, implemented JWT authentication, and connected to MongoDB Atlas.
5. **Frontend Development** – Developed React components for dashboard, student management, attendance, and exams. Used Axios for API calls and React hooks for state.
6. **Integration & Testing** – Tested API endpoints with Postman, performed unit and integration testing.
7. **Deployment** – Deployed frontend to Vercel and backend to Render, with environment variables for MongoDB URI and JWT secret.
   
   student-management-system/
├── frontend/
│ ├── public/
│ ├── src/
│ │ ├── components/ # Reusable UI components (DashboardCard, StudentTable, etc.)
│ │ ├── pages/ # Main pages (Dashboard, Students, Attendance, Exams)
│ │ ├── services/ # API calls (axios instances)
│ │ ├── App.js
│ │ ├── index.js
│ │ └── tailwind.css
│ ├── package.json
│ └── ...
├── backend/
│ ├── models/ # Mongoose models (Student, Course, Attendance, Exam, Activity)
│ ├── routes/ # Express route handlers
│ ├── middleware/ # Authentication middleware
│ ├── controllers/ # Business logic
│ ├── server.js
│ └── package.json
├── .env # Environment variables (not committed)
└── README.md
## 📚 What I Learned

- **Full‑Stack Architecture** – Integrating React with Node.js and MongoDB, handling CORS, and managing environment variables.
- **REST API Design** – Structuring endpoints, validating input, and returning consistent JSON responses.
- **Authentication with JWT** – Implementing token‑based authentication and protecting routes.
- **Database Relationships** – Using Mongoose `populate` to join collections (e.g., attendance records referencing students).
- **State Management in React** – Using hooks (`useState`, `useEffect`) and lifting state up for shared data.
- **Real‑time Dashboard** – Aggregating metrics from multiple collections and calculating percentage changes.
- **Deployment** – Deploying a full‑stack app on Vercel (frontend) and Render (backend), with MongoDB Atlas as the database.

---

## 🚀 How It Can Be Improved

- **Role‑Based Access** – Add teacher and student roles with different permissions (e.g., teachers can only mark attendance for their courses).
- **Advanced Filtering** – Enhance student search with filters by class, enrollment date, or academic performance.
- **Reports & Analytics** – Generate downloadable reports (PDF/Excel) for attendance and student lists.
- **Real‑time Notifications** – Use WebSockets to notify admins when new students enroll.
- **Refactor to Next.js** – Leverage Next.js for server‑side rendering and API routes.
- **Caching** – Implement Redis to cache frequently accessed dashboard data.

---

## ▶ Running the Project Locally

### Prerequisites
- Node.js (v16 or later)
- MongoDB Atlas account (or local MongoDB)
- Git

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/student-management-system.git
   cd student-management-system
