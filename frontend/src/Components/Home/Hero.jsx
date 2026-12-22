import React, { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import PaperPull from './PaperPull'
import SocialLinks from '../SocialLinks'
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
          <div className="hero-socials">
            <SocialLinks />
          </div>
        </div>
      </div>
      <Location />
    </div>
  )
}

export default function Hero({ isNeon, onModeChange }) {
  const [keyboard, setKeyboard] = useState(false)
  const [turning, setTurning] = useState(false)
  const reducedMotion = useReducedMotion()
  const outgoingRef = useRef(null)

  // Only restore focus for a keyboard switch made on this page corner.
  useEffect(() => { setKeyboard(false) }, [isNeon])

  function switchMode(event) {
    if (turning) return
    setTurning(!reducedMotion)
    setKeyboard(event.detail === 0)
    onModeChange(!isNeon)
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
