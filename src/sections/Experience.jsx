import { motion } from 'framer-motion'
import { ArrowUpRight, BriefcaseBusiness } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { portfolioData } from '../data/portfolioData'
import { useLanguage } from '../i18n/useLanguage'

export default function Experience() {
  const { t } = useLanguage()
  return (
    <section className="section-pad section-surface" id="experience">
      <div className="container">
        <SectionHeading index="03 — CAREER" title={t('careerTitle')} accent={t('careerAccent')} description={t('careerDescription')} />
        <div className="timeline">
          {portfolioData.experience.map((item, index) => (
            <motion.article
              className="timeline-item"
              key={`${item.company}-${item.role}`}
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
            >
              <div className="timeline-marker"><BriefcaseBusiness size={15} /></div>
              <div className="timeline-card">
                <div className="timeline-topline">
                  <span className="timeline-date">{item.dates}</span>
                  {item.current && <span className="current-label"><i /> {t('current')}</span>}
                </div>
                <h3>{item.role}</h3>
                <div className="timeline-company">{item.company} <span>·</span> {item.location}</div>
                <p className="timeline-summary">{item.summary}</p>
                <div className="timeline-tags">
                  {item.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                </div>
                <details className="timeline-details">
                  <summary>{t('responsibilities')}</summary>
                  <ul>{item.responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}</ul>
                </details>
                <a className="text-link" href="#contact">{t('discussExperience')} <ArrowUpRight size={14} /></a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
