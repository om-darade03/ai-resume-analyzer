// components/AnalysisResult.jsx
import React from 'react';
import ScoreCard from './ScoreCard';
import MissingSkills from './MissingSkills';
import Suggestions from './Suggestions';
import './AnalysisResult.css';

export default function AnalysisResult({ data, onReset }) {
  const handleDownload = () => {
    const lines = [
      '============================',
      '   RESUME INSIGHT AI REPORT ',
      '============================',
      '',
      `Overall Score: ${data.score}/100`,
      `Grade: ${data.grade}`,
      `ATS Compatibility: ${data.ats_score}%`,
      '',
      'SUMMARY',
      '-------',
      data.summary || '',
      '',
      'STRENGTHS',
      '---------',
      ...(data.strengths || []).map((s) => `• ${s.title}: ${s.description}`),
      '',
      'MISSING SKILLS',
      '--------------',
      ...(data.missing_skills || []).map((s) => `• [${s.category}] ${s.skill}`),
      '',
      'IMPROVEMENT SUGGESTIONS',
      '-----------------------',
      ...(data.suggestions || []).map((s) => `[${s.priority}] ${s.title}\n  ${s.detail}`),
      '',
      'KEYWORDS FOUND',
      '--------------',
      (data.keywords?.found || []).join(', '),
      '',
      'KEYWORDS TO ADD',
      '---------------',
      (data.keywords?.missing || []).join(', '),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'resume-analysis-report.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="analysis-result" id="results">
      {/* Header */}
      <div className="analysis-result__header">
        <div className="analysis-result__header-left">
          <div className="analysis-result__badge">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="20,6 9,17 4,12"/>
            </svg>
            Analysis Complete
          </div>
          <h2 className="analysis-result__title">Your Resume Report</h2>
          <p className="analysis-result__subtitle">
            AI-generated insights to help you land more interviews
          </p>
        </div>
        <div className="analysis-result__header-actions">
          <button className="result-btn result-btn--outline" onClick={handleDownload}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7,10 12,15 17,10"/><line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            Download Report
          </button>
          <button className="result-btn result-btn--primary" onClick={onReset}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="1,4 1,10 7,10"/>
              <path d="M3.51 15a9 9 0 1 0 .49-3.7"/>
            </svg>
            Analyze Another
          </button>
        </div>
      </div>

      {/* Cards grid */}
      <div className="analysis-result__grid">
        {/* Score - full width */}
        <div className="analysis-result__full">
          <div className="result-section-label">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12,6 12,12 16,14"/>
            </svg>
            Resume Score
          </div>
          <ScoreCard data={data} />
        </div>

        {/* Missing skills */}
        <div className="analysis-result__half">
          <div className="result-section-label">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            Skills Gap
          </div>
          <MissingSkills skills={data.missing_skills || []} />
        </div>

        {/* Suggestions */}
        <div className="analysis-result__half">
          <div className="result-section-label">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
            </svg>
            Insights & Improvements
          </div>
          <Suggestions
            suggestions={data.suggestions || []}
            strengths={data.strengths || []}
            keywords={data.keywords || {}}
          />
        </div>
      </div>
    </section>
  );
}
