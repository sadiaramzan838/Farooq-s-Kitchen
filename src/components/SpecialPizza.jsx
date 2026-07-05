import React from 'react'
import { motion } from 'framer-motion'
import { FaCrown, FaWhatsapp } from 'react-icons/fa'
import { bossSpecialPizza } from '../data/menu.js'
import { WHATSAPP_LINK } from '../data/site.js'

export default function SpecialPizza() {
  if (!bossSpecialPizza) return null

  return (
    <section className="relative py-24 md:py-28 px-6 overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[32rem] h-[32rem] bg-gold/15 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="relative rounded-[2rem] p-[2px] bg-gold-gradient shadow-gold-lg animate-glow"
        >
          <div className="relative rounded-[calc(2rem-2px)] bg-charcoal/95 backdrop-blur-xl px-8 py-12 md:px-16 md:py-16 text-center overflow-hidden">
            <div className="absolute -top-16 -right-16 w-64 h-64 bg-gold/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-gold-light/10 rounded-full blur-3xl" />

            <motion.span
              className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-charcoal mb-6"
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <FaCrown /> Signature Dish
            </motion.span>

            <h2 className="font-display text-4xl md:text-6xl font-extrabold text-white mb-4">
              {bossSpecialPizza.name}
            </h2>
            <p className="text-white/70 max-w-xl mx-auto mb-8 leading-relaxed">
              The pizza that made Farooq's Kitchen famous. Loaded with our house-special toppings,
              a golden crust, and a flavor combination you won't find anywhere else in Bahawalpur.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-10">
              {Object.entries(bossSpecialPizza.sizes).map(([size, price]) => (
                <div key={size} className="glass-light rounded-2xl px-6 py-4 min-w-[110px]">
                  <p className="text-xs uppercase tracking-wide text-white/50 mb-1 capitalize">{size}</p>
                  <p className="font-display text-2xl font-bold text-gold-gradient">Rs. {price}</p>
                </div>
              ))}
            </div>

            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine inline-flex items-center gap-2 rounded-full bg-gold-gradient px-8 py-4 text-sm md:text-base font-semibold text-charcoal shadow-gold hover:shadow-gold-lg hover:-translate-y-1 transition-all duration-300"
            >
              <FaWhatsapp className="text-lg" /> Order the Boss Special
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
