import React from 'react'
import { motion } from 'framer-motion'
import Nav from '../Nav/Nav'
import Hero from './Hero'
import Footer from '../Footer/Footer'
import AboutMe from '../AboutMe/AboutMe'
import Skills from '../Skills/Skills'
import Works from '../Works/Works'
import Experience from '../Experience/Experience'
import Contact from '../Contact/Contact'
import BackToTop from '../BackToTop/BackToTop'
import GitHubProjects from '../GitHubProjects/GitHubProjects'
import Services from '../Services/Services'

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
}

function Home() {
  const scrollToContact = (e) => {
    e.preventDefault()
    const el = document.getElementById('contact')
    if (el) {
      const offset = el.getBoundingClientRect().top + window.pageYOffset - 80
      window.scrollTo({ top: offset, behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#f2f2f2]">
      <Nav />
      <Hero />

      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={sectionVariants}>
        <AboutMe />
      </motion.div>

      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={sectionVariants}>
        <Services />
      </motion.div>

      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={sectionVariants}>
        <Skills />
      </motion.div>

      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={sectionVariants}>
        <Works />
      </motion.div>

      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={sectionVariants}>
        <GitHubProjects />
      </motion.div>

      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={sectionVariants}>
        <Experience />
      </motion.div>

      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={sectionVariants}>
        <Contact />
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        variants={sectionVariants}
        className="mt-16 md:mt-24 lg:mt-32 py-10 md:py-14 px-4 sm:px-6 md:px-8"
        style={{ backgroundColor: '#FFFFFF' }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-6 transition-all duration-700 ease-out">
            Got a Vision? Let's Bring It to Life!
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-6 md:mb-8 leading-relaxed max-w-2xl mx-auto">
            I'm always excited to collaborate on new and innovative projects. Whether you're starting from scratch or refining an existing idea.
          </p>
          <div className="flex justify-center">
            <a
              href="#contact"
              onClick={scrollToContact}
              className="text-gray-900 hover:text-gray-700 underline decoration-1 underline-offset-4 flex items-center gap-2 transition-all duration-300 ease-in-out group text-base sm:text-lg font-medium cursor-pointer"
            >
              Book A Call
              <span className="inline-block transition-transform duration-300 ease-in-out group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
            </a>
          </div>
        </div>
      </motion.div>

      <Footer />
      <BackToTop />
    </div>
  )
}

export default Home
