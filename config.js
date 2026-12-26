// EDIT THIS FILE to set up your business. No other file needs to change.
window.SHOP = {
  name: "Gilead Eatery",
  tagline: "Good food, delivered.",
  whatsapp: "",            // your WhatsApp number with country code, digits only, e.g. "2348012345678"
  address: "",             // shop address shown for pickup
  hours: "",               // e.g. "Mon to Sat, 9am to 9pm"
  currency: "NGN",         // any ISO code: NGN, USD, GBP, GHS, KES...
  locale: "en-NG",
  payments: ["Cash on delivery", "Bank transfer on confirmation"],
  areas: [ { name: "Area 1 (sample)", fee: 1000 }, { name: "Area 2 (sample)", fee: 1500 } ],
  sampleData: true,        // set to false after you enter your real menu and fees
  // Each dish: unique id, category, name, description, price, emoji. Optional: photo: "photos/jollof.jpg", soldOut: true
  menu: [
    { id: "jollof",  cat: "Rice",    name: "Jollof rice and chicken", desc: "Smoky party jollof with grilled chicken", price: 3500, emoji: "🍛" },
    { id: "fried",   cat: "Rice",    name: "Fried rice and turkey",   desc: "Vegetable fried rice with fried turkey",  price: 4500, emoji: "🍚" },
    { id: "egusi",   cat: "Swallow", name: "Pounded yam and egusi",   desc: "Egusi soup with assorted meat",           price: 4000, emoji: "🍲" },
    { id: "amala",   cat: "Swallow", name: "Amala and ewedu",         desc: "With gbegiri and beef",                   price: 3000, emoji: "🥣" },
    { id: "suya",    cat: "Grills",  name: "Beef suya",               desc: "Spiced grilled beef with onions",         price: 2500, emoji: "🍢" },
    { id: "fish",    cat: "Grills",  name: "Grilled catfish",         desc: "Whole catfish with pepper sauce",         price: 6500, emoji: "🐟" },
    { id: "zobo",    cat: "Drinks",  name: "Zobo",                    desc: "Chilled hibiscus drink",                  price: 700,  emoji: "🧃" },
    { id: "water",   cat: "Drinks",  name: "Bottled water",           desc: "75cl",                                    price: 300,  emoji: "💧" }
  ]
};
