import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'
import classicFigure from '../../assets/services-figure-classic.png'
import classicOrbit from '../../assets/services-orbit-classic.png'
import neonFigure from '../../assets/services-figure-neon.png'
import neonOrbit from '../../assets/services-orbit-neon.png'
import './Services.css'

const services = [
  {
    title: 'Frontend Development',
    label: 'Frontend',
    target: 'laptop',
    specs: [['Frameworks', 'React, Next.js'], ['Styling', 'Tailwind CSS'], ['Focus', 'Accessibility']],
    description: 'I build responsive web interfaces that load quickly and work with a keyboard, mouse or touchscreen.',
  },
  {
    title: 'UI/UX Design',
    label: 'UI/UX',
    target: 'keyboard',
    specs: [['Tools', 'Figma, Photoshop'], ['Planning', 'Wireframes'], ['Delivery', 'Prototypes']],
    description: 'I turn user flows into interactive prototypes and design reusable components for a consistent interface.',
  },
  {
    title: 'Backend API Development',
    label: 'Backend',
    target: 'servers',
    specs: [['Runtime', 'Node.js'], ['Framework', 'Express'], ['Database', 'MongoDB']],
    description: 'I build REST APIs that connect apps to their data and manage authentication and access for different users.',
  },
]

const number = value => String(value).padStart(2, '0')

const motionPreference = window.matchMedia?.('(prefers-reduced-motion: reduce)')
function watchMotionPreference(update) {
  motionPreference?.addEventListener('change', update)
  return () => motionPreference?.removeEventListener('change', update)
}

// Match each object in the illustration to a stop along the sticky section.
function scrollRange(section) {
  const stage = section.firstElementChild
  return {
    start: section.getBoundingClientRect().top - (parseFloat(getComputedStyle(stage).top) || 0),
    length: section.offsetHeight - stage.offsetHeight,
  }
}

function ServicesCover({ onExplore }) {
  const hint = useRef(null)

  useEffect(() => {
    const label = hint.current
    const cover = label.parentElement
    const gap = 18
    let x, y

    function positionHint() {
      const bounds = cover.getBoundingClientRect()
      const width = label.offsetWidth
      const height = label.offsetHeight
      const left = x + gap + width < bounds.right - 6 ? x + gap : x - gap - width
      const top = y + gap + height < Math.min(bounds.bottom, window.innerHeight) - 6
        ? y + gap : y - gap - height
      label.style.setProperty('--hint-x', `${Math.max(6, left - bounds.left)}px`)
      label.style.setProperty('--hint-y', `${top - bounds.top}px`)
    }

    function follow(event) {
      x = event.clientX
      y = event.clientY
      positionHint()
    }

    // Scrolling can bring the illustration under a stationary mouse.
    function enter(event) {
      follow(event)
      window.addEventListener('scroll', positionHint, { passive: true })
      window.addEventListener('resize', positionHint)
    }

    function leave() {
      window.removeEventListener('scroll', positionHint)
      window.removeEventListener('resize', positionHint)
    }

    cover.addEventListener('mouseenter', enter)
    cover.addEventListener('mousemove', follow)
    cover.addEventListener('mouseleave', leave)
    return () => {
      leave()
      cover.removeEventListener('mouseenter', enter)
      cover.removeEventListener('mousemove', follow)
      cover.removeEventListener('mouseleave', leave)
    }
  }, [])

  return (
    <button type="button" className="services-cover" aria-label="Explore services" onClick={onExplore}>
      <span className="services-hint" ref={hint} aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
          strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 9l12 4.5-5 2.5-2.5 5zM4 4l2 2M10 2v3M2 10h3M14 6l2-2M6 14l-2 2" />
        </svg>
        <span>Click anywhere</span>
        <span>Tap anywhere</span>
      </span>
    </button>
  )
}

function ServiceTitle({ title, reduced }) {
  const [text, setText] = useState(title)
  useEffect(() => {
    if (reduced) return
    let frame
    const start = performance.now()
    const symbols = 'ABCDEF0123456789_'
    function decode(now) {
      const progress = Math.min(1, Math.max(0, (now - start - 280) / 380))
      const end = Math.floor(progress * title.length)
      const noise = title.slice(end, end + 3).replace(/\S/g, () => symbols[Math.floor(Math.random() * symbols.length)])
      setText(title.slice(0, end) + noise)
      if (progress < 1) frame = requestAnimationFrame(decode)
    }
    frame = requestAnimationFrame(decode)
    return () => cancelAnimationFrame(frame)
  }, [title, reduced])

  return (
    <h3>
      <span className="sr-only">{title}</span>
      <span aria-hidden="true">{reduced ? title : text}</span>
    </h3>
  )
}

