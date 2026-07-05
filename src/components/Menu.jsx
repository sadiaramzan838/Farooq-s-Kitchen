import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { GiChefToque } from 'react-icons/gi'
import { FaCrown } from 'react-icons/fa'
import { categories, menu } from '../data/menu.js'

const sizeLabels = { small: 'S', medium: 'M', large: 'L' }

function PriceBlock({ item }) {
  if (item.price !== undefined) {
    return (
      <span className="font-display text-xl md:text-2xl font-bold text-gold-gradient whitespace-nowrap">
        Rs. {item.price}
      </span>
    )
  }

  if (item.sizes) {
    return (
      <div className="flex flex-wrap justify-end gap-2">
        {Object.entries(item.sizes).map(([size, price]) => (
          <span
            key={size}
            className="flex items-center gap-1 rounded-lg bg-white/5 border border-gold/20 px-2.5 py-1 text-xs"
          >
            <span className="text-gold font-semibold">{sizeLabels[size] || size}</span>
            <span className="text-white/80">Rs.{price}</span>
          </span>
        ))}
      </div>
    )
  }

  if (item.sizesLabeled) {
    return (
      <div className="flex flex-wrap justify-end gap-2">
        {Object.entries(item.sizesLabeled).map(([label, price]) => (
          <span
            key={label}
            className="flex items-center gap-1 rounded-lg bg-white/5 border border-gold/20 px-2.5 py-1 text-xs"
          >
            <span className="text-gold font-semibold">{label}</span>
            <span className="text-white/80">Rs.{price}</span>
          </span>
        ))}
      </div>
    )
  }

  if (item.variants) {
    return (
      <div className="flex flex-wrap justify-end gap-2">
        {item.variants.map((v) => (
          <span
            key={v.label}
            className="flex items-center gap-1 rounded-lg bg-white/5 border border-gold/20 px-2.5 py-1 text-xs"
          >
            <span className="text-gold font-semibold">{v.label}</span>
            <span className="text-white/80">Rs.{v.price}</span>
          </span>
        ))}
      </div>
    )
  }

  return null
}

export default function Menu() {
  const [active, setActive] = useState(categories[0])
  const data = menu[active]

  return (
    <section id="menu" className="relative py-24 md:py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="uppercase tracking-[0.35em] text-gold text-xs font-medium mb-3">Our Menu</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white">
            Crafted With <span className="text-gold-gradient">Passion</span>
          </h2>
          <div className="divider-gold mx-auto mt-6" />
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`relative px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                active === cat
                  ? 'text-charcoal'
                  : 'text-white/70 hover:text-white glass-light'
              }`}
            >
              {active === cat && (
                <motion.span
                  layoutId="menu-tab-bg"
                  className="absolute inset-0 rounded-full bg-gold-gradient shadow-gold"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          ))}
        </div>

        {data?.note && (
          <p className="text-center text-white/50 text-xs mb-8 italic">{data.note}</p>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {data?.items.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.5 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className={`group relative rounded-2xl p-5 border transition-all duration-400 ${
                  item.signature
                    ? 'glass border-gold shadow-gold'
                    : 'glass border-white/5 hover:border-gold/40'
                }`}
              >
                {item.signature && (
                  <span className="absolute -top-3 left-5 flex items-center gap-1 rounded-full bg-gold-gradient px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-charcoal">
                    <FaCrown /> Signature
                  </span>
                )}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="mt-1 w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-gold-gradient transition-colors duration-300">
                      <GiChefToque className="text-gold group-hover:text-charcoal transition-colors duration-300" />
                    </div>
                    <div>
                      <h3 className="font-display text-base md:text-lg font-semibold text-white leading-snug">
                        {item.name}
                      </h3>
                      <span className="text-[11px] uppercase tracking-wide text-white/40">{active}</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex justify-end">
                  <PriceBlock item={item} />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {data?.addOns && (
          <div className="mt-14">
            <h4 className="font-display text-xl text-center text-white mb-6">
              Add-<span className="text-gold-gradient">Ons</span>
            </h4>
            <div className="grid sm:grid-cols-3 gap-5 max-w-4xl mx-auto">
              {data.addOns.map((addon) => (
                <div key={addon.name} className="glass-light rounded-2xl p-5 text-center flex flex-col items-center">
                  <p className="text-sm text-white/80 mb-3">{addon.name}</p>
                  <div className="flex justify-center w-full">
                    <PriceBlock item={addon} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
