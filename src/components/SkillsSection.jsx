import { motion } from 'framer-motion'
import { skillGroups } from '../data/portfolioData'

export default function SkillsSection() {
  const MotionH2 = motion.h2
  const MotionArticle = motion.article
  return (
    <section id="skills" className="section">
      <MotionH2
        className="section-heading"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Skills
      </MotionH2>
      <p className="section-subtitle">Backend-first toolkit with strong CS fundamentals and practical dev tools.</p>

      <div className="skill-grid">
        {skillGroups.map((group, index) => (
          <MotionArticle
            key={group.title}
            className="skill-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.06, duration: 0.4 }}
          >
            <div className="skill-header">
              <span className="skill-name">
                <group.icon />
                {group.title}
              </span>
            </div>
            <div className="tag-wrap">
              {group.skills.map((skill) => (
                <span key={skill} className="tag skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </MotionArticle>
        ))}
      </div>
    </section>
  )
}
