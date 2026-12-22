import React from 'react'

// The landscape and postmark use the same ink and accent colors as the letter.
function Landscape() {
  return (
    <svg className="contact-landscape" viewBox="0 0 360 232" fill="none">
      <defs>
        <linearGradient id="post-sky" x2="0" y2="1">
          <stop stopColor="var(--sky)" />
          <stop offset=".62" stopColor="var(--sunset)" />
        </linearGradient>
        <linearGradient id="post-hills" x2="0" y2="1">
          <stop stopColor="var(--hills)" />
          <stop offset="1" stopColor="var(--forest)" />
        </linearGradient>
        <path id="post-palm" d="M-5 96Q-10 31 0 0Q-4 41 4 96ZM0 0Q-24-23-53-4L-32-6l-5 5Q-14-7 0 0Q-39-6-38 34L-29 19l1 5Q-20 10 0 0Q-19 8-9 35L-6 20l3 4Q-4 11 0 0Q22 6 32 27L30 17l9 8Q32-3 0 0Q17-14 53-7L41-15l5-1Q14-26 0 0Q12-24 30-32Q-2-33 0 0Q-4-28-31-27Q-8-13 0 0Z" />
        <g id="post-coach">
          <rect width="38" height="14" rx="2" fill="var(--forest)" />
          <path d="M3 4h5v5H3zm9 0h5v5h-5zm9 0h5v5h-5zm9 0h5v5h-5z" fill="var(--light)" />
          <path d="M1 12h36" stroke="var(--sunset)" strokeWidth="1.4" />
        </g>
      </defs>
      <rect width="360" height="232" fill="url(#post-sky)" />
      <circle cx="223" cy="81" r="61" fill="var(--light)" opacity=".14" />
      <circle cx="223" cy="81" r="50" fill="var(--light)" opacity=".18" />
      <circle cx="223" cy="81" r="39" fill="var(--light)" />
      <g fill="var(--light)">
        <path opacity=".66" d="M11 48h44q17-13 32 0h10q15-20 38 0h32q-62 7-156 0ZM238 69q15-1 20-5 15-8 26 2 15-2 22 2l40 1Z" />
        <path d="m299 17 2 7 7 2-7 2-2 7-2-7-7-2 7-2ZM138 15l1 5 5 1-5 1-1 5-1-5-5-1 5-1Z" />
        <circle cx="271" cy="32" r="1.8" /><circle cx="77" cy="24" r="2" /><circle cx="317" cy="46" r="1.5" />
      </g>
      <g stroke="var(--forest)" strokeWidth="2.5" strokeLinecap="round">
        <path d="M143 61q6-2 10 4 2-9 12-10m-54-22q6 0 8 5 2-6 8-7m35 4q4 0 7 4 2-5 6-6" />
      </g>
      <path fill="var(--ridge)" d="M0 91 30 70l28 13 31-26 13 3 16 21 15 2 15 14 19-5 21 10 13-12 24 7 42-23 11 2 37-23 45 33v146H0Z" />
      <path fill="var(--hills)" opacity=".72" d="m0 129 56-45 26 10 24-7 53 20 63 6 44-25 18 2 76-37v179H0Z" />
      <path fill="url(#post-hills)" d="M0 69q32 5 76 36 60 8 105 42 62-19 104-45 35-19 75-21v151H0Z" />
      <path fill="var(--forest)" d="M40 144q101-43 291-25v85h-9v-55c0-31-28-32-28-1v55h-8v-55c0-30-33-31-33-1v56h-10v-54c0-31-40-32-40 0v54h-11v-52c0-32-46-30-46 3v53h-12v-47c0-33-54-29-54 5v47H40Z" />
      <path d="M41 145q101-43 290-25" stroke="var(--forest)" strokeWidth="7" />
      <path d="M41 146q101-43 290-25" stroke="var(--sunset)" strokeWidth="2.5" />
      <use href="#post-coach" transform="translate(129 108) rotate(-6)" />
      <use href="#post-coach" transform="translate(168 104) rotate(-3)" />
      <use href="#post-coach" transform="translate(207 102)" />
      <path fill="var(--forest)" d="M246 116v-14h17v5h12v-6h6v7l6 8Z" />
      <path fill="var(--light)" d="M249 105h9v5h-9z" />
      <path fill="var(--light)" opacity=".72" d="M279 99q-12-1-17-7t-26-4q-8-9-26-5-9-10-40-5 36-12 53-2 16-4 26 6 19 0 23 9Z" />
      <g fill="var(--forest)">
        <use href="#post-palm" transform="translate(44 81) rotate(-12) scale(1.35)" />
        <use href="#post-palm" transform="translate(87 114) rotate(10) scale(.8)" />
        <use href="#post-palm" transform="translate(324 101) rotate(15) scale(1.06)" />
        <use href="#post-palm" transform="translate(304 134) rotate(-9) scale(.62)" />
        <path d="M0 133q23-5 41 17 17-4 29 11 19-3 40 13 40-7 78 11 51-11 68-24 10-12 25-11 20-12 35-9l44-21v112H0Z" />
      </g>
      <text x="180" y="216" textAnchor="middle" fill="#fff8e9" fontFamily="Bebas Neue, sans-serif" fontSize="34" letterSpacing="5">SRI LANKA</text>
    </svg>
  )
}

export default function Postage() {
  return (
    <div className="contact-postage" aria-hidden="true">
      <div className="contact-stamp"><Landscape /></div>
      <svg className="contact-postmark" viewBox="0 0 255 168" fill="none" stroke="currentColor" strokeWidth="3">
        <defs>
          <path id="post-top" d="M30 84a54 54 0 0 1 108 0" />
          <path id="post-bottom" d="M16 84a68 68 0 0 0 136 0" />
          <path id="post-wave" d="M159 0c32 20 58-19 95 2" />
        </defs>
        <circle cx="84" cy="84" r="78" />
        <circle cx="84" cy="84" r="46" strokeWidth="2" />
        <g fill="currentColor" stroke="none">
          <text textAnchor="middle"><textPath href="#post-top" startOffset="50%">THISARA</textPath></text>
          <text textAnchor="middle"><textPath href="#post-bottom" startOffset="50%">DENUWAN</textPath></text>
          <circle cx="22" cy="84" r="4" /><circle cx="146" cy="84" r="4" />
          <path transform="translate(51 62) scale(1.1)" d="M6 1h31l-4 9H22L10 39H0L12 10H2zM40 1h3c13 0 20 10 14 23-4 10-14 15-24 15H15l10-25h10l-6 16h6c6 0 10-4 13-10 2-5-1-10-7-10h-5z" />
        </g>
        <use href="#post-wave" y="58" />
        <use href="#post-wave" y="75" />
        <use href="#post-wave" y="92" />
        <use href="#post-wave" y="109" />
      </svg>
    </div>
  )
}
