# Fitnessa — Daily Workout Tracker

A full-stack web application for daily workout tracking with a gym-aesthetic dark UI.

## Features

- **Authentication** — Register/login with email & password, JWT sessions
- **Today's Workout** — Dashboard shows today's PPL workout with all exercises
- **Yearly Calendar** — Full 12-month calendar view with workout assignments and completion status
- **Exercise Details** — Step-by-step instructions, images, and YouTube tutorial embeds per exercise
- **Progress Tracking** — Streak counter, weekly/monthly completion %, total workouts
- **PPL Program** — Pre-seeded Push/Pull/Legs split (6 days/week, 7 exercises per day)
- **Dark Mode UI** — Gym-aesthetic dark theme with electric blue/green accents

## Quick Start

### Prerequisites
- Node.js 18+
- npm 8+

### One-command setup
```bash
chmod +x setup.sh && ./setup.sh
```

### Then start the app
```bash
npm run dev
```

Open **http://localhost:5173** in your browser.

## Manual Setup

```bash
# 1. Install all dependencies
npm install
cd backend && npm install
cd ../frontend && npm install
cd ..

# 2. Set up database
cd backend
npx prisma generate
npx prisma migrate deploy
node prisma/seed.js
cd ..

# 3. Start both servers
npm run dev
```

## Project Structure

```
Fitnessa/
├── backend/                  # Node.js + Express API
│   ├── prisma/
│   │   ├── schema.prisma     # Database schema
│   │   ├── seed.js           # Workout data seed
│   │   └── dev.db            # SQLite database (auto-created)
│   └── src/
│       ├── server.js         # Express app entry
│       ├── routes/
│       │   ├── auth.js       # /api/auth
│       │   ├── workouts.js   # /api/workouts
│       │   └── progress.js   # /api/progress
│       ├── middleware/
│       │   └── auth.js       # JWT middleware
│       └── utils/
│           └── workoutCalendar.js
├── frontend/                 # React + Vite + Tailwind
│   └── src/
│       ├── pages/
│       │   ├── Dashboard.jsx
│       │   ├── CalendarPage.jsx
│       │   ├── WorkoutDetailPage.jsx
│       │   ├── Login.jsx
│       │   └── Register.jsx
│       ├── components/
│       │   ├── Layout.jsx
│       │   ├── WorkoutCard.jsx
│       │   ├── ExerciseItem.jsx
│       │   ├── StatsBar.jsx
│       │   └── ProgressRing.jsx
│       └── contexts/
│           └── AuthContext.jsx
└── package.json              # Root workspace
```

## Tech Stack

| Layer       | Technology                         |
|------------|-------------------------------------|
| Frontend   | React 18, Vite, Tailwind CSS        |
| Backend    | Node.js, Express                    |
| Database   | SQLite via Prisma ORM               |
| Auth       | JWT (30-day tokens)                 |
| Animations | CSS transitions + keyframes         |

## API Endpoints

### Auth
- `POST /api/auth/register` — Register and auto-assign PPL plan
- `POST /api/auth/login` — Login
- `GET /api/auth/me` — Get current user

### Workouts
- `GET /api/workouts/today` — Today's workout
- `GET /api/workouts/date/:date` — Workout for a specific date
- `GET /api/workouts/calendar/:year/:month` — Calendar data for a month

### Progress
- `POST /api/progress/complete` — Mark workout as done
- `POST /api/progress/uncomplete` — Undo completion
- `PATCH /api/progress/notes` — Save workout notes
- `GET /api/progress/stats` — Streak + completion stats
- `GET /api/progress/recent` — Recent 30 days

## Workout Program

The app comes pre-seeded with a **Push/Pull/Legs (PPL)** 6-day split:

| Day       | Workout       | Exercises                                             |
|-----------|---------------|-------------------------------------------------------|
| Monday    | Push A        | Bench Press, Incline DB Press, OHP, Laterals, Flyes…  |
| Tuesday   | Pull A        | Pull-ups, BB Row, Cable Row, Lat Pulldown, Curls…     |
| Wednesday | Legs A        | Squats, RDL, Leg Press, Lunges, Leg Curl, Calves…     |
| Thursday  | Push B        | DB Press, Arnold Press, Close-Grip Bench, Dips…       |
| Friday    | Pull B        | Chin-ups, T-Bar Row, Meadows Row, Incline Curls…      |
| Saturday  | Legs B        | Front Squat, Sumo DL, Hack Squat, Split Squats…       |
| Sunday    | Rest          | Recovery day                                          |
