import React, { useState, useRef } from 'react'
import * as pdfjsLib from 'pdfjs-dist'

pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js`

export default function ResumeUpload({ onAnalyze, isAnalyzing }) {
  const [dragging, setDragging] = useState(false)
  const [fileName, setFileName] = useState('')
  const [error, setError] = useState('')
  const [extracting, setExtracting] = useState(false)
  const inputRef = useRef()

  const extractText = async (file) => {
    setExtracting(true)
    setError('')
    try {
      const arrayBuffer = await file.arrayBuffer()
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise
      let fullText = ''
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i)
        const content = await page.getTextContent()
        fullText += content.items.map(item => item.str).join(' ') + '\n'
      }
      setExtracting(false)
      onAnalyze(fullText, file.name)
    } catch (err) {
      setExtracting(false)
      setError('Could not read PDF. Make sure it is a valid, text-based PDF.')
    }
  }

  const handleFile = (file) => {
    if (!file) return
    if (file.type !== 'application/pdf') {
      setError('Only PDF files are supported.')
      return
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('File size must be under 10 MB.')
      return
    }
    setFileName(file.name)
    setError('')
    extractText(file)
  }

  const onDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    handleFile(e.dataTransfer.files[0])
  }

  const loading = extracting || isAnalyzing

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        onClick={() => !loading && inputRef.current.click()}
        className={`relative rounded-2xl border-2 border-dashed cursor-pointer transition-all duration-300 ${dragging ? 'dropzone-active scale-[1.01]' : ''}`}
        style={{
          borderColor: dragging ? 'rgba(167,139,250,0.9)' : 'rgba(139,92,246,0.35)',
          background: dragging ? 'rgba(139,92,246,0.08)' : 'rgba(255,255,255,0.03)',
          padding: '3rem 2rem',
        }}
      >
        <input ref={inputRef} type="file" accept=".pdf" className="hidden" onChange={e => handleFile(e.target.files[0])} />

        {loading ? (
          <div className="flex flex-col items-center gap-4">
            <div className="flex gap-2">
              <div className="loading-dot w-3 h-3 rounded-full" style={{ background: '#a78bfa' }}></div>
              <div className="loading-dot w-3 h-3 rounded-full" style={{ background: '#a78bfa' }}></div>
              <div className="loading-dot w-3 h-3 rounded-full" style={{ background: '#a78bfa' }}></div>
            </div>
            <p className="text-sm font-medium" style={{ color: '#a78bfa' }}>
              {extracting ? 'Extracting text from PDF…' : 'Analyzing your resume…'}
            </p>
            {fileName && <p className="text-xs" style={{ color: '#5e5c78' }}>{fileName}</p>}
          </div>
        ) : fileName ? (
          <div className="flex flex-col items-center gap-3">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: 'rgba(34,197,94,0.15)' }}>
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <path d="M7 14l5 5 9-9" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="text-center">
              <p className="font-medium text-sm" style={{ color: '#22c55e' }}>PDF Loaded Successfully</p>
              <p className="text-xs mt-1" style={{ color: '#5e5c78' }}>{fileName}</p>
            </div>
            <p className="text-xs" style={{ color: '#5e5c78' }}>Click to upload a different file</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center"
              style={{ background: 'rgba(139,92,246,0.12)', border: '1px solid rgba(139,92,246,0.25)' }}>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <path d="M16 22V10M16 10l-5 5M16 10l5 5" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <rect x="4" y="24" width="24" height="4" rx="2" fill="#a78bfa" opacity="0.3"/>
              </svg>
            </div>
            <div className="text-center">
              <p className="font-semibold text-base" style={{ color: '#e2e0f0' }}>
                Drop your resume here
              </p>
              <p className="text-sm mt-1" style={{ color: '#5e5c78' }}>
                or <span style={{ color: '#a78bfa' }}>click to browse</span> — PDF only, max 10 MB
              </p>
            </div>
            <div className="flex gap-3 mt-2">
              {['ATS Score', 'Skills Check', 'Smart Tips'].map((tag) => (
                <span key={tag} className="text-xs px-3 py-1 rounded-full"
                  style={{ background: 'rgba(139,92,246,0.1)', color: '#a78bfa', border: '1px solid rgba(139,92,246,0.2)' }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {error && (
        <div className="mt-3 flex items-center gap-2 text-sm px-4 py-3 rounded-xl"
          style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', color: '#fca5a5' }}>
          ⚠ {error}
        </div>
      )}
    </div>
  )
}
