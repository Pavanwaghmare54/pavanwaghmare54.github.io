import { ArrowUp, Mail, MessageCircle } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'
import SocialIcon from './SocialIcon'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <a className="brand" href="#home">
          <span className="brand-mark">P</span>
          <span>Pavan<span className="brand-period">.</span></span>
        </a>
        <p>Lending and financial services solutions, built on Salesforce.</p>
        <div className="footer-links">
          {portfolioData.navigation.map((item) => (
            <a href={item.href} key={item.href}>{item.label}</a>
          ))}
          <a className="button button-small button-outline footer-resume" href={portfolioData.resumeUrl} download>Download resume</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {currentYear} {portfolioData.name}. All rights reserved.</span>
        <div className="footer-socials">
          <a href={portfolioData.contact.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <SocialIcon name="github" />
          </a>
          <a href={portfolioData.contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <SocialIcon name="linkedin" />
          </a>
          <a href={`mailto:${portfolioData.contact.email}`} aria-label="Email">
            <Mail size={16} />
          </a>
          <a href={portfolioData.contact.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp">
            <MessageCircle size={16} />
          </a>
          <a className="back-top" href="#home" aria-label="Back to top">
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}
