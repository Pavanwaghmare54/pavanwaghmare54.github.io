import { useState } from 'react'
import { ArrowUpRight, Mail, MapPin, Phone, Send } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'
import SocialIcon from '../components/SocialIcon'
import { useLanguage } from '../i18n/useLanguage'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [feedback, setFeedback] = useState('')
  const { t } = useLanguage()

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
            <p className="section-index">07 — {t('getInTouch')}</p>
            <h2>{t('buildTitle')} <span>{t('buildAccent')}</span></h2>
            <p className="contact-lead">
              {t('buildLead')}
            </p>
            <a className="contact-email" href={`mailto:${portfolioData.contact.email}`}>
              <span className="contact-icon"><Mail size={18} /></span>
              <span><small>{t('writeDirectly')}</small><strong>{portfolioData.contact.email}</strong></span>
              <ArrowUpRight size={16} />
            </a>
            <a className="contact-whatsapp" href={portfolioData.contact.whatsapp} target="_blank" rel="noreferrer">
              <span className="whatsapp-icon"><SocialIcon name="whatsapp" size={18} /></span>
              <span><small>{t('talkOn')}</small><strong>WhatsApp</strong></span>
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
            <div className="form-heading"><span>{t('startConversation')}</span><span className="form-asterisk">*</span></div>
            <div className="form-row">
              <label>{t('name')}<input name="name" autoComplete="name" required value={form.name} onChange={updateField} placeholder={t('namePlaceholder')} /></label>
              <label>Email<input name="email" type="email" autoComplete="email" required value={form.email} onChange={updateField} placeholder={t('emailPlaceholder')} /></label>
            </div>
            <label>{t('subject')}<input name="subject" required value={form.subject} onChange={updateField} placeholder={t('subjectPlaceholder')} /></label>
            <label>{t('message')}<textarea name="message" rows="4" required value={form.message} onChange={updateField} placeholder={t('messagePlaceholder')} /></label>
            <button className="button button-primary form-submit" type="submit">{t('openEmail')} <Send size={15} /></button>
            <p className="form-note">{t('formNote')}</p>
            {feedback && <p className="form-feedback" role="status">{feedback}</p>}
          </form>
        </div>
      </div>
    </section>
  )
}
