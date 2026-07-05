import React from 'react'
import { motion } from 'framer-motion'
import { HiLocationMarker, HiOutlineArrowRight } from 'react-icons/hi'
import { BRANCHES } from '../data/site.js'

export default function Branches() {
  return (
    <section id="branches" className="relative py-24 md:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="uppercase tracking-[0.35em] text-gold text-xs font-medium mb-3">Find Us</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white">
            Our <span className="text-gold-gradient">Branches</span>
          </h2>
          <div className="divider-gold mx-auto mt-6" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {BRANCHES.map((branch, i) => (
            <motion.div
              key={branch.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              whileHover={{ y: -6 }}
              className={`relative rounded-3xl p-8 md:p-10 glass border overflow-hidden transition-colors duration-400 ${
                branch.status === 'opening-soon' ? 'border-gold/50 shadow-gold' : 'border-white/10 hover:border-gold/40'
              }`}
            >
              {branch.status === 'opening-soon' && (
                <motion.span
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                  className="absolute top-6 right-6 rounded-full bg-gold-gradient px-4 py-1.5 text-[11px] font-bold uppercase tracking-wide text-charcoal"
                >
                  Opening Soon
                </motion.span>
              )}

              <div className="w-14 h-14 rounded-2xl bg-gold-gradient flex items-center justify-center mb-6 shadow-gold">
                <HiLocationMarker className="text-2xl text-charcoal" />
              </div>

              <h3 className="font-display text-2xl font-bold text-white mb-4">{branch.name}</h3>
              <ul className="space-y-1.5 mb-8">
                {branch.lines.map((line) => (
                  <li key={line} className="text-white/65 text-sm">{line}</li>
                ))}
              </ul>

              <a
                href={branch.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-gold-light group transition-colors duration-300"
              >
                Get Directions
                <HiOutlineArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
