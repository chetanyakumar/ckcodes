import { motion } from 'framer-motion'
import { FaGithub } from 'react-icons/fa'
import { projects } from '../data/portfolioData'

export default function ProjectsSection() {
  const MotionH2 = motion.h2
  const MotionDiv = motion.div
  const MotionArticle = motion.article
  return (
    <section id="projects" className="section">
      <MotionH2
        className="section-heading"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Featured Projects
      </MotionH2>
      <p className="section-subtitle">Backend-focused projects with API performance, auth, and database optimization work.</p>
      <MotionDiv className="project-grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
        {projects.map((project, index) => (
            <MotionArticle
              key={project.title}
              className="project-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div className="project-body">
                <h3>{project.title}</h3>
                <div className="tag-wrap">
                  {project.tech.map((tag) => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
                <ul className="project-points">
                  {project.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <div className="project-actions">
                  <a href={project.githubUrl} target="_blank" rel="noreferrer">
                    <FaGithub /> GitHub
                  </a>
                </div>
              </div>
            </MotionArticle>
        ))}
      </MotionDiv>
    </section>
  )
}
