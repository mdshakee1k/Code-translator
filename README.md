# CodeTranslator

AI-powered full-stack code assistant that can translate code across languages, analyze complexity, optimize implementations, explain code, and store a per-user history of actions.

## Overview

CodeTranslator is a MERN-style project with:
- A React + Vite frontend
- A Node.js + Express backend
- MongoDB for persistence
- Google Gemini for AI features
- JWT + Google OAuth for authentication

The app supports these languages:
- C
- C++
- C#
- Java
- Python

## Features

- Email/password signup and login
- Google OAuth login
- Protected routes and JWT-based API auth
- Code translation between supported languages
- Time/space complexity analysis with explanation
- Code optimization suggestions
- Beginner-friendly code explanations
- User history with pagination
- Delete one history item or clear all history

## Tech Stack

### Frontend
- React 19
- Vite 6
- React Router 7
- Monaco Editor
- Axios
- React Hot Toast
- Google OAuth (React)

### Backend
- Node.js (ESM)
- Express 5
- Mongoose
- JWT
- bcryptjs
- Google Auth Library
- Gemini API client (@google/genai)

## Project Structure

```
CodeTranslator/
  client/   # React frontend
  server/   # Express backend
```

## Prerequisites

Install these before running locally:
- Node.js 18+ (recommended: latest LTS)
- npm
- MongoDB Atlas account (or local MongoDB)
- Google Cloud OAuth client credentials
- Gemini API key

## Environment Variables

Create a .env file in server/:

```env
PORT=5000
CLIENT_URL=http://localhost:5173

MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>/<database>

JWT_SECRET=your_super_secret_key
JWT_EXPIRES_IN=7d

GEMINI_API_KEY=your_gemini_api_key

GOOGLE_CLIENT_ID=your_google_oauth_client_id
```

Create a .env file in client/:

```env
VITE_API_URL=http://localhost:5000/api
VITE_GOOGLE_CLIENT_ID=your_google_oauth_client_id
```

Notes:
- Use the same Google client ID in both frontend and backend.
- If VITE_API_URL is omitted, the frontend defaults to http://localhost:5000/api.
- If CLIENT_URL is omitted, the backend defaults to http://localhost:5173.

## Installation

Install dependencies for both apps:

```bash
cd server
npm install

cd ../client
npm install
```

## Running Locally

Start backend:

```bash
cd server
npm run dev
```

Start frontend in a second terminal:

```bash
cd client
npm run dev
```

Default local URLs:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api

## API Summary

Base URL:
- http://localhost:5000/api

Response shape:
- Success: { "success": true, "data": ... }
- Error: { "success": false, "message": "..." }

### Auth Endpoints

- POST /auth/register
  - Body: { "name": "...", "email": "...", "password": "..." }
- POST /auth/login
  - Body: { "email": "...", "password": "..." }
- POST /auth/google
  - Body: { "credential": "<google-id-token>" }
- GET /auth/me (requires Bearer token)
- POST /auth/logout (requires Bearer token)

Auth success payload (register/login/google):

```json
{
  "token": "<jwt>",
  "user": {
    "_id": "...",
    "name": "...",
    "email": "...",
    "picture": "..."
  }
}
```

### Code Endpoints (all require Bearer token)

- POST /code/translate
  - Body: { "code": "...", "sourceLanguage": "python", "targetLanguage": "java" }
  - Returns: translatedCode, sourceLanguage, targetLanguage

- POST /code/analyze
  - Body: { "code": "...", "language": "python" }
  - Returns: timeComplexity, spaceComplexity, explanation

- POST /code/optimize
  - Body: { "code": "...", "language": "python" }
  - Returns: optimizedCode, suggestions

- POST /code/explain
  - Body: { "code": "...", "language": "python" }
  - Returns: explanation

Supported language IDs:
- c
- cpp
- csharp
- java
- python

### History Endpoints (all require Bearer token)

- GET /history?page=1&limit=10
- GET /history/:id
- DELETE /history/:id
- DELETE /history/clear

History record fields:
- _id
- userId
- type (translate | analyze | optimize | explain)
- inputCode
- sourceLanguage
- targetLanguage
- output
- createdAt
- updatedAt

## Authentication Flow

- Backend issues JWT after successful login/register/google auth.
- Frontend stores token in localStorage.
- Axios interceptor attaches Authorization: Bearer <token> to API requests.
- On 401 responses, frontend clears token and redirects to /login.

## AI Behavior Notes

- Translation returns code text (without markdown fences).
- Analyze/optimize/explain expect strict JSON from the model and parse it.
- If model output is malformed, backend returns a parse-related error message.
- Each successful code action is saved to history asynchronously.

## Available Scripts

### Server
- npm run dev: Run server in watch mode
- npm start: Run server normally

### Client
- npm run dev: Start Vite dev server
- npm run build: Build production bundle
- npm run preview: Preview production build locally

## Troubleshooting

- MongoDB connection error:
  - Verify MONGODB_URI in server/.env.
  - Ensure IP/network access is allowed if using Atlas.

- 401 Unauthorized on protected routes:
  - Confirm token is present and not expired.
  - Check JWT_SECRET is set and stable between restarts.

- Google login fails:
  - Verify GOOGLE_CLIENT_ID and VITE_GOOGLE_CLIENT_ID match.
  - Ensure OAuth client is configured in Google Cloud Console.

- Gemini errors:
  - Verify GEMINI_API_KEY.
  - Check API quotas and key permissions.

- CORS issues:
  - Verify CLIENT_URL in server/.env matches frontend origin.

## Production Notes

Before deploying:
- Use strong JWT secrets and secure env management.
- Restrict CORS to trusted origins.
- Use HTTPS for frontend and backend.
- Add request rate-limiting and logging.
- Consider moving from localStorage token storage to a hardened auth strategy if needed for your threat model.

## License

No license file is currently defined. Add a LICENSE file if you plan to distribute this project.
