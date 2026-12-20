export type Project = {
  name: string
  label: string
  description: string
  stack: string[]
  url: string
  accent: 'violet' | 'blue'
}

export type Experience = {
  company: string
  role: string
  period: string
  details: string[]
  tags: string[]
}
