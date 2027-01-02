# 🏋️ AI Fitness Trainer

<p align="center">
  <img src="screenshots/home.png" alt="AI Fitness Trainer Banner" width="100%">
</p>

<p align="center">

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-22-339933?style=for-the-badge&logo=node.js)
![Express](https://img.shields.io/badge/Express-5-000000?style=for-the-badge&logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb)
![Gemini AI](https://img.shields.io/badge/Google-Gemini_AI-4285F4?style=for-the-badge&logo=google)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite)

</p>

<p align="center">
An AI-powered fitness platform featuring an obsidian-slate glass UI, personalized workout &amp; diet generation via Google Gemini AI, a full-stack Workout Tracking System, progress analytics, and an intelligent AI Fitness Coach.
</p>

---

# 🌐 Live Demo

### 🚀 Frontend

https://ai-fitness-trainer-flame.vercel.app

### ⚙️ Backend API

https://ai-fitness-trainer-backend-0ygs.onrender.com

---

# ✨ Features

### 🎨 Dark Glassmorphic Design System

- Obsidian-slate canvas with subtle architectural grid, overhead spotlight accents, and frosted glass surfaces
- Cohesive dark glassmorphic toast notifications (`react-toastify`)

### 🔐 Authentication

- Secure JWT Authentication with case-insensitive email login & registration
- Protected Routes & SPA routing support on Vercel

### 🏋️ AI Workout Generator

- AI-generated personalized multi-day workout plans
- Goal-based workout splits (Muscle Gain, Fat Loss, Strength, General Fitness)
- Beginner / Intermediate / Advanced support
- One-click **Track This Day** launch into the Workout Tracker

### 📊 Workout Tracking System

- Live session stopwatch (`Start` / `Pause` / `Reset`) and duration/calorie logging
- Import exercises directly from saved AI Workout Plans or add custom exercises
- Set-by-set weight (`kg`), reps, and completion tracking with live volume calculation
- Training volume trend area chart, consecutive-day streak counter, and automatic Personal Records (PRs) leaderboard
- Expandable workout session history with delete management

### 🥗 AI Diet Planner

- AI-powered meal plans tailored to body metrics, goals, and dietary preferences
- Vegetarian, Non-Vegetarian, and Vegan support with meal-by-meal breakdown

### 🤖 AI Fitness Coach

- Interactive conversational AI coach powered by Google Gemini
- Quick fitness prompts and saved session history

### 📈 Progress Tracker

- Log weight & height entries over time
- Automatic BMI calculation & status badge
- Interactive Recharts weight trend visualization

### 👤 User Profile & History

- Manage personal metrics, fitness goals, and experience level
- Dedicated Workout History and Diet History views

---

# 🛠 Tech Stack

## Frontend

- React.js 19
- Vite 8
- Tailwind CSS v4
- Axios
- React Router DOM
- React Toastify
- Recharts
- Framer Motion
- Lucide React & React Icons

## Backend

- Node.js
- Express.js 5
- MongoDB Atlas & Mongoose
- JWT Authentication & bcryptjs
- CORS & dotenv

## AI

- Google Gemini AI API (`@google/generative-ai`)

## Deployment

- Vercel (Frontend + SPA rewrite config)
- Render (Backend API)
- MongoDB Atlas (Database)

---

# 📂 Folder Structure

```text
AI-Fitness-Trainer
│
├── client
│   ├── src
│   │   ├── assets
│   │   ├── components
│   │   ├── pages
│   │   │   ├── Chatbot.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Diet.jsx
│   │   │   ├── DietDetails.jsx
│   │   │   ├── DietHistory.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── Progress.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── Workout.jsx
│   │   │   ├── WorkoutDetails.jsx
│   │   │   ├── WorkoutHistory.jsx
│   │   │   └── WorkoutTracker.jsx
│   │   ├── services
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── vercel.json
│   └── package.json
│
├── server
│   ├── config
│   ├── controllers
│   │   ├── authController.js
│   │   ├── chatController.js
│   │   ├── dashboardController.js
│   │   ├── dietController.js
│   │   ├── profileController.js
│   │   ├── progressController.js
│   │   ├── workoutController.js
│   │   └── workoutLogController.js
│   ├── middleware
│   ├── models
│   │   ├── Chat.js
│   │   ├── Diet.js
│   │   ├── Progress.js
│   │   ├── User.js
│   │   ├── Workout.js
│   │   └── WorkoutLog.js
│   ├── routes
│   ├── services
│   ├── server.js
│   └── package.json
│
├── screenshots
│
└── README.md
```

---

# 📸 Screenshots

| Home | Dashboard |
|------|-----------|
| ![](screenshots/home.png) | ![](screenshots/dashboard.png) |

| Login | Signup |
|-------|--------|
| ![](screenshots/login.png) | ![](screenshots/signup.png) |

| Workout Generator | Workout Tracker |
|-------------------|-----------------|
| ![](screenshots/workout.png) | ![](screenshots/tracker.png) |

| Diet Planner | Progress Tracker |
|--------------|------------------|
| ![](screenshots/diet.png) | ![](screenshots/progress.png) |

| AI Coach | Profile |
|----------|---------|
| ![](screenshots/chatbot.png) | ![](screenshots/profile.png) |

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/anuragj18/AI-Fitness-Trainer.git
```

---

## Install Frontend

```bash
cd client
npm install
```

---

## Install Backend

```bash
cd ../server
npm install
```

---

## Environment Variables

Create a `.env` file inside the **server** folder.

```env
MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

GEMINI_API_KEY=your_gemini_api_key

PORT=5000
```

Create a `.env` file inside the **client** folder.

```env
VITE_API_URL=http://localhost:5000/api
```

---

## Start Backend

```bash
cd server
npm run dev
```

---

## Start Frontend

```bash
cd client
npm run dev
```

---

# 👨‍💻 Developer

## **Anurag Jaiswal**

🎓 B.Tech CSE (AI & ML)

### GitHub

https://github.com/anuragj18

### LinkedIn

https://www.linkedin.com/in/anurag-jaiswal-a70a612a4

---

# ⭐ Support

If you found this project useful, consider giving it a ⭐ on GitHub.

It helps others discover the project and motivates future improvements.

---

## 📜 License

This project is licensed under the MIT License.
