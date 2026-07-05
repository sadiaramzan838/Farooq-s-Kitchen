import React, { useEffect, useState, useRef } from 'react'
import { AnimatePresence } from 'framer-motion'

import Loader from './components/Loader.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Features from './components/Features.jsx'
import Menu from './components/Menu.jsx'
import SpecialPizza from './components/SpecialPizza.jsx'
import WhyChooseUs from './components/WhyChooseUs.jsx'
import Testimonials from './components/Testimonials.jsx'
import Branches from './components/Branches.jsx'
import CTA from './components/CTA.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import FloatingButtons from './components/FloatingButtons.jsx'
import BackToTop from './components/BackToTop.jsx'

export default function App() {
  const [loading, setLoading] = useState(true)
  const glowRef = useRef(null)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2200)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    const handleMove = (e) => {
      if (glowRef.current) {
        glowRef.current.style.setProperty('--x', `${e.clientX}px`)
        glowRef.current.style.setProperty('--y', `${e.clientY}px`)
      }
    }
    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  return (
    <>
      <AnimatePresence>{loading && <Loader key="loader" />}</AnimatePresence>

      {!loading && (
        <div className="relative bg-dark-radial min-h-screen text-white overflow-hidden">
          <div ref={glowRef} className="mouse-glow hidden md:block" />
          <ScrollProgress />
          <Navbar />
          <main className="relative z-10">
            <Hero />
            <About />
            <Features />
            <Menu />
            <SpecialPizza />
            <WhyChooseUs />
            <Testimonials />
            <Branches />
            <CTA />
            <Contact />
          </main>
          <Footer />
          <FloatingButtons />
          <BackToTop />
        </div>
      )}
    </>
  )
}
