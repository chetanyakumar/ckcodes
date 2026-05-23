import { FaEnvelope, FaGithub, FaLinkedin, FaLocationArrow, FaPhoneAlt } from 'react-icons/fa'
import { motion } from 'framer-motion'
import { contactDetails } from '../data/portfolioData'

export default function ContactSection() {
  const MotionH2 = motion.h2
  const MotionDiv = motion.div
  return (
    <section id="contact" className="section">
      <MotionH2
        className="section-heading"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Contact
      </MotionH2>
      <p className="section-subtitle">Let&apos;s connect for backend opportunities and collaborative builds.</p>

      <div className="contact-grid contact-grid-single">
        <MotionDiv
          className="contact-side"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <p className="location-tag">
            <FaLocationArrow />
            {contactDetails.location}
          </p>
          <p style={{ color: '#8ea4c8', lineHeight: 1.7, margin: '14px 0 24px' }}>
            Open for internships, collaborations, and student developer opportunities.
          </p>
          <div className="social-row">
            <a href={contactDetails.linkedin} target="_blank" rel="noreferrer">
              <FaLinkedin /> linkedin.com/in/chetanya-kumar
            </a>
            <a href={contactDetails.github} target="_blank" rel="noreferrer">
              <FaGithub /> github.com/chetanyakumar
            </a>
            <a href={`mailto:${contactDetails.email}`}>
              <FaEnvelope /> {contactDetails.email}
            </a>
            <a href={`tel:${contactDetails.phone.replace(/\s+/g, '')}`}>
              <FaPhoneAlt /> {contactDetails.phone}
            </a>
          </div>
        </MotionDiv>
      </div>
    </section>
  )
}