function ServicePanel({ service, index, reduced }) {
  return (
    <article className="service-panel">
      <div className="service-tag">Service {number(index + 1)} / {number(services.length)}</div>
      <ServiceTitle title={service.title} reduced={reduced} />
      <dl>
        {service.specs.map(([term, value]) => (
          <div key={term}><dt>{term}</dt><dd>{value}</dd></div>
        ))}
      </dl>
      <p>{service.description}</p>
      <a href="#works"><kbd>Enter</kbd> View work <span aria-hidden="true">↗</span></a>
    </article>
  )
}

// Both square illustrations share the same circuit paths and server lights.
function CircuitLights() {
  return (
    <svg className="service-circuit" viewBox="0 0 1254 1254" aria-hidden="true">
      <g fill="none" stroke="white" strokeWidth="4" strokeLinecap="round">
        <path pathLength="1" d="M1045 201L1054 163L1074 138L1107 131L1138 100" />
        <path pathLength="1" d="M1119 242L1152 239L1160 218L1181 193L1199 177" />
        <path pathLength="1" d="M1111 288L1143 284L1166 264L1200 259" />
      </g>
      <g fill="white">
        <circle cx="1049" cy="876" r="6" />
        <circle cx="1065" cy="942" r="6" />
        <circle cx="1080" cy="1006" r="6" />
      </g>
    </svg>
  )
}

