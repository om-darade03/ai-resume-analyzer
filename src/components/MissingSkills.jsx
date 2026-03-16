// components/MissingSkills.jsx
import React from 'react';
import './MissingSkills.css';

const CATEGORY_COLORS = {
  Technical: { color: '#6366f1', bg: 'rgba(99,102,241,0.1)', border: 'rgba(99,102,241,0.25)' },
  Soft: { color: '#8b5cf6', bg: 'rgba(139,92,246,0.1)', border: 'rgba(139,92,246,0.25)' },
  Certification: { color: '#06b6d4', bg: 'rgba(6,182,212,0.1)', border: 'rgba(6,182,212,0.25)' },
  Tools: { color: '#f59e0b', bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.25)' },
};

export default function MissingSkills({ skills = [] }) {
  const byCategory = skills.reduce((acc, s) => {
    const cat = s.category || 'Technical';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(s.skill);
    return acc;
  }, {});

  return (
    <div className="missing-skills">
      <div className="missing-skills__header">
        <div className="missing-skills__title-wrap">
          <div className="missing-skills__icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
          </div>
          <div>
            <h3 className="missing-skills__title">Missing Skills</h3>
            <span className="missing-skills__subtitle">{skills.length} skills to consider adding</span>
          </div>
        </div>

        <div className="missing-skills__legend">
          {Object.entries(CATEGORY_COLORS).map(([cat, cfg]) => (
            <span key={cat} className="missing-skills__legend-item" style={{ color: cfg.color }}>
              <span style={{ background: cfg.color, width: 6, height: 6, borderRadius: '50%', display: 'inline-block' }} />
              {cat}
            </span>
          ))}
        </div>
      </div>

      <div className="missing-skills__body">
        {Object.entries(byCategory).map(([cat, catSkills], ci) => {
          const cfg = CATEGORY_COLORS[cat] || CATEGORY_COLORS.Technical;
          return (
            <div className="missing-skills__group" key={cat}>
              <span className="missing-skills__cat-label" style={{ color: cfg.color }}>
                {cat}
              </span>
              <div className="missing-skills__tags">
                {catSkills.map((skill, i) => (
                  <span
                    key={i}
                    className="missing-skill-tag"
                    style={{ color: cfg.color, background: cfg.bg, borderColor: cfg.border, animationDelay: `${(ci * 5 + i) * 0.05}s` }}
                  >
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                    </svg>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
