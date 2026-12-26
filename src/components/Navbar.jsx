import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'
import ThemeToggle from './ThemeToggle'
import { useLanguage } from '../i18n/useLanguage'

export default function Navbar({ theme, onThemeToggle }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const { language, setLanguage, t } = useLanguage()

  useEffect(() => {
    const sections = ['home', ...portfolioData.navigation.map((item) => item.href.slice(1))]
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveSection(visible.target.id)
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0, 0.2, 0.5] },
    )

    sections.forEach((id) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <nav className="nav-shell container" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Pavan Waghmare home">
          <span className="brand-mark">P</span>
          <span>Pavan<span className="brand-period">.</span></span>
        </a>

        <button
          className="menu-toggle icon-button"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-links"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <div className={`nav-content${menuOpen ? ' is-open' : ''}`} id="primary-links">
          <div className="nav-links">
            {portfolioData.navigation.map((item) => (
              <a
                className={activeSection === item.href.slice(1) ? 'active' : ''}
                href={item.href}
                key={item.href}
                onClick={closeMenu}
              >
                {t(`nav.${item.href.slice(1)}`)}
              </a>
            ))}
          </div>
          <div className="nav-actions">
            <ThemeToggle theme={theme} onToggle={onThemeToggle} />
            <label className="language-select" title={t('language')}>
              <span className="sr-only">{t('language')}</span>
              <select value={language} onChange={(event) => setLanguage(event.target.value)} aria-label={t('language')}>
                <option value="en">English</option>
                <option value="hi">हिन्दी</option>
                <option value="mr">मराठी</option>
              </select>
            </label>
            <a className="button button-small button-outline" href={portfolioData.resumeUrl} download>
              {t('resume')} <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </nav>
    </header>
  )
}