export default function Services({ isNeon, onModeChange }) {
  const section = useRef(null)
  const stage = useRef(null)
  const swipe = useRef(null)
  const reduced = useSyncExternalStore(watchMotionPreference, () => motionPreference?.matches ?? false)
  const [index, setIndex] = useState(0)
  const [visible, setVisible] = useState(false)
  const [open, setOpen] = useState(false)
  const current = services[index]

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      const shortScreen = entry.rootBounds?.height < entry.boundingClientRect.height
      setVisible(entry.intersectionRatio >= (shortScreen ? .4 : .65))
      if (entry.intersectionRatio < .01 && entry.boundingClientRect.top > 0) setOpen(false)
    }, { threshold: [.01, .4, .65] })
    observer.observe(stage.current)
    return () => observer.disconnect()
  }, [])

  // When leaving downward, keep the destination in place as the extra scroll
  // room collapses. Wait for smooth scrolling to links like #works to finish.
  useEffect(() => {
    if (!open || visible) return
    const node = section.current
    let timer
    function resetAfterScroll() {
      clearTimeout(timer)
      timer = setTimeout(() => {
        const bottom = node.getBoundingClientRect().bottom
        const navHeight = document.querySelector('.portfolio-nav')?.offsetHeight ?? 0
        if (!node.offsetHeight || bottom > navHeight + 1) return
        flushSync(() => setOpen(false))
        window.scrollBy({ top: node.getBoundingClientRect().bottom - bottom, behavior: 'instant' })
      }, 150)
    }
    resetAfterScroll()
    window.addEventListener('scroll', resetAfterScroll, { passive: true })
    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', resetAfterScroll)
    }
  }, [open, visible])

  useEffect(() => {
    if (!open || !visible) return
    const node = section.current
    function followScroll() {
      const { start, length } = scrollRange(node)
      if (length <= 0) return
      const progress = Math.min(1, Math.max(0, -start / length))
      setIndex(Math.round(progress * (services.length - 1)))
    }
    followScroll()
    window.addEventListener('scroll', followScroll, { passive: true })
    window.addEventListener('resize', followScroll)
    return () => {
      window.removeEventListener('scroll', followScroll)
      window.removeEventListener('resize', followScroll)
    }
  }, [open, visible])

  function explore() {
    setIndex(0)
    setOpen(true)
    section.current.scrollIntoView?.({ behavior: 'instant' })
  }

  const showOverview = useCallback(() => {
    section.current.scrollIntoView?.({ behavior: 'instant' })
    setOpen(false)
  }, [])

  const select = useCallback(next => {
    const selected = (next + services.length) % services.length
    setIndex(selected)
    const { start, length } = scrollRange(section.current)
    if (length > 0) {
      window.scrollBy({ top: start + length * selected / (services.length - 1), behavior: 'instant' })
    }
  }, [])

  useEffect(() => {
    if (!open || !visible) return
    function handleKey(event) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey ||
          event.target.closest?.('input, textarea, select, [contenteditable], .portfolio-nav, [role="dialog"]')) return
      switch (event.key) {
        case 'ArrowUp':
        case 'ArrowDown': {
          const next = index + (event.key === 'ArrowUp' ? -1 : 1)
          if (next < 0 || next >= services.length || !scrollRange(section.current).length) return
          select(next)
          break
        }
        case 'ArrowLeft':
        case 'ArrowRight':
          select(index + (event.key === 'ArrowLeft' ? -1 : 1))
          break
        case 'Escape':
          showOverview()
          break
        case 'Enter':
          if (event.target.closest?.('a, button')) return
          stage.current.querySelector('.service-panel a')?.click()
          break
        default:
          return
      }
      event.preventDefault()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [visible, open, index, select, showOverview])

  function finishSwipe(event) {
    if (!swipe.current) return
    const dx = event.changedTouches[0].clientX - swipe.current.clientX
    const dy = event.changedTouches[0].clientY - swipe.current.clientY
    swipe.current = null
    if (Math.abs(dx) > 38 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      select(index + (dx < 0 ? 1 : -1))
    }
  }

  function parallax(event) {
    if (reduced || event.pointerType !== 'mouse') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - .5
    const y = (event.clientY - bounds.top) / bounds.height - .5
    event.currentTarget.style.setProperty('--look-x', x * 2 + '%')
    event.currentTarget.style.setProperty('--look-y', y * 1.6 + '%')
  }

  return (
    <section id="services" ref={section} aria-labelledby="services-heading"
      className={`portfolio-services${isNeon ? ' is-neon' : ''}${open ? ' is-exploring' : ''}`}
      data-preview={visible && !open}>
      <div ref={stage} className="services-stage" onPointerMove={open ? parallax : undefined}
        onTouchStart={e => { swipe.current = open && e.touches.length === 1 ? e.touches[0] : null }}
        onTouchEnd={open ? finishSwipe : undefined}>
        <div className={`services-view${open ? ' is-open' : ''}`} data-target={current.target}>
          {!open && <ServicesCover onExplore={explore} />}
          <header className="services-header">
            <h2 id="services-heading">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <path d="M2 7 12 2l10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5" />
              </svg>
              My Services
            </h2>
            <button type="button" className="services-mode" onClick={() => onModeChange(!isNeon)}
              aria-label={`Switch to ${isNeon ? 'Classic' : 'Neon'} mode`}>
              <i /> {isNeon ? 'Neon' : 'Classic'} mode
              <svg viewBox="0 0 18 14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M1 4h15l-3-3M17 10H2l3 3" />
              </svg>
            </button>
          </header>

          <img className="services-figure" src={isNeon ? neonFigure : classicFigure}
            alt="" loading="lazy" />

          <div className="services-rig" inert={!open}>
            <div className="service-art">
              <img src={isNeon ? neonOrbit : classicOrbit} alt="" loading="lazy" />
              {open && !reduced && <CircuitLights />}
              {open && !reduced && (
                <img key={current.target} className="service-pulse"
                  src={isNeon ? neonOrbit : classicOrbit} alt="" />
              )}
              {open && services.map((service, i) => (
                <button type="button" className={`service-object is-${service.target}`} key={service.target}
                  aria-label={`Inspect ${service.title}`} aria-pressed={index === i}
                  onClick={() => select(i)} />
              ))}
              <div className="service-frame" aria-hidden="true">
                {open && <span key={index} className="service-scan" />}
                <span className="service-lock">{current.label}</span>
              </div>
            </div>
            {open && (
              <svg key={index} className="service-leader" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <path pathLength="1" d="M0 99H38L76 2H100" vectorEffect="non-scaling-stroke" />
              </svg>
            )}
            <div className="service-readout" aria-live="polite" aria-atomic="true">
              {open && <ServicePanel key={index} service={current} index={index} reduced={reduced} />}
            </div>
          </div>

          <div className="service-index" role="group" aria-label="Choose a service" hidden={!open}>
            <span aria-hidden="true"><b>{number(index + 1)}</b> / {number(services.length)}</span>
            {services.map((service, i) => (
              <button type="button" key={service.target} onClick={() => select(i)}
                aria-label={service.title} aria-pressed={open && i === index}>
                {number(i + 1)}<i />{service.label}
              </button>
            ))}
          </div>
          <div className="services-controls" hidden={!open}>
            <button type="button" aria-label="Previous service" onClick={() => select(index - 1)}>←</button>
            <button type="button" aria-label="Next service" onClick={() => select(index + 1)}>→</button>
            <button type="button" className="services-overview" onClick={showOverview}>
              <kbd>Esc</kbd> Overview
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
