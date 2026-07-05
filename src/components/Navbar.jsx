import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-scroll'
import { HiMenu, HiX } from 'react-icons/hi'
import logo from '../assets/logo.png'
import { NAV_LINKS, WHATSAPP_LINK } from '../data/site.js'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass shadow-premium py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between">
        <Link to="home" smooth duration={600} className="flex items-center gap-3 cursor-pointer group">
          <img
            src={logo}
            alt="Farooq's Kitchen logo"
            className="w-11 h-11 md:w-12 md:h-12 object-contain rounded-full transition-transform duration-500 group-hover:rotate-12"
          />
          <span className="font-display text-lg md:text-xl text-white tracking-wide hidden sm:block">
            Farooq's <span className="text-gold-gradient">Kitchen</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              smooth
              duration={600}
              offset={-80}
              spy
              activeClass="text-gold"
              className="relative text-sm font-medium text-white/85 hover:text-gold cursor-pointer transition-colors duration-300 after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-gold-gradient hover:after:w-full after:transition-all after:duration-300"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-shine hidden lg:inline-flex items-center gap-2 rounded-full bg-gold-gradient px-6 py-2.5 text-sm font-semibold text-charcoal shadow-gold hover:shadow-gold-lg hover:-translate-y-0.5 transition-all duration-300"
        >
          Order Now
        </a>

        <button
          className="lg:hidden text-white text-2xl"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <HiX /> : <HiMenu />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="lg:hidden overflow-hidden glass mx-4 mt-3 rounded-2xl"
          >
            <div className="flex flex-col gap-1 p-4">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  smooth
                  duration={600}
                  offset={-70}
                  onClick={() => setOpen(false)}
                  className="px-3 py-3 rounded-xl text-white/85 hover:text-gold hover:bg-white/5 cursor-pointer transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 text-center rounded-full bg-gold-gradient px-6 py-3 text-sm font-semibold text-charcoal"
              >
                Order Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
