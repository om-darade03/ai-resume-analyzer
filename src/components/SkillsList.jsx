import React from 'react'

function SkillBadge({ name, detected }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 hover:scale-105 cursor-default"
      style={detected ? {
        background: 'rgba(34,197,94,0.1)',
        color: '#4ade80',
        border: '1px solid rgba(34,197,94,0.25)',
      } : {
        background: 'rgba(239,68,68,0.08)',
        color: '#f87171',
        border: '1px solid rgba(239,68,68,0.2)',
      }}
    >
      <span style={{ fontSize: '10px' }}>{detected ? '●' : '○'}</span>
      {name}
    </span>
  )
}

export default function SkillsList({ detected, missing }) {
  const detectedPct = Math.round((detected.length / (detected.length + missing.length)) * 100)

  return (
    <div className="fade-up fade-up-2 rounded-2xl p-6"
      style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>

      <div className="flex items-start justify-between mb-5">
        <div>
          <h3 className="font-display font-semibold text-lg">Skills Analysis</h3>
          <p className="text-sm mt-1" style={{ color: '#5e5c78' }}>{detected.length} of {detected.length + missing.length} skills found</p>
        </div>
        <span className="text-xs px-3 py-1.5 rounded-full font-medium"
          style={{ background: 'rgba(139,92,246,0.12)', color: '#a78bfa', border: '1px solid rgba(139,92,246,0.25)' }}>
          {detectedPct}% Match
        </span>
      </div>

      {/* Detected */}
      <div className="mb-5">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-2 h-2 rounded-full" style={{ background: '#22c55e' }}></div>
          <span className="text-xs font-medium uppercase tracking-wider" style={{ color: '#4ade80' }}>
            Detected Skills ({detected.length})
          </span>
        </div>
        {detected.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {detected.map(s => <SkillBadge key={s} name={s} detected={true} />)}
          </div>
        ) : (
          <p className="text-sm" style={{ color: '#5e5c78' }}>No matching skills found</p>
        )}
      </div>

      {/* Divider */}
      <div className="my-5" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}></div>

      {/* Missing */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <div className="w-2 h-2 rounded-full" style={{ background: '#f87171' }}></div>
          <span className="text-xs font-medium uppercase tracking-wider" style={{ color: '#f87171' }}>
            Missing Skills ({missing.length})
          </span>
        </div>
        {missing.length > 0 ? (
          <>
            <div className="flex flex-wrap gap-2 mb-3">
              {missing.map(s => <SkillBadge key={s} name={s} detected={false} />)}
            </div>
            <p className="text-xs mt-3 px-3 py-2.5 rounded-xl"
              style={{ background: 'rgba(251,191,36,0.06)', color: '#fbbf24', border: '1px solid rgba(251,191,36,0.15)' }}>
              💡 Add these skills to your resume if you have experience with them
            </p>
          </>
        ) : (
          <p className="text-sm" style={{ color: '#4ade80' }}>🎉 All skills detected!</p>
        )}
      </div>

      {/* Bar */}
      <div className="mt-5">
        <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.07)' }}>
          <div className="h-full rounded-full transition-all duration-1000"
            style={{ width: `${detectedPct}%`, background: 'linear-gradient(90deg, #22c55e, #4ade80)' }}/>
        </div>
      </div>
    </div>
  )
}
