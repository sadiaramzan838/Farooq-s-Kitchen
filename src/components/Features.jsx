import React from 'react'
import { motion } from 'framer-motion'
import { GiFruitBowl, GiCook, GiRunningShoe, GiMoneyStack, GiFamilyHouse, GiChefToque } from 'react-icons/gi'

const features = [
  { icon: GiFruitBowl, title: 'Fresh Ingredients', desc: 'Sourced daily to guarantee flavor and quality in every bite.' },
  { icon: GiCook, title: 'Premium Taste', desc: 'Recipes crafted and perfected for a taste you remember.' },
  { icon: GiRunningShoe, title: 'Fast Service', desc: 'Quick preparation without ever cutting corners on quality.' },
  { icon: GiMoneyStack, title: 'Affordable Prices', desc: 'Premium quality that fits comfortably into your budget.' },
  { icon: GiFamilyHouse, title: 'Family Friendly', desc: 'A warm space designed for family meals and gatherings.' },
  { icon: GiChefToque, title: 'Experienced Kitchen', desc: 'Skilled hands behind every dish that leaves our kitchen.' }
]

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: 'easeOut' }
  })
}

export default function Features() {
  return (
    <section className="relative py-24 md:py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="uppercase tracking-[0.35em] text-gold text-xs font-medium mb-3">Why We're Different</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white">
            Built On <span className="text-gold-gradient">Quality</span>
          </h2>
          <div className="divider-gold mx-auto mt-6" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{ y: -8 }}
              className="group relative glass rounded-3xl p-8 border border-white/5 hover:border-gold/40 transition-colors duration-500 overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-gold/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative w-16 h-16 rounded-2xl bg-gold-gradient flex items-center justify-center mb-6 shadow-gold group-hover:animate-glow">
                <f.icon className="text-3xl text-charcoal" />
              </div>
              <h3 className="font-display text-xl font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
