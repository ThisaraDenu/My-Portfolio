import React from 'react'

export default function BrandLink({ className }) {
  return (
    <a href="#Home" className={className} aria-label="Thisara Denuwan home">
      <svg viewBox="0 0 60 40" fill="currentColor" aria-hidden="true">
        <path d="M6 1h31l-4 9H22L10 39H0L12 10H2z" />
        <path d="M40 1h3c13 0 20 10 14 23-4 10-12 15-24 15H15l10-25h10l-6 16h6c6 0 11-4 13-10 2-5-1-10-7-10h-5z" />
      </svg>
      Thisara Denuwan
    </a>
  )
}
