import React from 'react'
import { Link } from 'react-scroll'
import { FaWhatsapp, FaFacebookF, FaHeart } from 'react-icons/fa'
import logo from '../assets/logo.png'
import { RESTAURANT_NAME, PHONE, WHATSAPP_LINK, FACEBOOK_LINK, EMAIL } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-charcoal/60 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img src={logo} alt={RESTAURANT_NAME} className="w-11 h-11 object-contain" />
            <span className="font-display text-lg text-white">Farooq's <span className="text-gold-gradient">Kitchen</span></span>
          </div>
          <p className="text-white/50 text-sm leading-relaxed">We Serve What We Love — fresh, premium, and made for you.</p>
        </div>

        <div>
          <h4 className="font-display text-white text-base mb-4">Quick Links</h4>
          <ul className="space-y-2">
            {['Menu', 'Branches', 'Contact'].map((label) => (
              <li key={label}>
                <Link
                  to={label.toLowerCase()}
                  smooth
                  duration={600}
                  offset={-70}
                  className="text-white/55 text-sm hover:text-gold cursor-pointer transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-white text-base mb-4">Contact</h4>
          <ul className="space-y-2 text-sm text-white/55">
            <li>{PHONE}</li>
            <li className="break-all">{EMAIL}</li>
            <li>Daily · 12:00 PM – 12:00 AM</li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-white text-base mb-4">Follow Us</h4>
          <div className="flex gap-3">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="w-10 h-10 rounded-full bg-white/5 hover:bg-[#25D366] flex items-center justify-center text-white transition-colors duration-300"
            >
              <FaWhatsapp />
            </a>
            <a
              href={FACEBOOK_LINK}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-10 h-10 rounded-full bg-white/5 hover:bg-[#1877F2] flex items-center justify-center text-white transition-colors duration-300"
            >
              <FaFacebookF />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-white/40 text-xs">© 2026 {RESTAURANT_NAME}. All rights reserved.</p>
        <p className="text-white/40 text-xs flex items-center gap-1.5">
          Designed with <FaHeart className="text-gold" />
        </p>
      </div>
    </footer>
  )
}
