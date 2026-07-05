<<<<<<< HEAD
# Farooq's Kitchen — Premium Restaurant Landing Page

A production-ready, animated single-page restaurant website built with React (Vite), Tailwind CSS, Framer Motion, React Icons, and React Scroll.

## Tech Stack
- React 18 (Vite)
- Tailwind CSS
- Framer Motion (animations)
- React Icons
- React Scroll (smooth in-page navigation)

## Getting Started

```bash
npm install
npm run dev
```

Open the URL Vite prints (default `http://localhost:5173`).

### Build for production

```bash
npm run build
npm run preview
```

The production build is output to `dist/`.

## Project Structure

```
src/
  components/
    Navbar.jsx        Sticky glassmorphism navbar
    Hero.jsx           Fullscreen animated hero
    About.jsx           Restaurant story section
    Features.jsx        Icon feature cards
    Menu.jsx             Category-tabbed menu with all items & prices
    SpecialPizza.jsx      Boss Special Pizza showcase
    Gallery.jsx           Gradient placeholder gallery
    WhyChooseUs.jsx        Animated timeline
    Testimonials.jsx       Rotating testimonial slider
    Branches.jsx            Branch location cards
    CTA.jsx                  Call-to-action section
    Contact.jsx               Contact details & socials
    Footer.jsx                 Footer
    Loader.jsx                 Animated logo loading screen
    FloatingButtons.jsx        WhatsApp / Facebook floating buttons
    ScrollProgress.jsx         Top scroll progress bar
    BackToTop.jsx               Back-to-top button
  data/
    menu.js       All menu items & prices (transcribed from source menu)
    site.js       Contact info, branches, nav links, WhatsApp link
  assets/
    logo.png      Restaurant logo
  App.jsx
  main.jsx
  index.css
```

## Editable Content

- **Menu items & prices** — edit `src/data/menu.js`.
- **Phone / WhatsApp / Facebook / email / hours** — edit `src/data/site.js`.
- **Branch addresses & Google Maps links** — edit the `BRANCHES` array in `src/data/site.js`. Replace the placeholder `mapsUrl` values with your exact Google Maps share links once available.
- **Colors / fonts** — edit `tailwind.config.js` (`gold`, `charcoal`, `ink` colors and `display`/`body` font families).

## Notes

- All WhatsApp buttons across the site deep-link to `https://wa.me/923250790381` with a pre-filled order message.
- The Gallery section uses elegant gradient + emoji placeholders since no food photography was supplied — swap in real photos by replacing the placeholder `div` content in `Gallery.jsx` with `<img>` tags.
- Reduced-motion is respected for accessibility (`prefers-reduced-motion`).
=======
# Farooq-s-Kitchen
>>>>>>> 875e5248e3bde5f9b8dc96c0b7fb8c35992d2fd6
