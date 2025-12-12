# Rage Model

A full-stack application for AI-powered task analysis using React, Vite, Tailwind CSS, and Google Gemini AI.

## Project Structure

```
rage-model/
├── backend/          # Express.js backend server
│   ├── config/      # Configuration files
│   ├── controllers/ # Request handlers
│   ├── middleware/  # Custom middleware
│   ├── models/      # Data models
│   ├── routes/      # API routes
│   ├── services/    # Business logic (Gemini AI)
│   └── utils/       # Utility functions
├── src/             # React frontend
│   ├── components/  # React components
│   └── ...
└── ...
```

## Features

- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Express.js REST API
- **AI Integration**: Google Gemini API for task analysis
- **Architecture**: MVC pattern with clean separation of concerns

## Getting Started

### Frontend Setup

```bash
npm install
npm run dev
```

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Add your GEMINI_API_KEY to .env
npm start
```

## Environment Variables

### Backend (.env)
- `PORT` - Server port (default: 3000)
- `GEMINI_API_KEY` - Your Google Gemini API key
- `GEMINI_MODEL` - Gemini model (default: gemini-pro)

### Frontend
- `VITE_API_URL` - Backend API URL (default: http://localhost:3000)

## API Endpoints

- `POST /api/analyze-update` - Analyze task updates with AI
- `GET /health` - Health check

## Getting Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in and create a new API key
3. Add it to `backend/.env`

