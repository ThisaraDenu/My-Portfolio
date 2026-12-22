import React, { lazy, Suspense, useEffect, useState } from 'react'
import Nav from '../Nav/Nav'
import Hero from './Hero'
import AboutMe from '../AboutMe/AboutMe'

// A dropped connection during the second download should leave the hero usable.
const Sections = lazy(() => import('./Sections').catch(() => ({
  default: () => (
    <p className="p-8 text-center" role="alert">
      The remaining sections couldn't load.{' '}
      <button className="underline" onClick={() => window.location.reload()}>Reload portfolio</button>
    </p>
  ),
})))

function Home({ videos }) {
  const [isNeon, setIsNeon] = useState(false)
  const [revealed, setRevealed] = useState(() => !document.getElementById('intro'))

  useEffect(() => {
    const intro = document.getElementById('intro')
    if (!intro) return

    // Reveal the mounted hero before requesting the lower sections.
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const exit = !reduced && intro.animate?.(
      [{ transform: 'translateY(0)' }, { transform: 'translateY(-100%)' }],
      { delay: 150, duration: 420, easing: 'cubic-bezier(.75,0,.2,1)', fill: 'forwards' }
    )
    let frame
    function reveal() {
      intro.remove()
      frame = requestAnimationFrame(() => setRevealed(true))
    }
    if (exit) exit.onfinish = reveal
    else frame = requestAnimationFrame(reveal)
    return () => {
      if (exit) exit.cancel()
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div inert={!revealed} className="min-h-screen w-full overflow-x-clip bg-[#f2f2f2]">
      <Nav isNeon={isNeon} />
      {/* Keep the poster visible until visitors can see the first video frame. */}
      <Hero isNeon={isNeon} onModeChange={setIsNeon} videos={revealed ? videos : {}} />
      <AboutMe isNeon={isNeon} />
      {revealed && (
        <Suspense fallback={null}>
          <Sections isNeon={isNeon} onModeChange={setIsNeon} />
        </Suspense>
      )}
    </div>
  )
}

export default Home
