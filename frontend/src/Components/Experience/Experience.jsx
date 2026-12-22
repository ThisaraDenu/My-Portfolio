import React, { useRef } from 'react'
import { useInView } from 'framer-motion'
import ModeSwitch from '../ModeSwitch'
import classicPortrait from '../../assets/thisara-classic.png'
import neonPortrait from '../../assets/thisara-neon.png'
import './Experience.css'

const branches = [
  {
    id: 'experience',
    role: 'Freelance Web Developer',
    organization: 'Self-Employed',
    period: '2023 – Present',
    description: 'I build custom websites for clients, focusing on responsive layouts, fast load times and modern frontend frameworks.',
    future: 'Future projects',
  },
  {
    id: 'education',
    role: 'Software Engineering Undergraduate',
    organization: 'SLIIT',
    period: '2023 – Present',
    description: 'At the Sri Lanka Institute of Information Technology, I apply computer science fundamentals to software projects.',
    future: 'Future roles',
  },
]

function BranchIcon({ education }) {
  return (
    <span className="tree-icon" aria-hidden="true">
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
        {education ? (
          <>
            <path fill="var(--highlight)" d="M11 23v11q13 10 26 0V23" />
            <path fill="var(--node)" d="M2 19 24 8l22 11-22 11Z" />
            <path d="m24 19 17 5v9m-2 4 2-4 2 4" />
          </>
        ) : (
          <>
            <path d="M17 15v-4q0-3 3-3h8q3 0 3 3v4" />
            <rect x="5" y="15" width="38" height="25" rx="4" fill="var(--highlight)" />
            <path fill="var(--node)" d="M5 24v-5q0-4 4-4h30q4 0 4 4v5q-19 9-38 0Z" />
            <rect x="21" y="25" width="6" height="7" rx="1" fill="var(--paper)" />
          </>
        )}
      </svg>
    </span>
  )
}

function FutureBranch({ education, label }) {
  return (
    <div className="tree-future">
      <span className="tree-icon" aria-hidden="true">
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          {education ? (
            <>
              <path fill="var(--highlight)" d="M17 20 9 21l-6 9 12-1m13 2-1 8-9 6 1-12" />
              <path fill="var(--node)" d="M12 26C20 10 31 4 44 4c0 13-6 24-22 32Z" />
              <circle cx="31" cy="17" r="4.5" fill="var(--paper)" />
              <path stroke="var(--node)" d="m11 34-6 6m10-3-5 6" />
            </>
          ) : (
            <>
              <rect x="4" y="7" width="40" height="34" rx="5" fill="var(--node)" />
              <path d="M4 17h40M10 12h1m5 0h1m1 12-6 5 6 5m12-10 6 5-6 5m-4-12-4 14" />
            </>
          )}
        </svg>
      </span>
      {label}
    </div>
  )
}

// Each half starts at the portrait and ends at the midpoint of its column.
function TreeBranch({ side }) {
  return (
    <g className={`tree-${side}`} transform={side === 'left' ? 'scale(-1 1)' : undefined}>
      <g fill="none" stroke="currentColor" strokeLinecap="round">
        <path className="tree-bough" pathLength="1" strokeWidth="4"
          d="M0 212C62 212 92 148 179 148S300 206 300 264" />
        <path className="tree-offshoot" strokeWidth="2.6" strokeDasharray="5 7"
          d="M299 239C322 180 376 204 437 193S510 202 510 231" />
        <g className="tree-sprigs" strokeWidth="2.4">
          <path d="M119 159C197 134 198 64 284 62M191 110Q212 85 210 53M217 85Q234 74 260 84" />
          <path d="M299 239C292 177 350 127 418 138M341 153Q362 151 377 166M355 146Q371 142 379 117" />
          <path d="M238 161Q272 177 273 129M140 153Q171 147 192 170" />
        </g>
      </g>
      <g className="tree-foliage">
        <use href="#tree-leaf" transform="translate(270 63) rotate(-12) scale(1.25)" />
        <use href="#tree-leaf" transform="translate(254 83) rotate(34) scale(.8)" />
        <use href="#tree-leaf" transform="translate(210 61) rotate(-89) scale(.82)" />
        <use href="#tree-leaf" transform="translate(185 116) rotate(-114) scale(.71)" />
        <use href="#tree-leaf" transform="translate(411 137) rotate(14) scale(1.1)" />
        <use href="#tree-leaf" transform="translate(376 124) rotate(-40) scale(.85)" />
        <use href="#tree-leaf" transform="translate(373 162) rotate(49) scale(.9)" />
        <use href="#tree-leaf" transform="translate(306 196) rotate(-85) scale(.62)" />
        <use href="#tree-leaf" transform="translate(273 137) rotate(-37) scale(.64)" />
        <use href="#tree-leaf" transform="translate(187 165) rotate(44) scale(.69)" />
        <use href="#tree-star" transform="translate(133 66) scale(.9)" />
        <use href="#tree-star" transform="translate(457 79)" />
        <use href="#tree-star" transform="translate(226 221) scale(.62)" />
        <circle cx="332" cy="96" r="3.5" />
        <circle cx="163" cy="193" r="3" />
        <circle cx="433" cy="179" r="3" />
      </g>
    </g>
  )
}

