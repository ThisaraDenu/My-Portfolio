import React from 'react'
import './ModeSwitch.css'

export default function ModeSwitch({ isNeon, onModeChange }) {
  return (
    <button type="button" className="portfolio-mode" onClick={() => onModeChange(!isNeon)}
      aria-label={`Switch to ${isNeon ? 'Classic' : 'Neon'} mode`}>
      <i /> {isNeon ? 'Neon' : 'Classic'} mode
      <svg viewBox="0 0 18 14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M1 4h15l-3-3M17 10H2l3 3" />
      </svg>
    </button>
  )
}
