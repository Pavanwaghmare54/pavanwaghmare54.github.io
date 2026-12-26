import { motion } from 'framer-motion'
import { BriefcaseBusiness, Braces, Layers3, Link, Network, ShieldCheck, Sparkles, Terminal } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { portfolioData } from '../data/portfolioData'
import { useLanguage } from '../i18n/useLanguage'

const icons = {
  code: Braces,
  network: Network,
  link: Link,
  layers: Layers3,
  shield: ShieldCheck,
  briefcase: BriefcaseBusiness,
  sparkles: Sparkles,
  terminal: Terminal,
}

export default function Skills() {
  const { t } = useLanguage()
  return (
    <section className="section-pad" id="skills">
      <div className="container">
        <SectionHeading index="02 — CAPABILITIES" title={t('skillsTitle')} accent={t('skillsAccent')} description={t('skillsDescription')} />
        <div className="skills-grid">
          {portfolioData.skillGroups.map((group, index) => {
            const Icon = icons[group.icon]
            return (
              <motion.article
                className="skill-card"
                key={group.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <div className="skill-card-head">
                  <span className="skill-icon"><Icon size={19} /></span>
                  <span className="skill-count">{String(group.skills.length).padStart(2, '0')} {t('skillsCount')}</span>
                </div>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <div className="skill-tags">
                  {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
