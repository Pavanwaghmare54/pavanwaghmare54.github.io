import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Download, Mail } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'
import SocialIcon from '../components/SocialIcon'
import profilePhoto from '../assets/pavan-profile.jpg'

const socialLinks = [
  { label: 'GitHub', href: portfolioData.contact.github, icon: <SocialIcon name="github" size={17} />, external: true },
  { label: 'LinkedIn', href: portfolioData.contact.linkedin, icon: <SocialIcon name="linkedin" size={17} />, external: true },
  { label: 'Email', href: `mailto:${portfolioData.contact.email}`, icon: <Mail size={17} /> },
]

export default function Hero() {
  return (
    <section className="hero-section section-pad" id="home">
      <div className="hero-grid container">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
        >
          <div className="eyebrow"><span className="status-dot" /> Pune, India · Financial services</div>
          <p className="hero-kicker">Salesforce engineering · Lending · Financial services</p>
          <h1>Hi, I’m <span>Pavan<br className="desktop-break" /> Waghmare</span></h1>
          <h2>{portfolioData.heroHeadline}</h2>
          <p className="hero-intro">{portfolioData.title}</p>
          <p className="hero-description">{portfolioData.introduction}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore my work <ArrowRight size={16} />
            </a>
            <a className="button button-quiet" href="#contact">
              Contact me <ArrowUpRight size={16} />
            </a>
            <a className="button button-quiet" href={portfolioData.resumeUrl} download>
              Download resume <Download size={15} />
            </a>
          </div>
          <div className="hero-social-row">
            <span>Find me on</span>
            {socialLinks.map(({ label, href, icon, external }) => (
              <a
                href={href}
                key={label}
                aria-label={label}
                target={external ? '_blank' : undefined}
                rel={external ? 'noreferrer' : undefined}
              >
                {icon}
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.96, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: 'easeOut' }}
        >
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="profile-card">
            <div className="profile-card-top">
              <span className="window-dots"><i /><i /><i /></span>
              <span className="profile-location">PUNE · IN</span>
            </div>
            <img className="portrait-placeholder" src={profilePhoto} alt="Pavan Waghmare" fetchPriority="high" />
            <div className="profile-card-bottom">
              <div><strong>{portfolioData.name}</strong><span>Salesforce Engineer</span></div>
            </div>
            <div className="code-float"><span>01</span> scalableSystems<span className="code-punctuation">()</span></div>
          </div>
          <div className="floating-chip chip-top"><span className="chip-icon">⌘</span><span>Apex<br /><b>&amp; LWC</b></span></div>
          <div className="floating-chip chip-bottom"><span className="chip-pulse" /><span>Building for<br /><b>real-world impact</b></span></div>
          <span className="visual-caption">01 / INTRODUCTION</span>
        </motion.div>
        <div className="hero-bottom">
          <div className="tech-strip">
            <span className="tech-label">CURRENT TOOLKIT</span>
            {portfolioData.heroTechnologies.map((technology) => <span className="tech-pill" key={technology}>{technology}</span>)}
          </div>
          <a className="scroll-cue" href="#about"><ArrowDown size={15} /> Scroll to explore</a>
        </div>
      </div>
    </section>
  )
}
