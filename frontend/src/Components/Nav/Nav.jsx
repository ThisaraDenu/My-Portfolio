import React, { useEffect, useRef, useState } from 'react'
import cvPdf from '../../assets/THISARA DENUWAN.pdf'
import './Nav.css'

const links = [
  ['works', 'Work'],
  ['about', 'About'],
  ['skills', 'Skills'],
  ['contact', 'Contact'],
]

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuRef = useRef(null)
  const toggleRef = useRef(null)

  useEffect(() => {
    const updateNav = () => setScrolled(window.scrollY > 24)
    updateNav()
    window.addEventListener('scroll', updateNav, { passive: true })
    return () => window.removeEventListener('scroll', updateNav)
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return
    const closeOutside = (event) => {
      if (!menuRef.current.contains(event.target)) setIsMenuOpen(false)
    }
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
        toggleRef.current.focus()
      }
    }
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [isMenuOpen])

  const sectionLinks = links.map(([id, label]) => (
    <a key={id} href={`#${id}`}>{label}</a>
  ))

  return (
    <nav aria-label="Main" className={`portfolio-nav${scrolled ? ' is-scrolled' : ''}`}>
      <a href="#Home" className="portfolio-brand" aria-label="Thisara Denuwan home">
        <svg viewBox="0 0 60 40" fill="currentColor" aria-hidden="true">
          <path d="M6 1h31l-4 9H22L10 39H0L12 10H2z" />
          <path d="M40 1h3c13 0 20 10 14 23-4 10-12 15-24 15H15l10-25h10l-6 16h6c6 0 11-4 13-10 2-5-1-10-7-10h-5z" />
        </svg>
        Thisara Denuwan
      </a>
      <div className="portfolio-links">{sectionLinks}</div>
      <div
        ref={menuRef}
        className="portfolio-menu"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setIsMenuOpen(false)
        }}
      >
        <button
          type="button"
          ref={toggleRef}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
          aria-controls="portfolio-dropdown"
          onClick={() => setIsMenuOpen(open => !open)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
            <path d={isMenuOpen ? 'M5 5l14 14M5 19 19 5' : 'M3 6h18M3 12h18M3 18h18'} />
          </svg>
        </button>
        <div id="portfolio-dropdown" hidden={!isMenuOpen} onClick={() => setIsMenuOpen(false)}>
          <a href="#Home">Home</a>
          <div className="portfolio-mobile-links">{sectionLinks}</div>
          <a href="#services">Services</a>
          <a href="#experience">Experience</a>
          <a href={cvPdf} download="THISARA DENUWAN.pdf">Download CV</a>
          <a href="#contact">Book a call</a>
        </div>
      </div>
    </nav>
  )
}

export default Nav
