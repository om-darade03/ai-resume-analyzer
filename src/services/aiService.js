// services/aiService.js
// Sends resume text to Claude (Anthropic API) for analysis

const SYSTEM_PROMPT = `You are an expert resume analyst and career coach with 15+ years of experience in technical recruiting and HR.

Analyze the provided resume text and return a JSON object with the following structure:

{
  "score": <number 0-100>,
  "ats_score": <number 0-100>,
  "grade": <"A+" | "A" | "B+" | "B" | "C+" | "C" | "D">,
  "summary": "<2-3 sentence overall assessment>",
  "strengths": [
    { "title": "<strength title>", "description": "<brief explanation>" }
  ],
  "missing_skills": [
    { "skill": "<skill name>", "category": "<Technical|Soft|Certification|Tools>" }
  ],
  "suggestions": [
    {
      "priority": "<High|Medium|Low>",
      "category": "<Formatting|Content|Keywords|Experience|Education|Skills>",
      "title": "<suggestion title>",
      "detail": "<actionable suggestion detail>"
    }
  ],
  "keywords": {
    "found": ["<keyword1>", "<keyword2>"],
    "missing": ["<keyword1>", "<keyword2>"]
  },
  "sections": {
    "contact": <true|false>,
    "summary": <true|false>,
    "experience": <true|false>,
    "education": <true|false>,
    "skills": <true|false>,
    "projects": <true|false>,
    "certifications": <true|false>
  }
}

Be thorough, realistic, and actionable. Return ONLY the JSON object, no markdown, no extra text.`;

export async function analyzeResume(resumeText) {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: `Please analyze this resume:\n\n${resumeText}`,
        },
      ],
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err?.error?.message || `API error: ${response.status}`);
  }

  const data = await response.json();
  const raw = data.content?.map((b) => b.text || '').join('') || '';

  try {
    const clean = raw.replace(/```json|```/g, '').trim();
    return JSON.parse(clean);
  } catch {
    throw new Error('Failed to parse AI response. Please try again.');
  }
}
