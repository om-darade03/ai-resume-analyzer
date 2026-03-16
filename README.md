# ResumeIQ — AI Resume Analyzer

A modern ATS Resume Analyzer built with React + Vite + Tailwind CSS.

## Features

- PDF resume upload with drag & drop
- ATS Score (0–100) with animated ring
- Skills detection (18+ skills)
- Missing skills identification
- Resume improvement tips
- Fully responsive dark UI
- No API key required — 100% client-side

## Setup & Run

npm install
npm run dev

Open http://localhost:5173

## Build for Production

npm run build
npm run preview

## Project Structure

src/
  components/
    Navbar.jsx        — Top navigation
    ResumeUpload.jsx  — PDF upload + text extraction
    ScoreCard.jsx     — ATS score with ring chart
    SkillsList.jsx    — Detected & missing skills
    Suggestions.jsx   — Improvement tips accordion
  utils/
    analyzeResume.js  — Core analysis logic
  App.jsx
  main.jsx
  index.css

## Tech Stack

- React 18 + Vite
- Tailwind CSS
- pdfjs-dist (PDF text extraction)

---

## 👨‍💻 Developer

**Om Darade**
- GitHub: @om-darade03
- Email: daradeom235@gmail.com

> Made with ❤️ by Om Darade
