import { useEffect, useMemo, useState } from 'react'
import AboutSection from './components/AboutSection'
import ContactSection from './components/ContactSection'
import EducationSection from './components/EducationSection'
import ExperienceSection from './components/ExperienceSection'
import HeroSection from './components/HeroSection'
import Navbar from './components/Navbar'
import ProjectsSection from './components/ProjectsSection'
import SkillsSection from './components/SkillsSection'

function FloatingParticles() {
  const [particles] = useState(() =>
    Array.from({ length: 12 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 4 + 2,
      duration: Math.random() * 18 + 14,
      delay: Math.random() * 10,
      opacity: Math.random() * 0.3 + 0.1,
    }))
  )

  return (
    <>
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </>
  )
}

function App() {
  const [loading, setLoading] = useState(true)
  const [progress, setProgress] = useState(0)
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 })
  const [lightMode, setLightMode] = useState(false)
  const year = useMemo(() => new Date().getFullYear(), [])

  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 1200)
    return () => clearTimeout(timeout)
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY
      const pageHeight = document.documentElement.scrollHeight - window.innerHeight
      const nextProgress = pageHeight <= 0 ? 0 : (scrollTop / pageHeight) * 100
      setProgress(nextProgress)
    }

    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onMove = (event) => setCursorPosition({ x: event.clientX, y: event.clientY })
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('light', lightMode)
  }, [lightMode])

  return (
    <main className="site-shell">
      {loading ? (
        <div className="loader-screen">
          <div className="loader-ring" />
          <p>Loading premium portfolio experience...</p>
        </div>
      ) : null}

      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <div className="cursor-glow" style={{ left: cursorPosition.x, top: cursorPosition.y }} />
      <FloatingParticles />

      <Navbar lightMode={lightMode} toggleTheme={() => setLightMode((prev) => !prev)} />
      <HeroSection />
      <div className="section-divider" />
      <AboutSection />
      <div className="section-divider" />
      <SkillsSection />
      <div className="section-divider" />
      <ProjectsSection />
      <div className="section-divider" />
      <ExperienceSection />
      <div className="section-divider" />
      <EducationSection />
      <div className="section-divider" />
      <ContactSection />

      <footer className="site-footer">
        © {year} Chetanya Kumar. Crafted with React, Tailwind, Framer Motion & Three.js.
      </footer>
    </main>
  )
}

export default App
