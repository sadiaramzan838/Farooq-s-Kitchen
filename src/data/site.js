export const RESTAURANT_NAME = "Farooq's Kitchen"

export const PHONE = "0325 0790381"
export const WHATSAPP_NUMBER = "923250790381"
export const WHATSAPP_MESSAGE = "Hello Farooq's Kitchen,\nI want to place an order."
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

export const FACEBOOK_LINK = "https://www.facebook.com/share/1Ci2TowuY5/"
export const EMAIL = "info@farooqskitchen.pk"
export const HOURS = "Daily · 12:00 PM – 12:00 AM"

export const NAV_LINKS = [
  { label: 'Home', to: 'home' },
  { label: 'About', to: 'about' },
  { label: 'Menu', to: 'menu' },
  { label: 'Why Choose Us', to: 'why-us' },
  { label: 'Branches', to: 'branches' },
  { label: 'Contact', to: 'contact' }
]

export const BRANCHES = [
  {
    id: 'dewan-pulli',
    name: 'Dewan Pulli Branch',
    lines: ['Garden Town (Near Dewan Pulli)', 'Girls College Road', 'Bahawalpur'],
    status: 'open',
    mapsUrl: 'https://maps.google.com/?q=Garden+Town+Dewan+Pulli+Girls+College+Road+Bahawalpur'
  },
  {
    id: 'dha',
    name: 'DHA Branch',
    lines: ['Alpha Avenue Market', 'Sector B', 'DHA Bahawalpur'],
    status: 'opening-soon',
    mapsUrl: 'https://maps.google.com/?q=Alpha+Avenue+Market+Sector+B+DHA+Bahawalpur'
  }
]
