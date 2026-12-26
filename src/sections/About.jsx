import { motion } from 'framer-motion'
import { ArrowUpRight, Braces, BriefcaseBusiness, Globe2, Network, Package } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { portfolioData } from '../data/portfolioData'
import { useLanguage } from '../i18n/useLanguage'

const icons = {
  briefcase: BriefcaseBusiness,
  network: Network,
  globe: Globe2,
  package: Package,
}

export default function About() {
  const { t } = useLanguage()
  return (
    <section className="section-pad section-surface" id="about">
      <div className="container">
        <SectionHeading index="01 — ABOUT" title={t('aboutTitle')} accent={t('aboutAccent')} description={t('aboutDescription')} />
        <div className="about-layout">
          <motion.div
            className="about-copy"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <span className="about-mark"><Braces size={22} /></span>
            <p className="about-lead">{portfolioData.about.lead}</p>
            {portfolioData.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <a className="text-link" href="#experience">{t('experienceLink')} <ArrowUpRight size={15} /></a>
          </motion.div>
          <div className="highlight-stack">
            {portfolioData.about.highlights.map(({ icon, value, label }, index) => {
              const Icon = icons[icon]
              return (
              <motion.div
                className="highlight-card"
                key={label}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <span className="highlight-icon"><Icon size={18} /></span>
                <strong>{value}</strong><span>{label}</span>
              </motion.div>
              )
            })}
            <p className="highlight-note">{t('figures')}</p>
          </div>
        </div>
        <div className="about-principles">
          {portfolioData.about.principles.map((principle) => <span key={principle}>{principle}</span>)}
        </div>
      </div>
    </section>
  )
}
