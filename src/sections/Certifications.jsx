import { motion } from 'framer-motion'
import { ArrowUpRight, BadgeCheck, Sparkles, Terminal } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { portfolioData } from '../data/portfolioData'
import { useLanguage } from '../i18n/useLanguage'

const icons = { terminal: Terminal, sparkles: Sparkles }

export default function Certifications() {
  const { t } = useLanguage()
  return (
    <section className="section-pad section-surface" id="certifications">
      <div className="container">
        <SectionHeading index="05 — CREDENTIALS" title={t('credentialsTitle')} accent={t('credentialsAccent')} description={t('credentialsDescription')} />
        <div className="cert-grid">
          {portfolioData.certifications.map((certification, index) => {
            const Icon = icons[certification.icon]
            return (
              <motion.article
                className="cert-card"
                key={certification.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
              >
                <span className="cert-icon"><Icon size={21} /></span>
                <div className="cert-info">
                  <span className="cert-issuer"><BadgeCheck size={14} /> {certification.issuer}</span>
                  <h3>{certification.title}</h3>
                  <p>{certification.status}</p>
                </div>
                <ArrowUpRight className="cert-arrow" size={17} aria-hidden="true" />
              </motion.article>
            )
          })}
        </div>
        <p className="editor-note">Verify certification status and update the editable status field before publishing.</p>
      </div>
    </section>
  )
}
