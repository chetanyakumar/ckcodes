import { motion } from 'framer-motion'
import { education } from '../data/portfolioData'

export default function EducationSection() {
  const MotionH2 = motion.h2
  const MotionArticle = motion.article
  return (
    <section id="education" className="section">
      <MotionH2
        className="section-heading"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Education
      </MotionH2>
      <p className="section-subtitle">Academic journey aligned with backend development and core computer science.</p>

      <div className="edu-grid">
        {education.map((item, index) => (
          <MotionArticle
            key={item.degree}
            className="edu-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.12, duration: 0.5 }}
          >
            <div className="edu-icon">
              <item.icon />
            </div>
            <h3>{item.degree}</h3>
            <h4>{item.institution}</h4>
            <span className="edu-period">{item.period}</span>
            {item.coursework ? <p><strong>Coursework:</strong> {item.coursework}</p> : null}
          </MotionArticle>
        ))}
      </div>
    </section>
  )
}
