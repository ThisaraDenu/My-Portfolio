import React, { useEffect, useRef, useState } from 'react'
import BrandLink from '../BrandLink'
import cvPdf from '../../assets/THISARA DENUWAN.pdf'
import './Nav.css'

const links = [
  ['works', 'Work'],
  ['about', 'About'],
  ['services', 'My Services'],
  ['contact', 'Contact'],
]

function Nav({ isNeon }) {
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
    <nav aria-label="Main" className={`portfolio-nav${isNeon ? ' is-neon' : ''}${scrolled ? ' is-scrolled' : ''}`}>
      <BrandLink className="portfolio-brand" />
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
          <a href="#experience">Experience</a>
          <a href={cvPdf} download="THISARA DENUWAN.pdf">Download CV</a>
          <a href="#contact">Book a call</a>
        </div>
      </div>
    </nav>
  )
}

export default Nav
