# HireReady

HireReady is a full-stack application for preparing interview-ready profiles. It includes:

- **Frontend**: React + Vite app for authentication and interview workflows.
- **Backend**: Node.js + Express API with MongoDB for auth and interview report generation.

## Repository Structure

- `/tmp/workspace/tanvihedau/HireReady/frontend` – React client
- `/tmp/workspace/tanvihedau/HireReady/backend` – Express server

## Prerequisites

- Node.js (recommended LTS)
- npm
- MongoDB instance

## Backend Setup

1. Go to the backend directory:
   ```bash
   cd /tmp/workspace/tanvihedau/HireReady/backend
   ```
2. Install dependencies:
   ```bash
   npm ci
   ```
3. Create a `.env` file with:
   ```env
   MONGO_URI=<your-mongodb-connection-string>
   JWT_SECRET=<your-jwt-secret>
   GOOGLE_GENAI_API_KEY=<your-google-genai-api-key>
   ```
4. Start the backend server:
   ```bash
   npm run dev
   ```

The backend runs on `http://localhost:3000`.

## Frontend Setup

1. Go to the frontend directory:
   ```bash
   cd /tmp/workspace/tanvihedau/HireReady/frontend
   ```
2. Install dependencies:
   ```bash
   npm ci
   ```
3. Start the frontend:
   ```bash
   npm run dev
   ```

The frontend runs on `http://localhost:5173`.

## Available Scripts

### Frontend (`/tmp/workspace/tanvihedau/HireReady/frontend`)

- `npm run dev` – Start development server
- `npm run build` – Create production build
- `npm run lint` – Run ESLint
- `npm run preview` – Preview production build

### Backend (`/tmp/workspace/tanvihedau/HireReady/backend`)

- `npm run dev` – Start backend with nodemon
- `npm test` – Placeholder test script (currently not implemented)

## API Overview

### Auth Routes

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/logout`
- `GET /api/auth/get-me`

### Interview Routes

- `POST /api/interview/`
- `GET /api/interview/`
- `GET /api/interview/report/:interviewId`
- `POST /api/interview/resume/pdf/:interviewReportId`
