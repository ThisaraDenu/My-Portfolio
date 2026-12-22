import React, { useEffect, useState } from 'react'
import Postage from './Postage'

const sriLankaTime = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Colombo', hour: 'numeric', minute: '2-digit',
})

function LocalTime() {
  const [time, setTime] = useState(() => sriLankaTime.format())
  useEffect(() => {
    const timer = setInterval(() => setTime(sriLankaTime.format()), 10000)
    return () => clearInterval(timer)
  }, [])
  return <span className="contact-time">{time}</span>
}

function CopyEmail({ email }) {
  const [feedback, setFeedback] = useState('')
  useEffect(() => {
    if (!feedback) return
    const timeout = setTimeout(() => setFeedback(''), 2500)
    return () => clearTimeout(timeout)
  }, [feedback])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setFeedback('Copied!')
    } catch {
      setFeedback('Select the address to copy it')
    }
  }

  return (
    <span className="contact-copy">
      <button type="button" onClick={copy} aria-label="Copy email address" title="Copy email address">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="8" y="8" width="13" height="13" rx="2.5" />
          <path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1" />
        </svg>
      </button>
      <span role="status">{feedback}</span>
    </span>
  )
}

export default function ContactDetails({ email }) {
  return (
    <address className="contact-details" aria-label="Contact information">
      <Postage />
      <div className="contact-row">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2" y="4.5" width="20" height="15" rx="3" />
          <path d="m3 6 9 7 9-7" />
        </svg>
        <a href={`mailto:${email}`}>{email}</a>
        <CopyEmail email={email} />
      </div>
      <div className="contact-row">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 3h4l2 5-2.5 2.5a15 15 0 0 0 6 6L16 14l5 2v4c0 1-1 1.5-2 1.5C10 21.5 2.5 14 2.5 5 2.5 4 3 3 4 3Z" />
        </svg>
        <a href="tel:+94719532183">+94 71 953 2183</a>
      </div>
      <div className="contact-row">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20 10c0 5.5-8 12-8 12s-8-6.5-8-12a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
        Sri Lanka <LocalTime />
      </div>
    </address>
  )
}
