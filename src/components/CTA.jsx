import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-scroll'
import { FaWhatsapp } from 'react-icons/fa'
import { WHATSAPP_LINK } from '../data/site.js'

export default function CTA() {
  return (
    <section className="relative py-24 md:py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gold-gradient opacity-[0.06]" />
      <div className="absolute -top-32 left-1/4 w-96 h-96 bg-gold/20 rounded-full blur-3xl animate-blob" />
      <div className="absolute -bottom-32 right-1/4 w-96 h-96 bg-gold-light/15 rounded-full blur-3xl animate-blob" style={{ animationDelay: '3s' }} />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7 }}
        className="relative max-w-4xl mx-auto text-center"
      >
        <h2 className="font-display text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
          Hungry?<br />
          <span className="text-gold-gradient">Let's Cook Something Amazing.</span>
        </h2>
        <p className="text-white/70 max-w-xl mx-auto mb-10">
          One tap away from pizzas, burgers, shawarmas, and everything else you're craving.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="menu"
            smooth
            duration={700}
            offset={-70}
            className="btn-shine cursor-pointer inline-flex items-center gap-2 rounded-full glass border border-gold/40 px-8 py-4 text-sm md:text-base font-semibold text-white hover:border-gold hover:-translate-y-1 transition-all duration-300"
          >
            View Menu
          </Link>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shine inline-flex items-center gap-2 rounded-full bg-gold-gradient px-8 py-4 text-sm md:text-base font-semibold text-charcoal shadow-gold hover:shadow-gold-lg hover:-translate-y-1 transition-all duration-300"
          >
            <FaWhatsapp className="text-lg" /> Order Now
          </a>
        </div>
      </motion.div>
    </section>
  )
}
