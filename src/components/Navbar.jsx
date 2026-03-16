import React from 'react'

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4"
      style={{ background: 'rgba(6,6,18,0.8)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(139,92,246,0.15)' }}>
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #7c3aed, #2563eb)' }}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <rect x="2" y="2" width="6" height="8" rx="1" fill="white" opacity="0.9"/>
            <rect x="2" y="12" width="6" height="4" rx="1" fill="white" opacity="0.5"/>
            <rect x="10" y="2" width="6" height="4" rx="1" fill="white" opacity="0.5"/>
            <rect x="10" y="8" width="6" height="8" rx="1" fill="white" opacity="0.9"/>
            <circle cx="13" cy="5" r="1.5" fill="#a78bfa"/>
          </svg>
        </div>
        <span className="font-display font-bold text-lg tracking-tight">
          Resume<span style={{ color: '#a78bfa' }}>IQ</span>
        </span>
      </div>
      <div className="flex items-center gap-2 text-sm" style={{ color: '#9896b0' }}>
        <div className="w-2 h-2 rounded-full" style={{ background: '#22c55e', boxShadow: '0 0 6px #22c55e' }}></div>
        ATS Analyzer
      </div>
    </nav>
  )
}
