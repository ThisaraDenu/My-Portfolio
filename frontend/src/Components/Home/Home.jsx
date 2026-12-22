import React, { useLayoutEffect, useState } from 'react'
import Nav from '../Nav/Nav'
import Hero from './Hero'
import Footer from '../Footer/Footer'
import AboutMe from '../AboutMe/AboutMe'
import Works from '../Works/Works'
import Experience from '../Experience/Experience'
import Contact from '../Contact/Contact'
import Services from '../Services/Services'

function Home() {
  const [isNeon, setIsNeon] = useState(false)

  // A direct link can arrive before React has mounted the section anchors.
  useLayoutEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#f2f2f2]">
      <Nav isNeon={isNeon} />
      <Hero isNeon={isNeon} onModeChange={setIsNeon} />

      <AboutMe isNeon={isNeon} />

      <Services isNeon={isNeon} onModeChange={setIsNeon} />

      <Works isNeon={isNeon} onModeChange={setIsNeon} />

      <Experience isNeon={isNeon} onModeChange={setIsNeon} />

      <Contact isNeon={isNeon} onModeChange={setIsNeon} />

      <Footer isNeon={isNeon} onModeChange={setIsNeon} />
    </div>
  )
}

export default Home
