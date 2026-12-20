import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Menu, Moon, Shield, Sun, X } from 'lucide-react'
import { experiences, socials } from './data'
import './styles.css'

type Theme = 'dark' | 'light'

function ThemeToggle({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  return <button className="icon-button" onClick={onToggle} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} title="Toggle theme">
    {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
  </button>
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem('avefold-theme') as Theme) || 'dark')
  const [experienceIndex, setExperienceIndex] = useState(0)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('avefold-theme', theme) }, [theme])

  const experience = experiences[experienceIndex]
  const previousExperience = () => setExperienceIndex((experienceIndex + experiences.length - 1) % experiences.length)
  const nextExperience = () => setExperienceIndex((experienceIndex + 1) % experiences.length)

  return <div className="site-shell">
    <nav className="nav container" aria-label="Main navigation"><a className="brand" href="#top"><span className="brand-mark">DS</span><span>Disha Sharma<span className="brand-dot">.</span></span></a><div id="primary-navigation" className={`nav-links${mobileMenuOpen ? ' mobile-open' : ''}`}><a href="#about" onClick={() => setMobileMenuOpen(false)}>About</a><a href="#work" onClick={() => setMobileMenuOpen(false)}>Projects</a><a href="#experience" onClick={() => setMobileMenuOpen(false)}>Experience</a></div><ThemeToggle theme={theme} onToggle={() => setTheme(theme === 'dark' ? 'light' : 'dark')} /><button className="mobile-menu-toggle icon-button" type="button" aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={mobileMenuOpen} aria-controls="primary-navigation" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>{mobileMenuOpen ? <X size={18}/> : <Menu size={18}/>}</button></nav>

    <main id="top" className="container">
      <section id="about" className="intro-section">
        <div className="intro-copy"><p className="kicker">SOFTWARE DEVELOPER · FULL STACK & BACKEND</p><h1>About <em>Me</em></h1><p className="intro-bio">I’m <strong>Disha Sharma</strong>, a Computer Science undergraduate at Dronacharya College of Engineering (2024–2028). I build reliable full-stack and backend software, with experience as a Software Developer Trainee at DRDO and Software Developer Intern at CareEase, and as a Full Stack Developer Intern at the National Innovation Foundation.</p><p className="coursework"><span>Relevant coursework:</span> Data Structures & Algorithms, OOP, DBMS, Operating Systems, Computer Networks.</p></div>

        <div className="snapshot-block"><p className="section-label">QUICK SNAPSHOT</p><div className="snapshot-grid"><article><span>EDUCATION</span><strong>B.Tech Computer Science<br/>Dronacharya College of Engineering · 2028</strong></article><article><span>CGPA</span><strong>8.15 Overall</strong></article><article><span>CODING PROFILES</span><strong><a href="https://leetcode.com/Sharma_Disha25" target="_blank" rel="noreferrer">LeetCode · 230+ · 1509</a><a href={socials.github} target="_blank" rel="noreferrer">GitHub</a></strong></article><article><span>THE BIG CODE</span><strong>Top 1,500 · Google India 2026</strong></article><article><span>HACKTOBERFEST</span><strong>Supercontributor Badge · 2025</strong></article><article><span>KICKBOXING</span><strong>National Level Silver Medalist · 20+ medals</strong></article></div></div>

        <div className="skills-block"><p className="section-label">THREE TECHNICAL STRENGTHS</p><div className="skills-grid"><article><span className="skill-index">01 / FULL STACK</span><h2>MERN Stack</h2><p>MongoDB · Express.js · React · Node.js</p></article><article><span className="skill-index">02 / BACKEND</span><h2>API Engineering</h2><p>Python · FastAPI · PostgreSQL · Supabase</p></article><article><span className="skill-index">03 / FOUNDATIONS</span><h2>Computer Science</h2><p>DSA · OOP · SQL · Software design</p></article></div></div>

        <div className="contact-row"><span className="section-label">GET IN TOUCH</span><a href={`mailto:${socials.email}`}><Mail size={15}/>{socials.email}</a><a href={socials.linkedin} target="_blank" rel="noreferrer"><Linkedin size={15}/>LinkedIn</a><a href={socials.github} target="_blank" rel="noreferrer"><Github size={15}/>GitHub</a></div>
      </section>

      <section id="work" className="section feature-section"><header className="feature-heading"><p className="kicker">SELECTED WORK</p><h2>One I’m proud of.</h2></header><article className="featured-project"><div className="project-visual"><span className="project-kicker">FULL STACK · AI TRADING SIMULATOR</span><span className="project-count">01</span><div className="project-visual-title">Zentra<br/><em>Trade</em></div><div className="project-visual-orbit orbit-one"/><div className="project-visual-orbit orbit-two"/><span className="project-visual-foot">MARKET SIMULATION / 2026</span></div><div className="featured-copy"><p className="section-label">PROUDEST PROJECT</p><h3>Zentra Trade</h3><p>A stock trading simulator with live market data, portfolio and transaction management, and an AI Copilot that analyzes your portfolio and asks for approval before executing trades.</p><div className="project-tags">{['React', 'Node.js', 'Express', 'Supabase', 'AI Copilot'].map((tag) => <span key={tag}>{tag}</span>)}</div><a className="button portfolio-button" href="https://disha-portfolio.onrender.com" target="_blank" rel="noreferrer">Explore all projects <ArrowUpRight size={16}/></a><a className="button primary" href="https://zentra-trade.vercel.app/" target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15}/></a></div></article></section>

      <section id="experience" className="section experience-section">
        <header className="experience-heading"><p className="kicker">EXPERIENCE</p><p>Roles and work from research, healthcare technology, and product development.</p></header>
        <div className="experience-controls"><div className="experience-dots" aria-label="Choose experience">{experiences.map((item, index) => <button key={item.company} className={index === experienceIndex ? 'active' : ''} onClick={() => setExperienceIndex(index)} aria-label={`Show experience ${index + 1}`} aria-current={index === experienceIndex ? 'true' : undefined} />)}</div><div className="experience-pager"><span>{String(experienceIndex + 1).padStart(2, '0')} / {String(experiences.length).padStart(2, '0')}</span><button onClick={previousExperience} aria-label="Previous experience"><ArrowLeft size={14} /></button><button onClick={nextExperience} aria-label="Next experience"><ArrowRight size={14} /></button></div></div>
        <div className="experience-deck"><div className="experience-card-back back-two"/><div className="experience-card-back back-one"/><article className="experience-card" key={experience.company}><div className="experience-card-meta"><span className="experience-period"><Shield size={12}/>{experience.period}</span><span className="experience-number">{String(experienceIndex + 1).padStart(2, '0')} / {String(experiences.length).padStart(2, '0')}</span></div><h3>{experience.role}</h3><h4>{experience.company}</h4><ul>{experience.details.map((detail) => <li key={detail}>{detail}</li>)}</ul><div className="experience-tags">{experience.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="experience-company-tab"><strong>{experience.company.split(' (')[0]}</strong><span>{experience.period}</span><Shield size={14}/></div></article></div>
      </section>
    </main>
    <footer className="footer container"><span>© 2026 Disha Sharma</span><span>Building thoughtful software</span><a href="#top">Back to top ↑</a></footer>
  </div>
}
