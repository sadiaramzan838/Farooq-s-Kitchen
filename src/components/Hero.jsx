import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-scroll'
import { FaWhatsapp } from 'react-icons/fa'
import { HiOutlineChevronDown } from 'react-icons/hi'
import logo from '../assets/logo.png'
import { WHATSAPP_LINK } from '../data/site.js'

const floatIcons = ['🍕', '🌿', '🍔', '✨', '🧀', '🌶️']

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16"
    >
      {/* Ambient blobs */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-gold/20 rounded-full blur-3xl animate-blob" />
      <div className="absolute top-1/3 -right-24 w-96 h-96 bg-gold-light/10 rounded-full blur-3xl animate-blob" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-amber-600/10 rounded-full blur-3xl animate-blob" style={{ animationDelay: '4s' }} />

      {/* Floating decorative food elements */}
      {floatIcons.map((icon, i) => (
        <motion.span
          key={i}
          className="absolute text-3xl md:text-4xl select-none opacity-40 hidden sm:block"
          style={{
            top: `${15 + i * 12}%`,
            left: i % 2 === 0 ? `${6 + i * 3}%` : undefined,
            right: i % 2 !== 0 ? `${6 + i * 3}%` : undefined
          }}
          animate={{ y: [0, -22, 0], rotate: [0, 10, -10, 0] }}
          transition={{ duration: 6 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
        >
          {icon}
        </motion.span>
      ))}

      {/* Radial glow particles */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full bg-gold-light/70 animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDuration: `${2 + Math.random() * 3}s`,
              animationDelay: `${Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
        <motion.div
          initial={{ scale: 0.4, opacity: 0, rotate: -20 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="relative mb-8"
        >
          <div className="absolute inset-0 rounded-full bg-gold/30 blur-2xl animate-glow" />
          <img
            src={logo}
            alt="Farooq's Kitchen logo"
            className="relative w-28 h-28 md:w-36 md:h-36 object-contain drop-shadow-[0_0_35px_rgba(245,158,11,0.5)]"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="uppercase tracking-[0.4em] text-gold text-xs md:text-sm mb-4 font-medium"
        >
          Bahawalpur's Favorite Kitchen
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8 }}
          className="font-display font-extrabold text-4xl sm:text-5xl md:text-7xl leading-[1.1] text-white"
        >
          Fresh Taste.<br />
          <span className="text-gold-gradient">Premium Quality.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.8 }}
          className="mt-6 max-w-2xl text-white/70 text-base md:text-lg leading-relaxed"
        >
          Serving delicious pizzas, burgers, shawarmas, wraps, rice, pasta, fries and sandwiches —
          made with fresh ingredients and an unforgettable taste, every single day.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.8 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <Link
            to="menu"
            smooth
            duration={700}
            offset={-70}
            className="btn-shine cursor-pointer inline-flex items-center gap-2 rounded-full bg-gold-gradient px-8 py-4 text-sm md:text-base font-semibold text-charcoal shadow-gold hover:shadow-gold-lg hover:-translate-y-1 transition-all duration-300"
          >
            View Menu
          </Link>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full glass px-8 py-4 text-sm md:text-base font-semibold text-white hover:border-gold/50 hover:-translate-y-1 transition-all duration-300"
          >
            <FaWhatsapp className="text-lg text-green-400" />
            Order on WhatsApp
          </a>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gold/70"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <HiOutlineChevronDown className="text-2xl" />
      </motion.div>
    </section>
  )
}
