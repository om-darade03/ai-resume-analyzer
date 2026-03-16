export const SKILLS_DB = [
  { name: 'React', keywords: ['react', 'reactjs', 'react.js', 'jsx'] },
  { name: 'JavaScript', keywords: ['javascript', 'js', 'es6', 'es2015', 'ecmascript'] },
  { name: 'HTML', keywords: ['html', 'html5', 'markup'] },
  { name: 'CSS', keywords: ['css', 'css3', 'stylesheet', 'sass', 'scss', 'less'] },
  { name: 'Git', keywords: ['git', 'github', 'gitlab', 'version control', 'bitbucket'] },
  { name: 'Node.js', keywords: ['node', 'nodejs', 'node.js', 'express', 'expressjs'] },
  { name: 'MongoDB', keywords: ['mongodb', 'mongo', 'nosql', 'mongoose'] },
  { name: 'TypeScript', keywords: ['typescript', 'ts', '.ts', 'type-safe'] },
  { name: 'Python', keywords: ['python', 'django', 'flask', 'fastapi'] },
  { name: 'SQL', keywords: ['sql', 'mysql', 'postgresql', 'postgres', 'sqlite', 'database'] },
  { name: 'REST API', keywords: ['rest', 'restful', 'api', 'graphql', 'fetch', 'axios'] },
  { name: 'Docker', keywords: ['docker', 'container', 'kubernetes', 'k8s'] },
  { name: 'AWS', keywords: ['aws', 'amazon web services', 'cloud', 'azure', 'gcp'] },
  { name: 'Tailwind CSS', keywords: ['tailwind', 'tailwindcss'] },
  { name: 'Next.js', keywords: ['next', 'nextjs', 'next.js', 'ssr', 'server-side rendering'] },
  { name: 'Redux', keywords: ['redux', 'zustand', 'state management', 'context api'] },
  { name: 'Testing', keywords: ['jest', 'testing', 'cypress', 'vitest', 'unit test', 'mocha'] },
  { name: 'Figma', keywords: ['figma', 'design', 'ui/ux', 'wireframe', 'prototype'] },
]

export const ATS_RULES = [
  { id: 'contact', label: 'Contact Information', keywords: ['email', 'phone', 'linkedin', 'github', 'portfolio'], weight: 10 },
  { id: 'summary', label: 'Professional Summary', keywords: ['summary', 'objective', 'profile', 'about', 'overview'], weight: 8 },
  { id: 'experience', label: 'Work Experience', keywords: ['experience', 'work', 'employment', 'position', 'role', 'internship'], weight: 15 },
  { id: 'education', label: 'Education', keywords: ['education', 'degree', 'university', 'college', 'bachelor', 'master', 'b.tech', 'b.e', 'mba'], weight: 12 },
  { id: 'skills', label: 'Skills Section', keywords: ['skills', 'technologies', 'tools', 'expertise', 'proficiency'], weight: 10 },
  { id: 'projects', label: 'Projects', keywords: ['project', 'built', 'developed', 'created', 'implemented'], weight: 12 },
  { id: 'achievements', label: 'Achievements/Awards', keywords: ['achievement', 'award', 'certificate', 'honor', 'recognition', 'certified'], weight: 8 },
  { id: 'action_verbs', label: 'Action Verbs', keywords: ['led', 'managed', 'developed', 'designed', 'implemented', 'built', 'created', 'improved', 'increased', 'reduced', 'achieved'], weight: 10 },
]

export const IMPROVEMENT_TIPS = [
  {
    icon: '📊',
    title: 'Quantify Your Achievements',
    desc: 'Add numbers to your impact. Instead of "improved performance", say "improved load time by 40%".',
    priority: 'high',
  },
  {
    icon: '🔑',
    title: 'Use Strong Action Verbs',
    desc: 'Start each bullet with verbs like: Developed, Engineered, Architected, Optimized, Spearheaded, Led.',
    priority: 'high',
  },
  {
    icon: '📏',
    title: 'Keep it 1-2 Pages',
    desc: 'ATS systems prefer concise resumes. Remove outdated experience older than 10 years.',
    priority: 'medium',
  },
  {
    icon: '🔤',
    title: 'Use Standard Section Headings',
    desc: 'Use: Experience, Education, Skills, Projects. Avoid creative headings that ATS cannot parse.',
    priority: 'medium',
  },
  {
    icon: '🔗',
    title: 'Add LinkedIn & GitHub Links',
    desc: 'Include your LinkedIn profile and GitHub portfolio. Recruiters and ATS both value these.',
    priority: 'high',
  },
  {
    icon: '📁',
    title: 'Submit as PDF',
    desc: 'Always submit your resume as PDF to preserve formatting across all ATS platforms.',
    priority: 'low',
  },
  {
    icon: '🎯',
    title: 'Tailor for Each Job',
    desc: 'Mirror keywords from the job description. ATS ranks resumes by keyword match percentage.',
    priority: 'high',
  },
  {
    icon: '🚫',
    title: 'Avoid Tables & Graphics',
    desc: 'Most ATS cannot read text inside tables, columns, headers or footers. Use single-column layouts.',
    priority: 'medium',
  },
]

export function analyzeResume(text) {
  const lower = text.toLowerCase()

  // 1. Detect skills
  const detectedSkills = []
  const missingSkills = []

  SKILLS_DB.forEach(skill => {
    const found = skill.keywords.some(kw => lower.includes(kw))
    if (found) detectedSkills.push(skill.name)
    else missingSkills.push(skill.name)
  })

  // 2. ATS scoring
  let atsScore = 0
  const atsBreakdown = []

  ATS_RULES.forEach(rule => {
    const found = rule.keywords.some(kw => lower.includes(kw))
    if (found) {
      atsScore += rule.weight
      atsBreakdown.push({ ...rule, passed: true })
    } else {
      atsBreakdown.push({ ...rule, passed: false })
    }
  })

  // Skill bonus (up to 15 pts)
  const skillBonus = Math.min(15, Math.round((detectedSkills.length / SKILLS_DB.length) * 15))
  atsScore += skillBonus

  // Word count bonus (up to 5 pts)
  const wordCount = text.split(/\s+/).filter(Boolean).length
  const wordBonus = wordCount > 300 ? 5 : wordCount > 150 ? 3 : 1
  atsScore += wordBonus

  atsScore = Math.min(100, Math.max(0, atsScore))

  // 3. Score label
  let scoreLabel, scoreColor
  if (atsScore >= 80) { scoreLabel = 'Excellent'; scoreColor = '#22c55e' }
  else if (atsScore >= 60) { scoreLabel = 'Good'; scoreColor = '#3b82f6' }
  else if (atsScore >= 40) { scoreLabel = 'Average'; scoreColor = '#f59e0b' }
  else { scoreLabel = 'Needs Work'; scoreColor = '#ef4444' }

  // 4. Dynamic tips based on missing items
  const tips = [...IMPROVEMENT_TIPS]
  const failedRules = atsBreakdown.filter(r => !r.passed).map(r => r.label)

  return {
    atsScore,
    scoreLabel,
    scoreColor,
    detectedSkills,
    missingSkills,
    atsBreakdown,
    tips,
    failedRules,
    wordCount,
    skillBonus,
  }
}
