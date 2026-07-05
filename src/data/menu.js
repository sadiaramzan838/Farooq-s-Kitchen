// All items and prices transcribed exactly from Farooq's Kitchen menu images.
// Prices are in PKR (Rs.). Do not invent or alter items.

export const categories = [
  'Pizza',
  'Burger',
  'Pratha Roll',
  'Shawarma',
  'Rice & Pasta',
  'Wraps',
  'Side Orders',
  'Fries',
  'Sandwich',
  'Beverages'
]

export const menu = {
  Pizza: {
    note: 'Prices shown as Small / Medium / Large where applicable.',
    items: [
      { name: "Boss Special Pizza", sizes: { medium: 1500, large: 2000 }, signature: true },
      { name: "Farooq's Shahi Pizza", sizes: { small: 500, medium: 990, large: 1550 } },
      { name: "Farooq's Special Pizza", sizes: { small: 480, medium: 930, large: 1450 } },
      { name: "Chicken Supreme Pizza", sizes: { small: 460, medium: 900, large: 1380 } },
      { name: "Chicken Tandoori Pizza", sizes: { small: 460, medium: 900, large: 1380 } },
      { name: "Bar B.Q Pizza", sizes: { small: 460, medium: 900, large: 1380 } },
      { name: "Cheese Lover Pizza", sizes: { small: 460, medium: 900, large: 1380 } },
      { name: "Seekh Kabab Pizza", sizes: { small: 460, medium: 900, large: 1380 } },
      { name: "Sausages Pizza", sizes: { small: 460, medium: 900, large: 1380 } },
      { name: "Chicken Fajita Pizza", sizes: { small: 440, medium: 870, large: 1320 } },
      { name: "Chicken Tikka Pizza", sizes: { small: 440, medium: 870, large: 1320 } },
      { name: "Chapli Kabab Pizza", sizes: { small: 440, medium: 870, large: 1320 } },
      { name: "Crispy Pizza", sizes: { large: 1200 } },
      { name: "Pizza Paratha", sizes: { small: 380 } }
    ],
    addOns: [
      { name: 'Extra Topping', sizes: { small: 80, medium: 130, large: 180 } },
      { name: 'Extra Cheese', sizes: { small: 100, medium: 150, large: 220 } },
      { name: 'Add Seekh Kabab to Corners of your Pizza', sizes: { medium: 160, large: 220 } }
    ]
  },

  Burger: {
    note: 'Rs. 40 extra for 1 cheese slice · Rs. 30 extra for olives & mushrooms.',
    items: [
      { name: "F's Special Chicken Burger", price: 270 },
      { name: "Special Double Patty Chicken Burger", price: 400 },
      { name: "Chapli Kabab Burger", price: 270 },
      { name: "Chicken Patty Burger", price: 240 },
      { name: "Chicken Double Patty Burger", price: 370 },
      { name: "Zinger Burger", price: 300 },
      { name: "Double Zinger Burger", price: 460 },
      { name: "Zinger on Patty Burger", price: 450 },
      { name: "Smoke Burger", price: 280 },
      { name: "Soft Burger", price: 200 }
    ]
  },

  'Pratha Roll': {
    items: [
      { name: "Zinger / Seekh Kabab Roll", price: 240 },
      { name: "Bar B.Q / Sausages Roll", price: 230 },
      { name: "Tikka / Fajita / Chapli Pratha Roll", price: 230 },
      { name: "Patty Pratha Roll", price: 220 }
    ]
  },

  Shawarma: {
    items: [
      { name: "Zinger Shawarma", price: 220 },
      { name: "Bar B.Q Shawarma", price: 220 },
      { name: "Tikka / Fajita / Chapli", price: 210 },
      { name: "Patty Shawarma", price: 210 }
    ]
  },

  'Rice & Pasta': {
    items: [
      { name: "F's Special Rice (350gm)", price: 300 },
      { name: "Special Crunchy Rice", price: 400 },
      { name: "Seekh Kabab Rice", price: 400 },
      { name: "Tikka Macaroni Pasta", price: 300 },
      { name: "Cheesy Tikka Macaroni Pasta", price: 500 }
    ]
  },

  Wraps: {
    items: [
      { name: "Tortilla Wrap", price: 350 }
    ]
  },

  'Side Orders': {
    items: [
      { name: "Crunchy Hot Wings", variants: [ { label: '5 Pc', price: 270 }, { label: '10 Pc', price: 520 } ] },
      { name: "Oven Baked Wings", variants: [ { label: '10 Pc', price: 540 }, { label: '15 Pc', price: 760 }, { label: '20 Pc', price: 980 } ] },
      { name: "Nuggets", variants: [ { label: '5 Pc', price: 200 }, { label: '10 Pc', price: 360 }, { label: '15 Pc', price: 500 } ] },
      { name: "Crunchy Leg Pc", price: 160 },
      { name: "Crunchy Thigh Pc", price: 200 },
      { name: "Croquettes — Chicken Cheese (10 pcs)", price: 250 }
    ]
  },

  Fries: {
    note: 'Prices shown as Regular / Large / Family where applicable.',
    items: [
      { name: "French Fries", sizesLabeled: { Reg: 140, Lrg: 180, Fmly: 280 } },
      { name: "Cheesy Fries", price: 400 },
      { name: "Loaded Fries", price: 450 }
    ]
  },

  Sandwich: {
    items: [
      { name: "Club Sandwich (3 Slices)", price: 250 },
      { name: "Club Cheese & Fries (4 Slices)", price: 350 },
      { name: "Chicken Mayo", price: 160 },
      { name: "Behari Roll", price: 480 }
    ]
  },

  Beverages: {
    items: [
      {
        name: "Cold Drink",
        variants: [
          { label: 'Regular', price: 70 },
          { label: 'Half Ltr', price: 110 },
          { label: '1 Ltr', price: 180 },
          { label: '1.5 Ltr', price: 220 }
        ]
      }
    ]
  }
}

export const bossSpecialPizza = menu.Pizza.items.find(i => i.signature)
