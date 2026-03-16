import React, { useEffect, useState } from 'react'

export default function ScoreCard({ score, label, color, breakdown, wordCount }) {
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 100)
    return () => clearTimeout(t)
  }, [])

  const radius = 54
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (score / 100) * circumference

  const passed = breakdown.filter(r => r.passed).length
  const total = breakdown.length

  return (
    <div className="fade-up fade-up-1 rounded-2xl p-6"
      style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>

      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="font-display font-semibold text-lg">ATS Score</h3>
          <p className="text-sm mt-1" style={{ color: '#5e5c78' }}>Applicant Tracking System</p>
        </div>
        <span className="text-xs px-3 py-1.5 rounded-full font-medium"
          style={{ background: `${color}20`, color: color, border: `1px solid ${color}40` }}>
          {label}
        </span>
      </div>

      {/* Ring + Score */}
      <div className="flex items-center gap-6 mb-6">
        <div className="relative flex-shrink-0">
          <svg width="128" height="128" viewBox="0 0 128 128">
            <circle cx="64" cy="64" r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="10"/>
            <circle
              cx="64" cy="64" r={radius}
              fill="none"
              stroke={color}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={animated ? offset : circumference}
              transform="rotate(-90 64 64)"
              style={{ transition: 'stroke-dashoffset 1.4s cubic-bezier(0.34,1.56,0.64,1)', filter: `drop-shadow(0 0 8px ${color}60)` }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-display font-bold text-3xl" style={{ color }}>{score}</span>
            <span className="text-xs" style={{ color: '#5e5c78' }}>/ 100</span>
          </div>
        </div>

        {/* Mini stats */}
        <div className="flex flex-col gap-3 flex-1">
          <div>
            <div className="flex justify-between text-xs mb-1.5" style={{ color: '#9896b0' }}>
              <span>ATS Sections</span>
              <span style={{ color }}>{passed}/{total}</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.07)' }}>
              <div className="h-full rounded-full transition-all duration-1000"
                style={{ width: animated ? `${(passed/total)*100}%` : '0%', background: color, boxShadow: `0 0 6px ${color}80` }}/>
            </div>
          </div>
          <div className="text-xs" style={{ color: '#5e5c78' }}>
            <span style={{ color: '#e2e0f0' }}>{wordCount}</span> words detected
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-4">
        <div className="flex justify-between text-xs mb-2" style={{ color: '#9896b0' }}>
          <span>Overall Score</span>
          <span style={{ color }}>{score}%</span>
        </div>
        <div className="h-2.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.07)' }}>
          <div className="h-full rounded-full transition-all duration-1000 delay-300"
            style={{
              width: animated ? `${score}%` : '0%',
              background: `linear-gradient(90deg, ${color}, ${color}99)`,
              boxShadow: `0 0 10px ${color}60`
            }}/>
        </div>
      </div>

      {/* ATS Checklist */}
      <div className="mt-5 space-y-2">
        <p className="text-xs font-medium mb-3" style={{ color: '#5e5c78' }}>ATS CHECKLIST</p>
        {breakdown.map((rule) => (
          <div key={rule.id} className="flex items-center gap-3 text-xs">
            <div className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: rule.passed ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.12)' }}>
              <span style={{ fontSize: '9px' }}>{rule.passed ? '✓' : '✗'}</span>
            </div>
            <span style={{ color: rule.passed ? '#e2e0f0' : '#5e5c78' }}>{rule.label}</span>
            {rule.passed && <span className="ml-auto text-xs" style={{ color: '#22c55e' }}>+{rule.weight}pts</span>}
          </div>
        ))}
      </div>
    </div>
  )
}
