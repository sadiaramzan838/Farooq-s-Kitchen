import React from 'react'
import { motion } from 'framer-motion'
import { FaWhatsapp, FaFacebookF, FaPhoneAlt, FaClock, FaEnvelope } from 'react-icons/fa'
import logo from '../assets/logo.png'
import { RESTAURANT_NAME, PHONE, WHATSAPP_LINK, FACEBOOK_LINK, EMAIL, HOURS } from '../data/site.js'

const details = [
  { icon: FaPhoneAlt, label: 'Phone', value: PHONE, href: `tel:${PHONE.replace(/\s/g, '')}` },
  { icon: FaWhatsapp, label: 'WhatsApp', value: PHONE, href: WHATSAPP_LINK },
  { icon: FaClock, label: 'Opening Hours', value: HOURS },
  { icon: FaEnvelope, label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` }
]

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 md:py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="glass rounded-[2rem] p-8 md:p-14 border border-gold/20 shadow-premium text-center"
        >
          <img
            src={logo}
            alt="Farooq's Kitchen logo"
            className="w-20 h-20 md:w-24 md:h-24 object-contain mx-auto mb-5 drop-shadow-[0_0_25px_rgba(245,158,11,0.4)]"
          />
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-2">{RESTAURANT_NAME}</h2>
          <p className="text-gold text-sm uppercase tracking-[0.3em] mb-10">We Serve What We Love</p>

          <div className="grid sm:grid-cols-2 gap-5 max-w-3xl mx-auto mb-10">
            {details.map((d) => (
              <div key={d.label} className="glass-light rounded-2xl p-5 flex items-center gap-4 text-left">
                <div className="w-11 h-11 rounded-xl bg-gold-gradient flex items-center justify-center flex-shrink-0">
                  <d.icon className="text-charcoal text-lg" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-wide text-white/45">{d.label}</p>
                  {d.href ? (
                    <a
                      href={d.href}
                      target={d.href.startsWith('http') ? '_blank' : undefined}
                      rel={d.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="text-white font-medium hover:text-gold transition-colors break-words"
                    >
                      {d.value}
                    </a>
                  ) : (
                    <p className="text-white font-medium">{d.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine inline-flex items-center gap-2 rounded-full bg-gold-gradient px-7 py-3.5 text-sm font-semibold text-charcoal shadow-gold hover:shadow-gold-lg hover:-translate-y-1 transition-all duration-300"
            >
              <FaWhatsapp /> Chat on WhatsApp
            </a>
            <a
              href={FACEBOOK_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#1877F2] px-7 py-3.5 text-sm font-semibold text-white hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
            >
              <FaFacebookF /> Follow on Facebook
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
