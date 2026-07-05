import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaStar, FaQuoteLeft } from 'react-icons/fa'

const testimonials = [
  {
    name: 'Ahmed Raza',
    role: 'Regular Customer',
    text: 'The Boss Special Pizza is unmatched — every single slice is loaded with flavor. Farooq\u2019s Kitchen has become our family\u2019s Friday night tradition.',
    initials: 'AR'
  },
  {
    name: 'Sana Malik',
    role: 'Food Blogger',
    text: 'Fast service, fair prices, and consistently fresh ingredients. Their shawarma wraps are some of the best I\u2019ve had in Bahawalpur.',
    initials: 'SM'
  },
  {
    name: 'Bilal Hussain',
    role: 'Loyal Guest',
    text: 'From the burgers to the rice, everything tastes homemade but with a premium touch. The staff is friendly and the place feels like family.',
    initials: 'BH'
  }
]

export default function Testimonials() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 5000)
    return () => clearInterval(t)
  }, [])

  return (
    <section className="relative py-24 md:py-28 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <p className="uppercase tracking-[0.35em] text-gold text-xs font-medium mb-3">Kind Words</p>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-6">
          What Our <span className="text-gold-gradient">Guests Say</span>
        </h2>
        <div className="divider-gold mx-auto mb-14" />

        <div className="relative min-h-[280px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30, scale: 0.96 }}
              transition={{ duration: 0.5 }}
              className="glass rounded-3xl p-8 md:p-12 max-w-2xl mx-auto border border-gold/20 shadow-premium"
            >
              <FaQuoteLeft className="text-gold text-3xl mx-auto mb-6 opacity-70" />
              <p className="text-white/85 text-base md:text-lg leading-relaxed mb-8 italic">
                "{testimonials[index].text}"
              </p>
              <div className="flex items-center justify-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <FaStar key={i} className="text-gold-light" />
                ))}
              </div>
              <div className="flex items-center justify-center gap-3">
                <div className="w-11 h-11 rounded-full bg-gold-gradient flex items-center justify-center font-display font-bold text-charcoal">
                  {testimonials[index].initials}
                </div>
                <div className="text-left">
                  <p className="font-semibold text-white text-sm">{testimonials[index].name}</p>
                  <p className="text-white/50 text-xs">{testimonials[index].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Show testimonial ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-400 ${
                i === index ? 'w-8 bg-gold-gradient' : 'w-2 bg-white/20'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