function TreeCrown({ isNeon }) {
  return (
    <div className="tree-crown">
      <svg className="tree-branches" viewBox="-600 0 1200 264" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <g id="tree-leaf">
            <path d="M0 0C5-20 24-25 49-21 39-2 23 10 0 0Z" />
            <path d="M0 0Q14-10 37-16 17-12 0 0Z" fill="var(--paper)" />
          </g>
          <path id="tree-star" d="M0-13Q1-1 11 0 1 1 0 13-1 1-11 0-1-1 0-13Z" />
          <g id="tree-twig">
            <path d="M0 0Q57 3 86-63M57-23Q87-37 112-29" fill="none" stroke="currentColor" strokeWidth="3" />
            <use href="#tree-leaf" transform="translate(83 -58) rotate(-26)" />
            <use href="#tree-leaf" transform="translate(102 -31) rotate(32) scale(.85)" fill="var(--highlight)" />
            <use href="#tree-leaf" transform="translate(45 -13) rotate(-78) scale(.8)" />
            <use href="#tree-star" transform="translate(44 -94)" />
            <circle cx="115" cy="0" r="4" />
          </g>
        </defs>
        <g className="tree-spread">
          <path d="M0 135V212" stroke="var(--accent)" strokeWidth="4" />
          <TreeBranch side="left" />
          <TreeBranch side="right" />
          <circle cy="212" r="7" fill="var(--paper)" stroke="var(--accent)" strokeWidth="3.5" />
        </g>
        <g className="tree-sapling">
          <use className="tree-left" href="#tree-twig" transform="translate(-108 173) scale(-2.75 1.6)" />
          <use className="tree-right" href="#tree-twig" transform="translate(108 173) scale(2.75 1.6)" />
        </g>
      </svg>
      <div className="tree-portrait">
        <img src={isNeon ? neonPortrait : classicPortrait} width="1122" height="1402" alt="Thisara" loading="lazy" />
      </div>
    </div>
  )
}

export default function Experience({ isNeon, onModeChange }) {
  const tree = useRef(null)
  const visible = useInView(tree, { once: true, amount: 0.15 })

  return (
    <section id="experience" className={`portfolio-experience${isNeon ? ' is-neon' : ''}`} aria-labelledby="experience-title">
      <div className="experience-layout">
        <header className="experience-heading">
          <h2 id="experience-title">Experience <span>&amp;</span> Education</h2>
          <ModeSwitch isNeon={isNeon} onModeChange={onModeChange} />
        </header>

        <div className={`experience-tree${visible ? ' in-view' : ''}`} ref={tree}>
          <TreeCrown isNeon={isNeon} />
          {branches.map(({ id, role, organization, period, description, future }) => (
            <article key={id} className={`tree-entry tree-${id}`} aria-labelledby={`role-${id}`}>
              <BranchIcon education={id === 'education'} />
              <h3 id={`role-${id}`}>{role}</h3>
              <div className="tree-meta">
                <strong>{organization}</strong>
                <span>{period}</span>
              </div>
              <p>{description}</p>
              <FutureBranch education={id === 'education'} label={future} />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
