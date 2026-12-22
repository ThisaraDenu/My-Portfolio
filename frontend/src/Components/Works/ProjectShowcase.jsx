import React, { useRef } from 'react'

const marks = {
  React: (
    <g fill="none" stroke="currentColor" strokeWidth="1.35">
      {[0, 60, 120].map(angle => (
        <ellipse key={angle} cx="12" cy="12" rx="11.2" ry="4.25" transform={`rotate(${angle} 12 12)`} />
      ))}
      <circle cx="12" cy="12" r="2.1" stroke="none" fill="currentColor" />
    </g>
  ),
  'Tailwind CSS': <path d="M6 9q1.2-4.8 6-4.8c4.8 0 5.4 3.6 7.8 4.2q2.4.6 4.2-1.8-1.2 4.8-6 4.8c-4.8 0-5.4-3.6-7.8-4.2Q7.8 6.6 6 9zM0 16.2q1.2-4.8 6-4.8c4.8 0 5.4 3.6 7.8 4.2q2.4.6 4.2-1.8-1.2 4.8-6 4.8c-4.8 0-5.4-3.6-7.8-4.2Q1.8 13.8 0 16.2z" />,
  Vercel: <path d="M12 2 24 22H0z" />,
  'Spring Boot': (
    <g>
      <path d="M1 12 6.5 2.4h11L23 12l-5.5 9.6h-11z" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M9.4 7.7a5.1 5.1 0 1 0 5.2 0M12 6v5" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
    </g>
  ),
  MongoDB: <path d="M12 0c.7 3 6.3 6.2 6.3 12.4 0 5-2.6 8-5.3 9.6l-.4 2h-1.1l-.4-2C8 20.2 5.9 16.4 5.9 12.5 5.9 6.9 11 3.5 12 0Zm0 5-.7 12 .7 4.6.7-4.6Z" fillRule="evenodd" />,
  'Node.js': <path fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" d="M12 1 22 6.5v11L12 23 2 17.5v-11zM8 16V8l8 8V8" />,
}

export function Technology({ name }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" data-tech={name} fill="currentColor">
      {marks[name]}
    </svg>
  )
}

// The same paths form the folded ribbons in both palettes.
function Ribbons() {
  return (
    <svg className="works-ribbons" viewBox="0 0 800 500" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="work-fold" x1="0" y1="0" x2=".72" y2="1">
          <stop stopColor="var(--rim)" />
          <stop offset=".35" stopColor="var(--glint)" />
          <stop offset=".64" stopColor="var(--edge)" />
          <stop offset="1" stopColor="var(--shade)" />
        </linearGradient>
        <linearGradient id="work-thread" x1="0" y1=".3" x2="1" y2=".7">
          <stop stopColor="white" stopOpacity=".7" />
          <stop offset=".45" stopColor="white" stopOpacity="0" />
          <stop offset="1" stopColor="white" stopOpacity=".8" />
        </linearGradient>
      </defs>
      <path fill="url(#work-fold)" d="M0 0H475C136 30 215 258 0 362Z" />
      <path fill="url(#work-fold)" d="M800 62C695 452 335 362 222 500H800Z" />
      <g stroke="url(#work-thread)" strokeWidth=".7" fill="none">
        {Array.from({ length: 42 }, (_, i) => (
          <path key={i} d={`M-5 ${362-i*7}C${215-i*3} ${258-i*7} ${136-i*3} ${30+i*2} ${475-i*6} -2M805 ${62+i*8}C${695+i*3} ${452-i} ${335+i*6} ${362+i} ${222+i*10} 505`} />
        ))}
      </g>
    </svg>
  )
}

export default function ProjectShowcase({ projects, index, onStep, onDetails }) {
  const start = useRef(null)
  const project = projects[index]

  function finishGesture(event) {
    const down = start.current
    if (!down) return
    const dx = event.clientX - down.x
    const dy = event.clientY - down.y
    const distance = Math.abs(dy) > Math.abs(dx) ? dy : dx
    if (Math.abs(distance) > 35) {
      down.handled = true
      onStep(distance < 0 ? 1 : -1)
    } else if (event.pointerType === 'touch' && Math.abs(distance) < 10) {
      // A quick tap after a swipe can arrive without a synthetic click.
      down.handled = true
      onDetails()
    }
  }

  return (
    <button type="button" className="works-art" data-project={index} aria-label={`View ${project.title} details`}
      aria-haspopup="dialog" onClick={event => { if (!event.detail || !start.current?.handled) onDetails() }}
      onPointerDown={event => {
        start.current = { x: event.clientX, y: event.clientY }
        event.currentTarget.setPointerCapture(event.pointerId)
      }}
      onPointerUp={finishGesture} onPointerCancel={() => { start.current = null }}>
      <Ribbons />
      <span className="works-expand" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M10 4H4v6m10 10h6v-6M4 4l6.5 6.5m3 3L20 20" />
        </svg>
      </span>
      <span className="works-laptop" aria-hidden="true">
        <span className="works-lid">
          <span className="works-browser">
            <span className="works-toolbar"><i />{new URL(project.link).hostname}</span>
            <span className="works-display">
              {projects.map((item, i) => (
                <img key={item.title} className={i === index ? 'is-current' : ''}
                  src={item.image} alt="" fetchPriority="low" draggable="false" />
              ))}
            </span>
          </span>
        </span>
        <span className="works-base" />
      </span>
    </button>
  )
}
