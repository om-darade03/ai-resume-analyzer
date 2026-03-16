import React, { useState } from 'react'

const PRIORITY_STYLE = {
  high: { bg: 'rgba(239,68,68,0.08)', border: 'rgba(239,68,68,0.2)', dot: '#ef4444', label: 'HIGH' },
  medium: { bg: 'rgba(251,191,36,0.07)', border: 'rgba(251,191,36,0.2)', dot: '#fbbf24', label: 'MED' },
  low: { bg: 'rgba(34,197,94,0.07)', border: 'rgba(34,197,94,0.15)', dot: '#22c55e', label: 'LOW' },
}

export default function Suggestions({ tips, failedRules }) {
  const [expanded, setExpanded] = useState(null)

  return (
    <div className="fade-up fade-up-3 rounded-2xl p-6"
      style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>

      <div className="flex items-start justify-between mb-5">
        <div>
          <h3 className="font-display font-semibold text-lg">Improvement Tips</h3>
          <p className="text-sm mt-1" style={{ color: '#5e5c78' }}>{tips.length} actionable suggestions</p>
        </div>
        {failedRules.length > 0 && (
          <span className="text-xs px-3 py-1.5 rounded-full" style={{ background: 'rgba(239,68,68,0.1)', color: '#f87171', border: '1px solid rgba(239,68,68,0.2)' }}>
            {failedRules.length} gaps found
          </span>
        )}
      </div>

      {failedRules.length > 0 && (
        <div className="mb-5 p-3 rounded-xl" style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.15)' }}>
          <p className="text-xs font-medium mb-2" style={{ color: '#f87171' }}>SECTIONS TO ADD</p>
          <div className="flex flex-wrap gap-2">
            {failedRules.map(rule => (
              <span key={rule} className="text-xs px-2 py-1 rounded-lg"
                style={{ background: 'rgba(239,68,68,0.1)', color: '#fca5a5' }}>
                {rule}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-3">
        {tips.map((tip, i) => {
          const style = PRIORITY_STYLE[tip.priority]
          const isOpen = expanded === i
          return (
            <div key={i}
              onClick={() => setExpanded(isOpen ? null : i)}
              className="rounded-xl p-4 cursor-pointer transition-all duration-200 hover:scale-[1.01]"
              style={{ background: isOpen ? style.bg : 'rgba(255,255,255,0.03)', border: `1px solid ${isOpen ? style.border : 'rgba(255,255,255,0.06)'}` }}>
              <div className="flex items-center gap-3">
                <span className="text-xl flex-shrink-0">{tip.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm">{tip.title}</span>
                    <span className="text-xs px-1.5 py-0.5 rounded font-bold flex-shrink-0"
                      style={{ background: `${style.dot}20`, color: style.dot, fontSize: '9px', letterSpacing: '0.5px' }}>
                      {style.label}
                    </span>
                  </div>
                  {isOpen && (
                    <p className="text-sm mt-2" style={{ color: '#9896b0', lineHeight: 1.6 }}>
                      {tip.desc}
                    </p>
                  )}
                </div>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                  className="flex-shrink-0 transition-transform duration-200"
                  style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', color: '#5e5c78' }}>
                  <path d="M3 5l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
