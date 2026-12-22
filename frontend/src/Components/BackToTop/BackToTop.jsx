import React, { useEffect, useState } from 'react'

function BackToTop() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const about = document.getElementById('about')
    const services = document.querySelector('#services .services-stage')
    const toggleVisibility = () => {
      // Keep the fixed button out of the way of the bio and service details.
      const readingBio = window.innerWidth < 768 && about?.getBoundingClientRect().bottom > window.innerHeight + 1
      const stage = window.innerWidth < 960 && services?.getBoundingClientRect()
      const readingService = stage && stage.top < window.innerHeight - 72 && stage.bottom > window.innerHeight + 1
      setIsVisible(window.scrollY > 400 && !readingBio && !readingService)
    }
    toggleVisibility()
    window.addEventListener('scroll', toggleVisibility, { passive: true })
    window.addEventListener('resize', toggleVisibility)
    return () => {
      window.removeEventListener('scroll', toggleVisibility)
      window.removeEventListener('resize', toggleVisibility)
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <button
      type="button"
      tabIndex={isVisible ? 0 : -1}
      onClick={scrollToTop}
      className={`portfolio-back-to-top fixed bottom-6 right-6 sm:bottom-10 sm:right-10 w-12 h-12 sm:w-14 sm:h-14 bg-black text-white rounded-full flex items-center justify-center shadow-lg shadow-black/20 z-50 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl focus:outline-none ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
      aria-label="Back to top"
    >
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
      </svg>
    </button>
  )
}

export default BackToTop
