import React from 'react'
import SocialLinks from '../SocialLinks'
import classicPortrait from '../../assets/thisara-classic.png'
import neonPortrait from '../../assets/thisara-neon.png'
import './AboutMe.css'

export default function AboutMe({ isNeon }) {
  return (
    <section id="about" aria-label="About me" className={`portfolio-about${isNeon ? ' is-neon' : ''}`}>
      <svg className="about-corner-start" viewBox="0 0 240 107" aria-hidden="true">
        <path d="M0 0H240C240 48 201 74 139 74C75 74 43 62 0 107Z" />
      </svg>
      <svg className="about-corner-end" viewBox="0 0 270 190" aria-hidden="true">
        <path d="M270 0C231 95 172 52 81 73C20 87 -14 139 18 190H270Z" />
      </svg>

      <div className="about-layout">
        <div className="about-portrait">
          <img
            src={isNeon ? neonPortrait : classicPortrait}
            alt="Thisara Goonetilleke"
            width="1122"
            height="1402"
            loading="lazy"
          />
        </div>

        <div className="about-intro">
          <h2>Hello, I’m <span>Thisara Goonetilleke</span></h2>
          <p className="about-role">Full-stack Developer</p>
          <p className="about-bio">
            I am a results-driven Software Engineering undergraduate with a deep-seated passion
            for building high-impact solutions that streamline organizational workflows.
            I pride myself on being a self-motivated developer who thrives on solving complex
            problems with efficiency and precision. Beyond coding, I am a flexible and
            enthusiastic team player with the interpersonal skills necessary to bridge the gap
            between technical requirements and collaborative success. I am eager to apply my
            technical curiosity and friendly, proactive attitude to a fast-paced development team.
          </p>

          <a className="about-email" href="mailto:Thissadenugoon@gmail.com">
            Thissadenugoon@gmail.com
          </a>
          <div className="about-socials">
            <a href="https://www.facebook.com/thisara.denuwan.374" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M14 22v-9h3l.5-3.5H14V7.3C14 6.2 14.3 5.5 15.9 5.5H18V2.3a22 22 0 0 0-3-.3c-3.1 0-5.2 1.9-5.2 5.3v2.2H6.5V13h3.3v9z" />
              </svg>
            </a>
            <SocialLinks />
          </div>
        </div>
      </div>
    </section>
  )
}
