import { useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { motion } from 'framer-motion'
import { roles } from '../data/portfolioData'
import Scene3D from './Scene3D'

export default function HeroSection() {
  const MotionDiv = motion.div
  const MotionA = motion.a
  const [text, setText] = useState('')
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const activeRole = roles[roleIndex]
    let index = 0
    const typeTimer = setInterval(() => {
      index += 1
      setText(activeRole.slice(0, index))
      if (index >= activeRole.length) {
        clearInterval(typeTimer)
        setTimeout(() => {
          setText('')
          setRoleIndex((prev) => (prev + 1) % roles.length)
        }, 1400)
      }
    }, 65)

    return () => clearInterval(typeTimer)
  }, [roleIndex])

  return (
    <section id="home" className="section hero">
      <MotionDiv
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="hero-content"
      >
        <h1>Hi, I&apos;m <span className="hero-name">Chetanya Kumar</span></h1>
        <p className="hero-subtitle">Backend Developer · REST APIs · Full-Stack Web Development</p>

        <MotionDiv
          className="location-chip"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
        >
          📍 Mathura, India
        </MotionDiv>

        <p className="typing-line">
          {text}
          <span className="cursor-blink">|</span>
        </p>

        <div className="hero-actions">
          <MotionA
            href="#projects"
            className="btn-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            View Projects
          </MotionA>
        </div>
      </MotionDiv>

      <MotionDiv
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, delay: 0.2 }}
        className="hero-canvas-card"
      >
        <Canvas camera={{ position: [0, 0, 4], fov: 52 }}>
          <Scene3D />
        </Canvas>
      </MotionDiv>
    </section>
  )
}
