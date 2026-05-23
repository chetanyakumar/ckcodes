import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { aboutBio } from '../data/portfolioData'

function Counter({ value, label }) {
  const MotionDiv = motion.div
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const increment = Math.max(1, Math.floor(value / 60))
    const id = setInterval(() => {
      start += increment
      if (start >= value) {
        setCount(value)
        clearInterval(id)
        return
      }
      setCount(start)
    }, 20)
    return () => clearInterval(id)
  }, [value])

  return (
    <MotionDiv
      className="counter-card"
      whileHover={{ scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <h3>{count}+</h3>
      <p>{label}</p>
    </MotionDiv>
  )
}

export default function AboutSection() {
  const MotionH2 = motion.h2
  const MotionP = motion.p
  const stats = [
    { label: 'APIs Built', value: 12 },
    { label: 'Backend Projects', value: 6 },
    { label: 'Testing Requests', value: 500 },
  ]

  return (
    <section id="about" className="section">
      <MotionH2
        className="section-heading"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        About
      </MotionH2>
      <MotionP
        className="section-subtitle"
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
      >
        {aboutBio}
      </MotionP>

      <div className="counter-grid about-stats">
        {stats.map((counter) => (
          <Counter key={counter.label} value={counter.value} label={counter.label} />
        ))}
      </div>
    </section>
  )
}
