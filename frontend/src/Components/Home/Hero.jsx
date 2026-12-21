import React, { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import PaperPull from './PaperPull'
import classicVideo from '../../assets/head-turn.mp4'
import classicPoster from '../../assets/head-turn.webp'
import neonVideo from '../../assets/neon-head-turn.mp4'
import neonPoster from '../../assets/neon-head-turn.webp'
import './Hero.css'

const localTime = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Colombo',
  hour: 'numeric',
  minute: '2-digit',
})

function Location() {
  const [time, setTime] = useState(() => localTime.format())
  useEffect(() => {
    const timer = setInterval(() => setTime(localTime.format()), 10000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="hero-location">
      <span className="hero-label">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <ellipse cx="12" cy="12" rx="4.5" ry="10" />
          <path d="M2 12h20" />
        </svg>
        Based in
      </span>
      <p>Malabe,<br />Sri Lanka</p>
      <span>{time}</span>
    </div>
  )
}

function ModeCorner({ isNeon, onSwitch, focusOnMount }) {
  const nextMode = isNeon ? 'Classic' : 'Neon'
  const shadeId = `fold-shade-${nextMode}`

  return (
    <button
      type="button"
      className="hero-mode"
      aria-label={`${nextMode} Mode`}
      onClick={onSwitch}
      autoFocus={focusOnMount}
    >
      <svg viewBox="0 0 116 92" aria-hidden="true">
        <defs>
          <radialGradient id={shadeId} gradientUnits="userSpaceOnUse" cx="48" cy="27" r="54">
            <stop stopColor="#777" />
            <stop offset=".35" stopColor="#454545" />
            <stop offset=".72" stopColor="#181818" />
            <stop offset="1" stopColor="#050505" />
          </radialGradient>
        </defs>
        <path d="M116 0C115 40 91 46 49 27C66 73 52 92 0 92H116Z" fill={`url(#${shadeId})`} />
      </svg>
      <span>
        {nextMode}<br />Mode
        <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
          <path d="M11 11 1.5 1.5M1.5 9V1.5H9" />
        </svg>
      </span>
    </button>
  )
}

function Portrait({ src, poster }) {
  const videoRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const video = videoRef.current
    if (!video || !window.IntersectionObserver) return

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        video.pause()
        video.currentTime = 0
      } else {
        video.play().catch(() => {
          // Browsers that block autoplay still display the poster.
        })
      }
    }, { threshold: 0.2 })

    observer.observe(video)
    return () => observer.disconnect()
  }, [reducedMotion])

  if (reducedMotion) return <img src={poster} alt="" />

  return <video ref={videoRef} src={src} poster={poster} muted playsInline autoPlay aria-hidden="true" />
}

function SocialLinks() {
  return (
    <div className="hero-socials">
      <a href="https://github.com/ThisaraDenu" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
        </svg>
      </a>
      <a href="https://www.linkedin.com/in/thisara-denuwan-82b669391/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      </a>
      <a href="mailto:Thissadenugoon@gmail.com" aria-label="Email Thisara">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="4.5" width="20" height="15" rx="1.75" />
          <path d="m3 6 9 7 9-7" />
        </svg>
      </a>
    </div>
  )
}

function HeroPage({ isNeon, onSwitch, outgoingRef, focusOnMount }) {
  const outgoing = Boolean(outgoingRef)
  return (
    <div
      ref={outgoingRef}
      className={`portfolio-hero${isNeon ? ' is-neon' : ''}${outgoing ? ' is-outgoing' : ''}`}
      inert={outgoing}
    >
      <div className="hero-portrait">
        <Portrait src={isNeon ? neonVideo : classicVideo} poster={isNeon ? neonPoster : classicPoster} />
        <ModeCorner isNeon={isNeon} onSwitch={onSwitch} focusOnMount={focusOnMount} />
      </div>
      <div className="hero-intro">
        <h1 id={outgoing ? undefined : 'hero-name'}>Thisara</h1>
        <p>Full-stack developer building<br />web and mobile apps.</p>
        <div className="hero-actions">
          <a className="hero-work" href="#works">
            View work
            <svg viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
              <path d="M0 0h6v6H0zM8 0h6v6H8zM0 8h6v6H0zM8 8h6v6H8z" />
            </svg>
          </a>
          <SocialLinks />
        </div>
      </div>
      <Location />
    </div>
  )
}

export default function Hero() {
  const [{ isNeon, keyboard }, setMode] = useState({ isNeon: false, keyboard: false })
  const [turning, setTurning] = useState(false)
  const reducedMotion = useReducedMotion()
  const outgoingRef = useRef(null)

  function switchMode(event) {
    if (turning) return
    setTurning(!reducedMotion)
    setMode({ isNeon: !isNeon, keyboard: event.detail === 0 })
  }

  return (
    <section id="Home" aria-labelledby="hero-name" className="hero-stage">
      {/* Keep the playing video on the old sheet until the fold clears it. */}
      <HeroPage key={isNeon} isNeon={isNeon} onSwitch={switchMode} focusOnMount={keyboard} />
      {turning && <HeroPage key={!isNeon} isNeon={!isNeon} outgoingRef={outgoingRef} />}
      {turning && <PaperPull sheetRef={outgoingRef} setTurning={setTurning} />}
    </section>
  )
}
