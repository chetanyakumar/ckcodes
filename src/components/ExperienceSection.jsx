import { motion } from 'framer-motion'
import { experience } from '../data/portfolioData'

export default function ExperienceSection() {
  const MotionH2 = motion.h2
  const MotionArticle = motion.article
  return (
    <section id="experience" className="section">
      <MotionH2
        className="section-heading"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Experience & Internship
      </MotionH2>
      <p className="section-subtitle">Hands-on backend delivery experience from architecture to API testing.</p>

      <div className="experience-line">
        {experience.map((item, index) => (
          <MotionArticle
            key={item.period}
            className="experience-card"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.12 }}
          >
            <span>{item.period}</span>
            <h3>{item.role}</h3>
            <h4>{item.company}</h4>
            <ul className="project-points">
              {item.bullets.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </MotionArticle>
        ))}
      </div>
    </section>
  )
}
