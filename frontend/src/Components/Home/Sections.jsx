import React, { useLayoutEffect } from 'react'
import Services from '../Services/Services'
import Works from '../Works/Works'
import Experience from '../Experience/Experience'
import Contact from '../Contact/Contact'
import Footer from '../Footer/Footer'

export default function Sections({ isNeon, onModeChange }) {
  // Honor navigation clicks made after the hero appeared while this chunk loaded.
  useLayoutEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <Services isNeon={isNeon} onModeChange={onModeChange} />
      <Works isNeon={isNeon} onModeChange={onModeChange} />
      <Experience isNeon={isNeon} onModeChange={onModeChange} />
      <Contact isNeon={isNeon} onModeChange={onModeChange} />
      <Footer isNeon={isNeon} onModeChange={onModeChange} />
    </>
  )
}
