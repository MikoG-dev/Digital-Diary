# Digital Diary (ማስታወሻ) 📓

> A **modern, secure, and elegant personal journal and task management application** designed to help you organize your thoughts and daily goals.

---

## 🖼️ App Screenshots

<p align="center">
  <img src="screenshots/1.png" width="45%" style="border-radius: 10px; margin: 1px; box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);" alt="Dashboard / Login"/>
  <img src="screenshots/2.png" width="45%" style="border-radius: 10px; margin: 1px; box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);" alt="Diary Entries"/>
  </p>
  <p align="center">
  <img src="screenshots/3.png" width="45%" style="border-radius: 10px; margin: 1px; box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);" alt="Task Management"/>
  <img src="screenshots/4.png" width="45%" style="border-radius: 10px; margin: 1px; box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);" alt="Mobile View"/>
</p>

---

## 📌 Overview

**Digital Diary (ማስታወሻ)** is a full-stack web application that combines the intimacy of a personal journal with the utility of a task manager.
Built with a **robust Spring Boot backend** and a **responsive React frontend**, it ensures your data is secure, accessible, and presented in a beautiful, distraction-free interface.

Whether you're tracking daily habits, writing long-form entries, or managing your to-do list, Digital Diary provides a seamless experience across all devices.

---

## 🛠️ Key Features

### � Secure Authentication
- **User Registration & Login**: Secure access protected by **JWT (JSON Web Tokens)**.
- **Session Management**: Persistent and safe user sessions.

### � Smart Diary Management
- **Create & Edit Entries**: Write down your thoughts with title and detailed content.
- **Date Tracking**: Automatically records creation and update timestamps.
- **Organization**: Easily view and manage your history of entries.

### ✅ Task & Goal Tracking
- **To-Do Lists**: Create tasks with deadlines and priorities.
- **Status Updates**: Mark tasks as completed to track progress.
- **Priority Management**: Sort tasks by urgency to stay productive.

### 🎨 Modern & Responsive UI
- **Beautiful Design**: Built with **Tailwind CSS** and **Shadcn UI** for a premium feel.
- **Dark/Light Themes**: Optimized for visual comfort.
- **Mobile Responsive**: Fully functional sidebar and layout on mobile devices.

### 🌐 Dashboard
- **At-a-Glance View**: See your latest activities and pending tasks immediately upon logging in.

---

## 🧩 Tech Stack

| Component | Technology |
|-----------|------------|
| **Frontend** | React (Vite), TypeScript, Tailwind CSS, Lucide Icons, Shadcn UI |
| **Backend** | Java Spring Boot (v3+), Hibernate, JPA |
| **Database** | PostgreSQL |
| **Security** | Spring Security, JWT |
| **State Management** | Zustand |
| **API Communication** | Axios, React Query |

---

## ⚙️ How It Works

### 1️⃣ User Authenticates
- User signs up or logs in.
- Backend verifies credentials and issues a JWT.
- Frontend stores the token for subsequent requests.

### 2️⃣ Managing Content
- **Diaries**: Users send content to the API; Spring Boot saves it to the PostgreSQL database.
- **Tasks**: Users create tasks with due dates; the system sorts them by priority.

### 3️⃣ Real-Time Updates
- The frontend uses **React Query** for efficient data fetching and caching, ensuring the UI feels snappy and up-to-date.

---

## � Getting Started

### Prerequisites
- Node.js & npm (Frontend)
- Java JDK 17+ (Backend)
- PostgreSQL Database

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/digital-diary.git
   ```

2. **Backend Setup**
   - Configure PostgreSQL database in `application.properties`.
   - Run the Spring Boot application.
   ```bash
   cd backend
   ./mvnw spring-boot:run
   ```

3. **Frontend Setup**
   - Install dependencies and start the dev server.
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

---

## 👤 Author

**Developed by Milkiyas Weldesenbet**
*Computer Science Student*

---

## 📄 License

This project is open-source and available for educational purposes.
