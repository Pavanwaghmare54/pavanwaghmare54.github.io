import { useState } from 'react'
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'
import SocialIcon from '../components/SocialIcon'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [feedback, setFeedback] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const body = `From: ${form.name} (${form.email})\n\n${form.message}`
    const mailto = `mailto:${portfolioData.contact.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`
    setFeedback('Your email app will open with this message ready to review.')
    window.location.href = mailto
  }

  const updateField = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  return (
    <section className="section-pad contact-section" id="contact">
      <div className="container">
        <div className="contact-panel">
          <div className="contact-copy">
            <p className="section-index">07 — GET IN TOUCH</p>
            <h2>Let’s build something <span>that matters.</span></h2>
            <p className="contact-lead">
              Have a Salesforce challenge, a fintech idea, or just want to connect? I’d be glad to hear from you.
            </p>
            <a className="contact-email" href={`mailto:${portfolioData.contact.email}`}>
              <span className="contact-icon"><Mail size={18} /></span>
              <span><small>WRITE ME DIRECTLY</small><strong>{portfolioData.contact.email}</strong></span>
              <ArrowUpRight size={16} />
            </a>
            <a className="contact-whatsapp" href={portfolioData.contact.whatsapp} target="_blank" rel="noreferrer">
              <span className="whatsapp-icon"><MessageCircle size={18} /></span>
              <span><small>TALK WITH ME ON</small><strong>WhatsApp</strong></span>
              <ArrowUpRight size={16} />
            </a>
            <div className="contact-detail"><MapPin size={16} /> {portfolioData.location}</div>
            <a className="contact-detail contact-phone" href={`tel:${portfolioData.contact.phone.replace(/\s/g, '')}`}>
              <Phone size={16} /> {portfolioData.contact.phone}
            </a>
            <div className="contact-socials">
              <a href={portfolioData.contact.linkedin} target="_blank" rel="noreferrer"><SocialIcon name="linkedin" /> LinkedIn</a>
              <a href={portfolioData.contact.github} target="_blank" rel="noreferrer"><SocialIcon name="github" /> GitHub</a>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-heading"><span>START A CONVERSATION</span><span className="form-asterisk">*</span></div>
            <div className="form-row">
              <label>Name<input name="name" autoComplete="name" required value={form.name} onChange={updateField} placeholder="Your name" /></label>
              <label>Email<input name="email" type="email" autoComplete="email" required value={form.email} onChange={updateField} placeholder="you@example.com" /></label>
            </div>
            <label>Subject<input name="subject" required value={form.subject} onChange={updateField} placeholder="What would you like to discuss?" /></label>
            <label>Message<textarea name="message" rows="4" required value={form.message} onChange={updateField} placeholder="A little context goes a long way..." /></label>
            <button className="button button-primary form-submit" type="submit">Open email draft <Send size={15} /></button>
            <p className="form-note">This opens your email app; the website does not send or store your message.</p>
            {feedback && <p className="form-feedback" role="status">{feedback}</p>}
          </form>
        </div>
      </div>
    </section>
  )
}
