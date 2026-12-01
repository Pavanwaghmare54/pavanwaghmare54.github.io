import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight, BriefcaseBusiness, Globe2, Network, Package, X,
} from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { portfolioData } from '../data/portfolioData'

const icons = {
  briefcase: BriefcaseBusiness,
  globe: Globe2,
  network: Network,
  package: Package,
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)
  const modalRef = useRef(null)
  const modalTriggerRef = useRef(null)

  useEffect(() => {
    if (!selectedProject) {
      modalTriggerRef.current?.focus()
      return undefined
    }

    const closeButton = modalRef.current?.querySelector('button')
    const handleModalKeys = (event) => {
      if (event.key === 'Escape') setSelectedProject(null)
      if (event.key === 'Tab') {
        event.preventDefault()
        closeButton?.focus()
      }
    }

    closeButton?.focus()
    document.addEventListener('keydown', handleModalKeys)
    return () => document.removeEventListener('keydown', handleModalKeys)
  }, [selectedProject])

  return (
    <section className="section-pad" id="projects">
      <div className="container">
        <SectionHeading index="04 — SELECTED WORK" title="Building for" accent="lending and finance." description="Selected Salesforce delivery across loan origination, integrations, and managed packages." />
        <div className="projects-grid">
          {portfolioData.projects.map((project, index) => {
            const Icon = icons[project.icon]
            return (
              <motion.article
                className="project-card"
                key={project.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
              >
                <div className="project-meta"><span>{project.number} / {String(portfolioData.projects.length).padStart(2, '0')}</span><span>{project.category}</span></div>
                <div className="project-icon"><Icon size={20} /></div>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                  {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                </div>
                <button className="project-link" type="button" onClick={(event) => {
                  modalTriggerRef.current = event.currentTarget
                  setSelectedProject(project)
                }}>
                  View project details <ArrowUpRight size={15} />
                </button>
              </motion.article>
            )
          })}
        </div>
        <p className="privacy-note">Additional client names and proprietary implementation details are omitted; confirm public approval for each reference.</p>
      </div>

      {selectedProject && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setSelectedProject(null)
        }}>
          <section className="project-modal" ref={modalRef} role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <button className="modal-close icon-button" type="button" onClick={() => setSelectedProject(null)} aria-label="Close project details">
              <X size={19} />
            </button>
            <p className="section-index">{selectedProject.number} — PROJECT DETAILS</p>
            <h2 id="modal-title">{selectedProject.title}</h2>
            <p>{selectedProject.description}</p>
            <h3>Key contributions</h3>
            <ul className="project-contributions">
              {selectedProject.contribution.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <h3>Technologies</h3>
            <div className="project-tags">{selectedProject.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
          </section>
        </div>
      )}
    </section>
  )
}
