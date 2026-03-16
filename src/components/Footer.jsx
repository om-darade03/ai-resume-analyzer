// components/Footer.jsx
import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer" id="tips">
      <div className="footer__inner">
        {/* Tips section */}
        <div className="footer__tips">
          <h3 className="footer__tips-title">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            Quick Resume Tips
          </h3>
          <div className="footer__tips-grid">
            {[
              { icon: '📏', tip: 'Keep it 1-2 pages max for most roles' },
              { icon: '🎯', tip: 'Tailor keywords to each job description' },
              { icon: '📊', tip: 'Quantify achievements with numbers & percentages' },
              { icon: '🔤', tip: 'Use strong action verbs at the start of bullets' },
              { icon: '🤖', tip: 'Ensure ATS compatibility with clean formatting' },
              { icon: '📧', tip: 'Include a professional email and LinkedIn URL' },
            ].map((t, i) => (
              <div className="footer__tip" key={i}>
                <span className="footer__tip-icon">{t.icon}</span>
                <span>{t.tip}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer__bottom">
          <div className="footer__brand">
            <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="8" fill="url(#footerGrad)" />
              <rect x="8" y="7" width="14" height="18" rx="2" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
              <circle cx="21" cy="21" r="7" fill="url(#footerBrain)" />
              <circle cx="21" cy="21" r="1" fill="white" />
              <defs>
                <linearGradient id="footerGrad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#6366f1" /><stop offset="1" stopColor="#8b5cf6" />
                </linearGradient>
                <linearGradient id="footerBrain" x1="14" y1="14" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#06b6d4" /><stop offset="1" stopColor="#6366f1" />
                </linearGradient>
              </defs>
            </svg>
            <span>Resume Insight AI</span>
          </div>
          <p className="footer__copy">
            Built with Claude AI · Your data is never stored
          </p>
        </div>
      </div>
    </footer>
  );
}
