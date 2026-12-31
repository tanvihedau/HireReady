# HireReady - AI-Powered Interview Preparation Platform

HireReady is a full-stack application designed to help job seekers ace their interviews. By leveraging AI, the platform analyzes job descriptions and user resumes to generate personalized interview plans, including technical and behavioral questions, a preparation roadmap, and a match score.

## Live Demo

🔗 [Open HireReady](https://hire-ready-ruby.vercel.app)

> The backend runs on a free server, so the first request may take about a minute.

## 🚀 Features

- **AI Interview Plan Generation**: Paste a job description and upload your resume to get a custom strategy.
- **Technical & Behavioral Questions**: Receives AI-generated questions with model answers and intentions.
- **Preparation Roadmap**: A step-by-step daily plan to prepare for the specific role.
- **Match Score & Skill Gaps**: Understand how well you match the role and where you need to improve.
- **Resume Tailoring**: Generate a tailored resume based on AI analysis.
- **Secure Authentication**: Built-in user registration and login system.

## 🛠️ Tech Stack

### Frontend
- **Framework**: [React](https://reactjs.org/) (Vite-based)
- **Routing**: [React Router](https://reactrouter.com/)
- **Styling**: [Sass](https://sass-lang.com/)
- **HTTP Client**: [Axios](https://axios-http.com/)

### Backend
- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express](https://expressjs.com/)
- **Database**: [MongoDB](https://www.mongodb.com/) with [Mongoose](https://mongoosejs.com/)
- **AI Integration**: [@google/genai](https://www.npmjs.com/package/@google/genai) (Google Gemini API)
- **File Handling**: [Multer](https://github.com/expressjs/multer) & [pdf-parse](https://www.npmjs.com/package/pdf-parse)
- **PDF Generation**: [Puppeteer](https://pptr.dev/)
- **Validation**: [Zod](https://zod.dev/)

## 📂 Project Structure

```
HireReady/
├── backend/            # Express server and AI logic
│   ├── src/
│   │   ├── controllers/# Request handlers
│   │   ├── models/     # Mongoose schemas
│   │   ├── routes/     # API endpoints
│   │   └── services/   # AI and external integrations
│   └── server.js      # Entry point
├── frontend/           # React client
│   ├── src/
│   │   ├── features/   # Feature-based modular structure
│   │   │   ├── auth/
│   │   │   └── interview/
│   │   └── style/      # Global styles
│   └── vite.config.js
└── README.md
```

## ⚙️ Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB instance (local or Atlas)
- Google Gemini API Key

### Backend Setup
1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` directory and add:
   ```env
   PORT=3000
   MONGO_URI=your_mongodb_connection_string
   GEMINI_API_KEY=your_google_gemini_api_key
   JWT_SECRET=your_secret_key
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Access the app at `http://localhost:5173`.

## 📝 License
This project is licensed under the ISC License.
