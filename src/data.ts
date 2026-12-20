import type { Experience, Project } from './types'

export const experiences: Experience[] = [
  {
    company: 'DRDO (Defence Research and Development Organisation)', role: 'Software Developer Trainee', period: 'Jun 2026 — Jul 2026 · Hybrid',
    details: ['Contributed to SpeakFlow AI, an AI-powered language learning platform supporting 90+ international languages with personalized learning experiences.', 'Built backend and learning features, including interactive quizzes, flashcards, authentication, progress tracking, and AI-powered conversational modules.'], tags: ['SpeakFlow AI', 'Backend', 'Authentication', 'AI Modules'],
  },
  {
    company: 'CareEase Homecare Private Limited', role: 'Software Developer Intern', period: 'Apr 2026 — Jul 2026 · Remote',
    details: ['Built backend APIs for a digital healthcare product using Python, FastAPI, PostgreSQL, and Supabase.', 'Developed end-to-end features covering API integration, validation, authentication, and role-based access control.', 'Improved reliability with Swagger/OpenAPI documentation, SQL migrations, automated testing, and debugging across backend and frontend systems.'], tags: ['Python', 'FastAPI', 'PostgreSQL', 'Supabase'],
  },
  {
    company: 'National Innovation Foundation – India (DST, Govt. of India)', role: 'Full Stack Developer Intern', period: 'Aug 2025 — Oct 2025 · Remote',
    details: ['Developed and deployed a Patent Management System using Node.js, Express.js, MongoDB, and EJS, centralizing manual patent and innovator management workflows.', 'Designed REST APIs, implemented validation and error handling, and built scalable database structures to automate workflows and improve data organization.'], tags: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
  },
]

export const projects: Project[] = [
  {
    name: 'Zentra Trade', label: 'AI trading simulator', accent: 'violet',
    description: 'A portfolio-first stock trading simulator with live market data, transaction management and an AI Copilot that asks for approval before execution.',
    stack: ['React', 'Node.js', 'Express', 'Supabase'], url: 'https://zentra-trade.vercel.app/',
  },
  {
    name: 'SpeakFlow AI', label: 'Language learning platform', accent: 'blue',
    description: 'An AI-powered language learning platform supporting 90+ languages, conversational practice and meaningful learning progress tracking.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'AI integrations'], url: '#experience',
  },
]

export const socials = {
  github: 'https://github.com/DishaSharma2005',
  linkedin: 'https://linkedin.com/in/disha-sharma-25072005d',
  email: 'sharmadisha25july@gmail.com',
}
