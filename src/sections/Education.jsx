import { motion } from 'framer-motion'
import { ArrowUpRight, GraduationCap } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { portfolioData } from '../data/portfolioData'
import { useLanguage } from '../i18n/useLanguage'

export default function Education() {
  const { t } = useLanguage()
  return (
    <section className="section-pad" id="education">
      <div className="container">
        <SectionHeading index="06 — EDUCATION" title={t('educationTitle')} accent={t('educationAccent')} description={t('educationDescription')} />
        <div className="education-grid">
          {portfolioData.education.map((item, index) => (
            <motion.article
              className="education-card"
              key={item.qualification}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
            >
              <span className="education-icon"><GraduationCap size={21} /></span>
              <div className="education-info">
                <span className="timeline-date">{item.dates}</span>
                <h3>{item.qualification}</h3>
                <p>{item.institution}</p>
                <span>{item.affiliation}</span>
              </div>
              <ArrowUpRight size={17} className="cert-arrow" aria-hidden="true" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
