import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import ModeSwitch from '../ModeSwitch'
import ProjectShowcase, { Technology } from './ProjectShowcase'
import './Works.css'
import './ProjectDetails.css'
import projects from './projects'

const number = value => String(value).padStart(2, '0')

function ExternalArrow() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M5 19 19 5M5 5h14v14" />
    </svg>
  )
}

const symbols = {
  group: 'M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2 M12 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0 M16 4a3.5 3.5 0 0 1 0 6.5 M17 14a5 5 0 0 1 5 5v2',
  bell: 'M5 11V9a7 7 0 0 1 14 0v2q0 4 2 6H3q2-2 2-6 M9.5 20a3 3 0 0 0 5 0',
  lock: 'M6 10h12q2 0 2 2v7q0 2-2 2H6q-2 0-2-2v-7q0-2 2-2 M7 10V7a5 5 0 0 1 10 0v3 M12 14v3',
  calendar: 'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2 M7 3v4m10-4v4 M3 10h18 M8.5 15.5l2.5 2.5 4.5-5',
  ticket: 'M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4z M15 5v2m0 4v2m0 4v2',
  chart: 'M3 3v18h18 M8 16v-5m5 5V5m5 11V8',
  files: 'M8 2h9l4 4v12H8z M16 2v5h5 M4 6v16h13 M11.5 11h6m-6 3h4',
  pin: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0 M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  close: 'M5 5l14 14M19 5 5 19',
  expand: 'M9 4H4v5M4 4l6 6m5 10h5v-5m0 5-6-6',
}

function DetailIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor"
      strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={symbols[name]} />
    </svg>
  )
}

function ProjectPreview({ project }) {
  const viewer = useRef(null)
  const label = `${project.title} preview`
  const domain = new URL(project.link).hostname

  return (
    <>
      <button type="button" className="project-window" aria-label={`Enlarge ${label}`}
        aria-haspopup="dialog" onClick={() => viewer.current.showModal()}>
        <span className="project-address">
          <i />{domain}<DetailIcon name="expand" />
        </span>
        <img src={project.image} alt={label} />
      </button>
      <dialog className="project-viewer" aria-label={label} ref={viewer}
        onClick={event => { if (event.target === viewer.current) viewer.current.close() }}>
        <header className="project-address">
          <i />{domain}
          <button type="button" aria-label="Close preview" onClick={() => viewer.current.close()}>
            <DetailIcon name="close" />
          </button>
        </header>
        <div><img src={project.image} alt={label} /></div>
      </dialog>
    </>
  )
}

