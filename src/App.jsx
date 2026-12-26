import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Certifications from './sections/Certifications'
import Education from './sections/Education'
import Contact from './sections/Contact'
import { LanguageProvider } from './i18n/LanguageContext'
import './App.css'

function getInitialTheme() {
  try {
    const savedTheme = window.localStorage.getItem('pavan-portfolio-theme')
    return savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : 'dark'
  } catch {
    return 'dark'
  }
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      window.localStorage.setItem('pavan-portfolio-theme', theme)
    } catch {
      // Theme selection still works for the current page if storage is unavailable.
    }
  }, [theme])

  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <Navbar theme={theme} onThemeToggle={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')} />
        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Certifications />
          <Education />
          <Contact />
        </main>
        <Footer />
      </MotionConfig>
    </LanguageProvider>
  )
}
