import React, { useRef } from 'react'
import { useInView } from 'framer-motion'
import BrandLink from '../BrandLink'
import ModeSwitch from '../ModeSwitch'
import SocialLinks from '../SocialLinks'
import Railway from './Railway'
import './Footer.css'

const sections = [
  ['Home', 'Home'],
  ['about', 'About Me'],
  ['services', 'My Services'],
  ['works', 'Featured Works'],
  ['experience', 'Experience'],
  ['contact', 'Contact'],
]

function Arrow() {
  return (
    <svg className="closing-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 19 19 5M6 5h13v13" />
    </svg>
  )
}

function Vision() {
  const scene = useRef(null)
  const visible = useInView(scene, { once: true, amount: .25 })

  return (
    <section id="vision" aria-labelledby="vision-title" ref={scene} className={`vision${visible ? ' in-view' : ''}`}>
      <Railway />
      <div className="vision-copy">
        <h2 id="vision-title">
          Got a Vision? <br />
          Let’s Bring It to <span>Life!</span>
        </h2>
        <p>Bring a rough sketch or a work in progress. Let’s talk through the next step together.</p>
        <a className="vision-call" href="#contact">
          Book a call <Arrow />
        </a>
      </div>
    </section>
  )
}

export default function Footer({ isNeon, onModeChange }) {
  return (
    <div className={`portfolio-closing${isNeon ? ' is-neon' : ''}`}>
      <Vision />
      <footer className="portfolio-footer">
        <div className="footer-directory">
          <div className="footer-identity">
            <BrandLink className="footer-brand" />
            <a className="footer-email" href="mailto:Thissadenugoon@gmail.com">
              Thissadenugoon@gmail.com <Arrow />
            </a>
          </div>
          <nav className="footer-links" aria-label="Footer">
            {sections.map(([id, title]) => <a href={`#${id}`} key={id}>{title}</a>)}
          </nav>
          <div className="footer-social">
            <p>Find me online</p>
            <div><SocialLinks facebook email={false} /></div>
          </div>
        </div>
        <div className="footer-baseline">
          <p>© {new Date().getFullYear()} Thisara Goonetilleke. All rights reserved.</p>
          <p className="footer-credit">
            Designed &amp; built with
            <svg viewBox="0 0 24 24" fill="currentColor" role="img" aria-label="love">
              <path d="M12 21C9 18 1 13 1 7.5 1 1.6 8 .1 12 5c4-4.9 11-3.4 11 2.5C23 13 15 18 12 21Z" />
            </svg>
            in Sri Lanka
          </p>
          <ModeSwitch isNeon={isNeon} onModeChange={onModeChange} />
          <a className="footer-top" href="#Home">Back to top <span><Arrow /></span></a>
        </div>
      </footer>
    </div>
  )
}
