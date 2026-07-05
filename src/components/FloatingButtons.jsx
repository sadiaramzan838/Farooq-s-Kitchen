import React from 'react'
import { motion } from 'framer-motion'
import { FaWhatsapp, FaFacebookF } from 'react-icons/fa'
import { WHATSAPP_LINK, FACEBOOK_LINK } from '../data/site.js'

export default function FloatingButtons() {
  return (
    <>
      <motion.a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Order on WhatsApp"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        whileHover={{ scale: 1.1 }}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#25D366] flex items-center justify-center shadow-2xl"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-pulse-ring" />
        <FaWhatsapp className="relative text-2xl md:text-3xl text-white" />
      </motion.a>

      <motion.a
        href={FACEBOOK_LINK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visit our Facebook page"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        whileHover={{ scale: 1.1 }}
        className="fixed bottom-6 left-6 z-40 w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#1877F2] flex items-center justify-center shadow-2xl"
      >
        <span className="absolute inset-0 rounded-full bg-[#1877F2] animate-pulse-ring" />
        <FaFacebookF className="relative text-xl md:text-2xl text-white" />
      </motion.a>
    </>
  )
}
