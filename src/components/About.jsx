import React from 'react'
import { motion } from 'framer-motion'
import { GiChefToque } from 'react-icons/gi'
import logo from '../assets/kitchen.jpeg'

const points = [
  'Fresh ingredients sourced and prepped daily',
  'Premium quality in every recipe, every time',
  'Affordable prices without compromising taste',
  'A warm, family-friendly dining experience',
  'Fast, reliable service for dine-in and delivery',
  'Genuine customer satisfaction, plate after plate'
]

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -inset-6 bg-gold/10 rounded-[2.5rem] blur-2xl" />
<div className="relative h-[420px] md:h-[520px] rounded-[2.5rem] glass overflow-hidden flex items-center justify-center border border-gold/20 shadow-premium">            <div className="absolute inset-0 bg-gradient-to-br from-gold/10 via-transparent to-charcoal/60" />
           <motion.img
  src={logo}
  alt="Farooq's Kitchen"
className="absolute inset-6 w-[calc(100%-3rem)] h-[calc(100%-3rem)] object-cover rounded-[2rem]"  transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
/>

<div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-center text-white/50 text-xs uppercase tracking-[0.3em]">
             In the heart of Bahawalpur
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="absolute -bottom-8 -right-4 md:-right-8 glass rounded-2xl px-6 py-4 shadow-gold border border-gold/30 flex items-center gap-3"
          >
            <GiChefToque className="text-3xl text-gold" />
            <div>
              <p className="font-display text-xl font-bold text-white leading-none">100%</p>
              <p className="text-[11px] text-white/60 uppercase tracking-wide">Fresh Daily</p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <p className="uppercase tracking-[0.35em] text-gold text-xs font-medium mb-3">Our Story</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white leading-tight mb-6">
            We Serve What <span className="text-gold-gradient">We Love</span>
          </h2>
          <p className="text-white/70 leading-relaxed mb-6">
            Farooq's Kitchen was built on a simple idea — food should taste like it was made for
            family, because it is. From our signature Boss Special Pizza to our sizzling shawarmas
            and hearty rice bowls, every dish leaving our kitchen is prepared fresh, with premium
            ingredients and a recipe that's been perfected over time.
          </p>
          <p className="text-white/70 leading-relaxed mb-10">
            We believe great food shouldn't come with a compromise — not on taste, not on quality,
            and not on price. Whether you're grabbing a quick bite or feeding the whole family,
            Farooq's Kitchen is where fresh flavor meets fast, friendly service.
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            {points.map((point, i) => (
              <motion.div
                key={point}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="flex items-start gap-3 glass-light rounded-xl px-4 py-3"
              >
                <span className="mt-1 w-2 h-2 rounded-full bg-gold-gradient flex-shrink-0" />
                <span className="text-sm text-white/80">{point}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