function ProjectDetails({ project, index, onDismiss }) {
  const dialog = useRef(null)
  useLayoutEffect(() => {
    const node = dialog.current
    node.showModal()
    return () => node.close()
  }, [])

  return (
    <dialog ref={dialog} className="works-dialog" aria-labelledby="project-title"
      onCancel={event => { if (event.target === dialog.current) onDismiss() }}
      onClick={event => { if (event.target === dialog.current) onDismiss() }}>
      <button type="button" className="project-close" aria-label="Close details" onClick={onDismiss}>
        <DetailIcon name="close" />
      </button>
      <article>
        <header className="project-banner">
          <div className="project-intro">
            <p className="project-category"><span>{number(index + 1)}</span>{project.category}</p>
            <h3 id="project-title">{project.title}</h3>
            <p>{project.description}</p>
            <a href={project.link} target="_blank" rel="noopener noreferrer">View live site <ExternalArrow /></a>
          </div>
          <ProjectPreview project={project} />
        </header>
        <div className="project-facts">
          <div>
            <h4>Key highlights</h4>
            <ul>
              {project.highlights.map(([icon, title, text]) => (
                <li key={title}>
                  <span><DetailIcon name={icon} /></span>
                  <div><h5>{title}</h5><p>{text}</p></div>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Tech stack</h4>
            <dl>
              {project.stack.map(([name, tools]) => (
                <div key={name}><dt>{name}</dt><dd>{tools}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </article>
    </dialog>
  )
}

function ProjectControls({ playing, reduced, onStep, onPlay }) {
  return (
    <div className="works-controls" role="group" aria-label="Project controls">
      <button type="button" onClick={() => onStep(-1)} aria-label="Previous project">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12H3m8-8-8 8 8 8" /></svg>
      </button>
      {!reduced && (
        <button type="button" className="works-play" onClick={onPlay}
          aria-label={playing ? 'Pause slideshow' : 'Start slideshow'}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path fill="currentColor" stroke="none" d={playing ? 'M6 4h4v16H6zM14 4h4v16h-4z' : 'M6 3v18l15-9z'} />
          </svg>
        </button>
      )}
      <button type="button" onClick={() => onStep(1)} aria-label="Next project">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18m-8-8 8 8-8 8" /></svg>
      </button>
    </div>
  )
}

export default function Works({ isNeon, onModeChange }) {
  const preview = useRef(null)
  const visible = useInView(preview, { amount: .4 })
  const reduced = useReducedMotion()
  const [playing, setPlaying] = useState(false)
  const [details, setDetails] = useState(false)
  const [index, setIndex] = useState(0)
  const project = projects[index]
  const automatic = visible && playing && !reduced

  useEffect(() => {
    if (!automatic) return
    const timer = setTimeout(() => setIndex((index + 1) % projects.length), 8000)
    return () => clearTimeout(timer)
  }, [automatic, index])

  function step(delta) {
    setPlaying(false)
    setIndex((index + delta + projects.length) % projects.length)
  }

  function onKeyDown(event) {
    if (details || event.altKey || event.ctrlKey || event.metaKey) return
    const previous = event.key === 'ArrowLeft' || event.key === 'ArrowUp'
    if (previous || event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault()
      step(previous ? -1 : 1)
    }
  }

  function openDetails() {
    setPlaying(false)
    setDetails(true)
  }

  return (
    <section id="works" aria-labelledby="works-title" className={`portfolio-works${isNeon ? ' is-neon' : ''}`}
      onKeyDown={onKeyDown}>
      <div className="works-layout">
        <header className="works-heading">
          <h2 id="works-title">Featured <span>Works</span></h2>
          <ModeSwitch isNeon={isNeon} onModeChange={onModeChange} />
        </header>

        <div className="works-preview" ref={preview}>
          <ProjectShowcase projects={projects} index={index} onStep={step} onDetails={openDetails} />
        </div>

        <div className="works-summary" onFocus={() => setPlaying(false)}>
          <div aria-live={automatic ? 'off' : 'polite'} aria-atomic="true">
            <div key={project.title} className="works-story">
              <p className="works-category">{project.category}</p>
              <h3>{project.title}</h3>
              <p className="works-description">{project.description}</p>
              <ul aria-label="Technologies">
                {project.tags.map(tag => <li key={tag}><Technology name={tag} />{tag}</li>)}
              </ul>
            </div>
          </div>
          <div className="works-actions">
            <button type="button" onClick={openDetails} aria-haspopup="dialog">
              Project details
              <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <path d="M3 12h18m-8-8 8 8-8 8" />
              </svg>
            </button>
            <a href={project.link} target="_blank" rel="noopener noreferrer" aria-label={`View live ${project.title}`}>
              Live site <ExternalArrow />
            </a>
          </div>
        </div>

        <div className="works-footer">
          <div className="works-index" role="group" aria-label="Select a project">
            {projects.map((item, i) => (
              <button key={item.title} type="button" onClick={() => step(i - index)}
                aria-pressed={i === index} className={i === index && automatic ? 'is-playing' : ''}>
                <span aria-hidden="true">{number(i + 1)}</span>{item.title}
              </button>
            ))}
          </div>
          <ProjectControls playing={playing} reduced={reduced} onStep={step} onPlay={() => setPlaying(!playing)} />
        </div>
      </div>
      {details && <ProjectDetails project={project} index={index} onDismiss={() => setDetails(false)} />}
    </section>
  )
}
