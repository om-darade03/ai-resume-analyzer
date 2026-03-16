import React, { useState } from 'react'
import Navbar from './components/Navbar'
import ResumeUpload from './components/ResumeUpload'
import ScoreCard from './components/ScoreCard'
import SkillsList from './components/SkillsList'
import Suggestions from './components/Suggestions'
import { analyzeResume } from './utils/analyzeResume'

export default function App() {
  const [result, setResult] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [fileName, setFileName] = useState('')

  const handleAnalyze = (text, name) => {
    setIsAnalyzing(true)
    setFileName(name)
    setTimeout(() => {
      const analysis = analyzeResume(text)
      setResult(analysis)
      setIsAnalyzing(false)
      setTimeout(() => {
        document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' })
      }, 200)
    }, 900)
  }

  const handleReset = () => {
    setResult(null)
    setFileName('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="mesh-bg min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-28 pb-12 px-4 text-center">
        <div className="inline-flex items-center gap-2 text-xs px-4 py-2 rounded-full mb-6"
          style={{ background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.25)', color: '#a78bfa' }}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
            <circle cx="6" cy="6" r="3"/>
          </svg>
          Instant ATS Analysis — No Sign-up Required
        </div>

        <h1 className="font-display font-bold mb-4"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.1, letterSpacing: '-1.5px' }}>
          Is Your Resume
          <span style={{ display: 'block', background: 'linear-gradient(135deg, #a78bfa, #60a5fa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            ATS-Ready?
          </span>
        </h1>

        <p className="text-base max-w-xl mx-auto mb-10" style={{ color: '#9896b0', lineHeight: 1.7 }}>
          Upload your resume and get an instant ATS score, skill gap analysis,
          and actionable tips to get past the bots and land more interviews.
        </p>

        {/* Stats row */}
        <div className="flex justify-center gap-8 mb-12 flex-wrap">
          {[
            { num: '75%', label: 'Resumes filtered by ATS' },
            { num: '18+', label: 'Skills analyzed' },
            { num: '100', label: 'Point scoring system' },
          ].map(stat => (
            <div key={stat.label} className="text-center">
              <div className="font-display font-bold text-2xl" style={{ color: '#a78bfa' }}>{stat.num}</div>
              <div className="text-xs mt-1" style={{ color: '#5e5c78' }}>{stat.label}</div>
            </div>
          ))}
        </div>

        <ResumeUpload onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />
      </section>

      {/* Results */}
      {result && (
        <section id="results" className="px-4 pb-16 max-w-6xl mx-auto">
          {/* Result header */}
          <div className="fade-up text-center mb-10">
            <div className="inline-flex items-center gap-3 mb-3">
              <div className="h-px w-16" style={{ background: 'rgba(139,92,246,0.3)' }}></div>
              <span className="text-sm font-medium" style={{ color: '#a78bfa' }}>Analysis Complete</span>
              <div className="h-px w-16" style={{ background: 'rgba(139,92,246,0.3)' }}></div>
            </div>
            <h2 className="font-display font-bold text-2xl mb-1">Your Resume Report</h2>
            {fileName && <p className="text-sm" style={{ color: '#5e5c78' }}>{fileName}</p>}
          </div>

          {/* 3-col grid on large screens */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            <ScoreCard
              score={result.atsScore}
              label={result.scoreLabel}
              color={result.scoreColor}
              breakdown={result.atsBreakdown}
              wordCount={result.wordCount}
            />
            <SkillsList
              detected={result.detectedSkills}
              missing={result.missingSkills}
            />
            <div className="md:col-span-2 xl:col-span-1">
              <Suggestions tips={result.tips} failedRules={result.failedRules} />
            </div>
          </div>

          {/* Analyze another */}
          <div className="fade-up fade-up-4 text-center mt-10">
            <button onClick={handleReset}
              className="px-6 py-3 rounded-xl text-sm font-medium transition-all duration-200 hover:scale-105"
              style={{ background: 'rgba(139,92,246,0.12)', border: '1px solid rgba(139,92,246,0.3)', color: '#a78bfa' }}>
              ↑ Analyze Another Resume
            </button>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="text-center py-8 text-xs" style={{ color: '#3a3850', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        ResumeIQ — Built for developers. No data stored. Fully private.
      </footer>
    </div>
  )
}
