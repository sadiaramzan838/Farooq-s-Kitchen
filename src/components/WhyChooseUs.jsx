import React from 'react'
import { motion } from 'framer-motion'
import { GiFruitBowl, GiCook, GiHotMeal, GiMoneyStack, GiChefToque, GiAlarmClock } from 'react-icons/gi'

const reasons = [
  { icon: GiFruitBowl, title: 'Fresh Daily', desc: 'Every ingredient prepped fresh each morning — nothing sits around.' },
  { icon: GiHotMeal, title: 'Premium Ingredients', desc: 'Quality meat, cheese, and produce in every single recipe.' },
  { icon: GiCook, title: 'Best Taste', desc: 'Recipes refined over time to deliver a taste worth coming back for.' },
  { icon: GiMoneyStack, title: 'Affordable Prices', desc: 'Premium doesn\u2019t have to mean expensive — we keep it fair.' },
  { icon: GiChefToque, title: 'Experienced Chefs', desc: 'Skilled hands who take pride in every plate they prepare.' },
  { icon: GiAlarmClock, title: 'Quick Preparation', desc: 'Fast without rushing — your order, made right, made quick.' }
]

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="relative py-24 md:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="uppercase tracking-[0.35em] text-gold text-xs font-medium mb-3">The Farooq's Difference</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white">
            Why Choose <span className="text-gold-gradient">Us</span>
          </h2>
          <div className="divider-gold mx-auto mt-6" />
        </div>

        <div className="relative">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/40 to-transparent" />

          <div className="space-y-10 md:space-y-0">
            {reasons.map((r, i) => (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6 }}
                className={`md:flex items-center gap-8 ${i % 2 === 0 ? '' : 'md:flex-row-reverse'} ${i !== 0 ? 'md:mt-4' : ''}`}
              >
                <div className={`md:w-1/2 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                  <div className="glass rounded-2xl p-6 inline-block max-w-md hover:border-gold/40 border border-transparent transition-colors duration-400">
                    <h3 className="font-display text-lg md:text-xl font-semibold text-white mb-1">{r.title}</h3>
                    <p className="text-white/60 text-sm leading-relaxed">{r.desc}</p>
                  </div>
                </div>

                <div className="hidden md:flex w-0 justify-center relative">
                  <div className="w-14 h-14 rounded-full bg-gold-gradient flex items-center justify-center shadow-gold z-10 -translate-x-1/2">
                    <r.icon className="text-2xl text-charcoal" />
                  </div>
                </div>

                <div className="md:w-1/2 flex md:hidden items-center gap-3 mt-3">
                  <div className="w-12 h-12 rounded-full bg-gold-gradient flex items-center justify-center shadow-gold flex-shrink-0">
                    <r.icon className="text-xl text-charcoal" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
