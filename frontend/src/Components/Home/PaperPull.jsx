import React, { useLayoutEffect, useRef } from 'react'

const duration = 1050

export default function PaperPull({ sheetRef, setTurning }) {
  const curlRef = useRef(null)
  const paperRef = useRef(null)

  useLayoutEffect(() => {
    const sheet = sheetRef.current
    const { clientWidth: width, clientHeight: height } = sheet
    if (!width || !height) {
      setTurning(false)
      return
    }

    const radius = Math.min(width, height) * .135
    let start
    let frame

    function draw(now) {
      if (start === undefined) start = now
      const t = Math.min(1, (now - start) / duration)
      const progress = t * t * (3 - 2 * t)
      const distance = (width + height) * progress
      const edge = width + height - distance

      // The flat part of the outgoing page ends at x + y = edge.
      sheet.style.clipPath = `polygon(0 0, ${edge}px 0, 0 ${edge}px)`

      // Local x runs along the crease, local y points towards the upper left.
      // The corner opens into a roll, then flattens as it leaves the page.
      const depth = radius * Math.tanh(Math.min(distance, edge) / (2 * radius))
      const bend = Math.min(distance / 2, depth * 1.5)
      const bow = Math.min((distance / 2 - bend) * .4, depth * .28)
      curlRef.current.setAttribute('transform', `matrix(-1 1 -1 -1 ${width} ${height - distance})`)
      paperRef.current.setAttribute('d', `
        M 0 0 H ${distance}
        C ${distance - bend * .65} 0 ${distance - bend * .75} ${depth * .94} ${distance - bend} ${depth}
        Q ${distance / 2} ${depth + bow} ${bend} ${depth}
        C ${bend * .75} ${depth * .94} ${bend * .65} 0 0 0 Z
      `)

      if (t < 1) frame = requestAnimationFrame(draw)
      else setTurning(false)
    }

    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [sheetRef, setTurning])

  return (
    <svg className="paper-pull" aria-hidden="true">
      <defs>
        <linearGradient id="paper-back" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#938f91" />
          <stop offset=".08" stopColor="#d4d1d1" />
          <stop offset=".33" stopColor="#faf8f6" />
          <stop offset=".54" stopColor="#fff" />
          <stop offset=".83" stopColor="#e3e2e3" />
          <stop offset=".98" stopColor="#b9b7ba" />
          <stop offset="1" stopColor="#fafafa" />
        </linearGradient>
      </defs>
      <g ref={curlRef}>
        <path ref={paperRef} fill="url(#paper-back)" />
      </g>
    </svg>
  )
}
