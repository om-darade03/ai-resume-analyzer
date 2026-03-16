// pages/Home.jsx
import React, { useState } from 'react';
import ResumeUpload from '../components/ResumeUpload';
import AnalysisResult from '../components/AnalysisResult';
import { extractTextFromPDF } from '../utils/pdfParser';
import { analyzeResume } from '../services/aiService';
import './Home.css';

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleAnalyze = async (file) => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      // Step 1: Extract text from PDF
      const text = await extractTextFromPDF(file);

      if (!text || text.trim().length < 50) {
        throw new Error('Could not extract enough text from your PDF. Please ensure it is a text-based (non-scanned) PDF.');
      }

      // Step 2: AI analysis
      const data = await analyzeResume(text);
      setResult(data);

      // Scroll to results
      setTimeout(() => {
        document.getElementById('results')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 200);
    } catch (err) {
      setError(err.message || 'An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
    setTimeout(() => {
      document.getElementById('upload')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  return (
    <main className="home">
      {/* Loading overlay */}
      {loading && (
        <div className="home__loading-overlay">
          <div className="home__loading-card">
            <div className="home__loading-spinner">
              <div className="home__loading-ring" />
              <div className="home__loading-ring home__loading-ring--2" />
              <div className="home__loading-ring home__loading-ring--3" />
              <svg className="home__loading-icon" width="28" height="28" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="10" fill="url(#loadGrad)" />
                <rect x="8" y="7" width="14" height="18" rx="2" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
                <circle cx="21" cy="21" r="7" fill="url(#loadBrain)" />
                <circle cx="21" cy="21" r="1.5" fill="white" />
                <defs>
                  <linearGradient id="loadGrad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#6366f1" /><stop offset="1" stopColor="#8b5cf6" />
                  </linearGradient>
                  <linearGradient id="loadBrain" x1="14" y1="14" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#06b6d4" /><stop offset="1" stopColor="#6366f1" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <h3 className="home__loading-title">Analyzing Your Resume</h3>
            <div className="home__loading-steps">
              {[
                'Extracting resume content…',
                'Running AI analysis…',
                'Detecting skill gaps…',
                'Generating insights…',
              ].map((step, i) => (
                <div className="home__loading-step" key={i} style={{ animationDelay: `${i * 0.8}s` }}>
                  <div className="home__loading-step-dot" style={{ animationDelay: `${i * 0.8}s` }} />
                  {step}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Error banner */}
      {error && (
        <div className="home__error">
          <div className="home__error-inner">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <div>
              <strong>Analysis Failed</strong>
              <p>{error}</p>
            </div>
            <button className="home__error-close" onClick={() => setError(null)}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {!result ? (
        <ResumeUpload onAnalyze={handleAnalyze} loading={loading} />
      ) : (
        <AnalysisResult data={result} onReset={handleReset} />
      )}
    </main>
  );
}
