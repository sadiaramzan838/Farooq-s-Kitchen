import React from 'react'
import { motion } from 'framer-motion'
import logo from '../assets/logo.png'

export default function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-charcoal"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
    >
      <div className="absolute inset-0 bg-dark-radial" />

      <motion.div
        className="relative w-28 h-28 md:w-36 md:h-36 rounded-full"
        initial={{ scale: 0.6, opacity: 0, rotate: -30 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
      >
        <motion.div
          className="absolute -inset-3 rounded-full border-2 border-gold/50"
          animate={{ rotate: 360 }}
          transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute -inset-6 rounded-full border border-gold-light/25"
          animate={{ rotate: -360 }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        />
        <motion.img
          src={logo}
          alt="Farooq's Kitchen"
          className="relative w-full h-full object-contain drop-shadow-[0_0_25px_rgba(245,158,11,0.55)]"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>

      <motion.p
        className="relative mt-8 font-display text-gold-gradient text-lg md:text-xl tracking-[0.3em] uppercase"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        Farooq's Kitchen
      </motion.p>

      <div className="relative mt-6 h-1 w-40 rounded-full bg-white/10 overflow-hidden">
        <motion.div
          className="h-full bg-gold-gradient"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 2, ease: 'easeInOut' }}
        />
      </div>
    </motion.div>
  )
}
