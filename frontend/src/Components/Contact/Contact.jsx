import React, { useState } from 'react'
import emailjs from '@emailjs/browser'
import ModeSwitch from '../ModeSwitch'
import ContactDetails from './ContactDetails'
import './Contact.css'

const EMAILJS_SERVICE_ID = process.env.REACT_APP_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY = process.env.REACT_APP_EMAILJS_PUBLIC_KEY
const email = 'Thissadenugoon@gmail.com'

function FlightPath() {
  return (
    <svg className="contact-flight" viewBox="0 0 440 115" fill="none" aria-hidden="true">
      <path className="contact-trail" d="M6 59C68 105 193 104 198 49C203-4 111 30 157 75C194 111 273 95 340 56"
        stroke="currentColor" strokeWidth="2.6" strokeDasharray="6 10" strokeLinecap="round" />
      <g className="contact-plane">
        <path fill="var(--wing)" d="M332 40 433 6l-73 52Z" />
        <path fill="var(--fold)" d="m360 58 5 29 68-81Z" />
        <path fill="var(--tip)" d="m365 87 20-18-11-8Z" />
        <path fill="var(--accent)" d="M372 62 433 6l-25 85Z" />
      </g>
    </svg>
  )
}

function ContactForm() {
  const [status, setStatus] = useState('idle')
  const sending = status === 'sending'

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (sending) return
    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      setStatus('unavailable')
      return
    }

    const form = event.currentTarget
    const data = new FormData(form)
    const message = data.get('message')
    setStatus('sending')

    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        from_name: data.get('name'),
        from_email: data.get('email'),
        reply_to: data.get('email'),
        subject: data.get('subject'),
        message,
        message_html: message.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '<br/>'),
        time: new Date().toLocaleString(),
      }, { publicKey: EMAILJS_PUBLIC_KEY })
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form className="contact-form" aria-label="Send a message" aria-busy={sending}
      onSubmit={handleSubmit} onInput={() => setStatus('idle')}>
      <label>
        Your name
        <input type="text" name="name" id="name" autoComplete="name" placeholder="Alex Morgan" required readOnly={sending} />
      </label>
      <label>
        Your email
        <input type="email" name="email" id="email" autoComplete="email" placeholder="alex@example.com" required readOnly={sending} />
      </label>
      <label className="contact-wide">
        Subject
        <input type="text" name="subject" id="subject" placeholder="Project inquiry" required readOnly={sending} />
      </label>
      <label className="contact-wide">
        Message
        <textarea name="message" id="message" placeholder="Tell me about your project or just say hello…" required readOnly={sending} rows="3" />
      </label>

      <div className="contact-wide contact-actions">
        <button type="submit" disabled={sending} className="contact-send">
          {sending ? 'Sending…' : 'Send message'}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
            <path d="m2 10 20-8-8 20-3-9-9-3Zm9 3L22 2" />
          </svg>
        </button>
        <span role="status">{status === 'sent' && 'Message sent. Thank you!'}</span>
        {(status === 'error' || status === 'unavailable') && (
          <span role="alert">
            {status === 'error' ? 'Couldn’t send your message. Try again or ' : 'The form is unavailable. Please '}
            <a href={`mailto:${email}`}>email me directly</a>.
          </span>
        )}
      </div>
    </form>
  )
}

export default function Contact({ isNeon, onModeChange }) {
  return (
    <section id="contact" aria-labelledby="contact-title" className={`portfolio-contact${isNeon ? ' is-neon' : ''}`}>
      <div className="contact-layout">
        <header className="contact-heading">
          <h2 id="contact-title">Get In <span>Touch</span></h2>
          <FlightPath />
          <ModeSwitch isNeon={isNeon} onModeChange={onModeChange} />
        </header>
        <div className="contact-postcard">
          <ContactDetails email={email} />
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
