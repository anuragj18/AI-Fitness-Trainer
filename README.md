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
An AI-powered fitness platform that generates personalized workout plans, diet recommendations, and AI fitness guidance using Google Gemini AI.
</p>

---

# 🌐 Live Demo

### 🚀 Frontend

https://ai-fitness-trainer-flame.vercel.app

### ⚙️ Backend API

https://ai-fitness-trainer-backend-0ygs.onrender.com

---

# ✨ Features

### 🔐 Authentication

- Secure JWT Authentication
- User Registration
- Login & Logout
- Protected Routes

### 🏋️ Workout Generator

- AI-generated personalized workouts
- Goal-based workout plans
- Beginner / Intermediate / Advanced support

### 🥗 Diet Planner

- AI-powered diet recommendations
- Personalized meal suggestions
- Healthy nutrition guidance

### 🤖 AI Fitness Coach

- Ask fitness questions
- Nutrition advice
- Workout guidance
- Motivation and fitness tips

### 📈 Progress Tracker

- Save weight & height
- BMI Calculation
- Weight history
- Progress visualization

### 👤 User Profile

- Update personal details
- Fitness goals
- Experience level

### 📜 History

- Workout History
- Diet History

### 📱 Responsive Design

- Desktop
- Tablet
- Mobile Friendly

### 🔔 Notifications

- React Toastify
- Success & Error Messages

---

# 🛠 Tech Stack

## Frontend

- React.js
- Vite
- Tailwind CSS
- Axios
- React Router DOM
- React Toastify
- Recharts
- Framer Motion
- Lucide React
- React Icons

## Backend

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT Authentication
- bcryptjs
- CORS
- dotenv

## AI

- Google Gemini AI API

## Deployment

- Vercel
- Render
- MongoDB Atlas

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
│   │   ├── context
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── server
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── utils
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

| Workout | Diet |
|---------|------|
| ![](screenshots/workout.png) | ![](screenshots/diet.png) |

| AI Coach | Progress |
|----------|----------|
| ![](screenshots/chatbot.png) | ![](screenshots/progress.png) |

| Profile |
|---------|
| ![](screenshots/profile.png) |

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

# 🚀 Future Improvements

- 🌙 Dark Mode
- 📄 Export Workout & Diet as PDF
- 📅 Workout Calendar
- 💧 Water Intake Tracker
- 😴 Sleep Tracker
- 🏆 Achievement Badges
- 📷 Progress Photos
- 📊 Weekly Analytics Dashboard
- 📧 Email Notifications
- 🔔 Daily Workout Reminders

---

# 🎯 Learning Outcomes

Through this project I learned:

- Full Stack MERN Development
- REST API Design
- JWT Authentication
- MongoDB Atlas Integration
- Google Gemini AI Integration
- State Management in React
- Responsive UI Development
- Deployment with Vercel & Render
- Git & GitHub Workflow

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