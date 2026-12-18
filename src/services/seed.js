// Default catalogue data. Edit freely — "Reset to Default Demo Data" in Admin restores this.
// SEED_VERSION: bump to make browsers discard locally-saved demo data and load the new defaults.
export const SEED_VERSION = 'catalogue-v5'

const scene = (c1, c2, glyph, label, size = '1200x800') => `art:scene|${c1}|${c2}|${glyph}|${label}|${size}`
const img = (slug, view) => `/products/${slug}-${view}.webp`

const prod = (id, name, category, price, weight, slug, badge, desc, extra = {}) => ({
  id, name, category, price, weight,
  frontImage: img(slug, 'front'), backImage: img(slug, 'alt'),
  description: desc, badge, inStock: true, featured: false,
  amazonLink: '', noAmazon: false, whatsappNumber: '', whatsappMessage: '',
  ...extra,
})

const CHIP = 'Small-batch fried and packed fresh in a resealable pouch — light, crisp and made the old-fashioned way.'
const flavour = (id, base, label, slug, desc, extra) => prod(id, `${base} — ${label}`, 'c-chips', 0, '', slug, 'Fresh Fried', desc, extra)

export const seed = {
  announcement: {
    enabled: true,
    messages: [
      'New look, same heritage taste — our relaunched packaging is here',
      'Every pickle ₹350 · Order on WhatsApp for fresh batches',
      'Small-batch · Sun-cured · No preservatives, ever',
    ],
    link: '#shop',
    linkText: 'Shop now',
    bgColor: '#0f3d2e',
    textColor: '#f4f0e6',
  },
  slides: [
    { id: 's1', title: 'New Look, Same Heritage Taste', subtitle: 'Recipes handed down since 1962 — now in packaging worthy of the pantry.', ctaText: 'Shop the Range', ctaLink: '#shop', image: scene('#0f3d2e', '#8f7035', 'pickle', 'Est. 1962') },
    { id: 's2', title: 'Authentic Pickles, Slow-Aged', subtitle: 'Chhunda, Hing Kairi, Achari Mirchi and more — cured the traditional way and packed in glass.', ctaText: 'Explore Pickles', ctaLink: '#categories', image: scene('#0a2b20', '#9a3412', 'mango', 'Authentic Achaar') },
    { id: 's3', title: 'Crisp Chips, Heirloom Crunch', subtitle: 'Classic Crunch, Waffle Cut and Bubble Bands — fried in small batches for the perfect chai-time bite.', ctaText: 'Discover Chips', ctaLink: '#categories', image: scene('#78350f', '#8f7035', 'snack', 'Chai time') },
  ],
  categories: [
    { id: 'c-pickles', name: 'Authentic Pickles', tagline: 'Sun-cured & slow-aged', image: '/covers/cat-pickles.jpg' },
    { id: 'c-chutneys', name: 'Chutneys', tagline: 'Made fresh, by order', image: '/covers/cat-chutneys.jpg' },
    { id: 'c-chips', name: 'Ready-to-Eat Chips', tagline: 'Crisp, light, nostalgic', image: '/covers/cat-chips.jpg' },
  ],
  products: [
    // ---- Pickles (all ₹350) ----
    prod('p-chhunda', 'Chhunda', 'c-pickles', 350, '200g', 'chhunda', 'Bestseller', 'A Gujarati favourite: grated raw mango cooked slowly with sugar and warming spices until sweet, tangy and gently spiced. Perfect with theplas and parathas.', { featured: true }),
    prod('p-hing-kairi', 'Hing Kairi', 'c-pickles', 350, '200g', 'hing-kairi', 'New Packaging', 'A Rajasthani-style raw mango pickle with a bold hit of hing (asafoetida). Tangy, pungent and made to be eaten with everything.', { featured: true }),
    prod('p-raai-vaara-mercha', 'Raai Vaara Mercha', 'c-pickles', 350, '200g', 'raai-vaara-mercha', '', 'Green chillies in a mustard-seed (raai) masala — fiery, tangy and deeply aromatic. A true heirloom of the Gujarati kitchen.'),
    prod('p-achari-mirchi', 'Achari Mirchi', 'c-pickles', 350, '200g', 'achari-mirchi', 'Bestseller', 'Chillies cured in a classic achari spice blend of fennel, fenugreek and nigella. Zesty, spicy and brilliant with dal-chawal.', { featured: true }),
    prod('p-garlic-balls', 'Garlic Balls', 'c-pickles', 350, '150g', 'garlic-balls', 'New Packaging', 'Hand-rolled garlic balls in a spiced masala — rich, earthy and addictive. A small-batch speciality.'),
    // ---- Chutneys (by order only) ----
    prod('p-green-chutney', 'Green Chutney', 'c-chutneys', 250, '100g', 'green-chutney', 'By Order Only', 'A small-batch green chutney made fresh to order. Message us on WhatsApp to place your order.', { noAmazon: true }),
    prod('p-red-chutney', 'Red Chutney', 'c-chutneys', 250, '100g', 'red-chutney', 'By Order Only', 'A small-batch red chutney made fresh to order. Message us on WhatsApp to place your order.', { noAmazon: true }),
    // ---- Ready-to-eat chips ----
    flavour('p-cc-salted', 'Classic Crunch', 'Salted', 'classic-crunch', CHIP, { featured: true }),
    flavour('p-cc-pepper', 'Classic Crunch', 'Pepper', 'classic-crunch', CHIP),
    flavour('p-cc-red', 'Classic Crunch', 'Red Haute', 'classic-crunch', CHIP),
    flavour('p-wc-salted', 'Waffle Cut', 'Salted', 'waffle-cut', CHIP, { featured: true }),
    flavour('p-wc-pepper', 'Waffle Cut', 'Pepper', 'waffle-cut', CHIP),
    flavour('p-wc-red', 'Waffle Cut', 'Red Haute', 'waffle-cut', CHIP),
    prod('p-bubble-bands', 'Bubble Bands Classic', 'c-chips', 0, '', 'bubble-bands', 'Fresh Fried', 'Light, bubbly crunchy bands made in small batches — the snack you cannot stop at one handful.', { featured: true }),
  ],
  blogs: [
    {
      id: 'b1', title: 'Chhunda Paratha, the Gujarati Way', prepTime: '25 min', date: '2026-11-18',
      cover: '/covers/blog-chhunda.jpg',
      excerpt: 'Flaky, buttery paratha with a spoonful of sweet-tangy Chhunda — the breakfast we grew up on.',
      content: `## Why it works\nChhunda brings sweet, tangy and spicy in one spoon, so you need almost nothing else on the plate.\n\n### Ingredients\n- 2 cups whole-wheat flour\n- 1 tsp ajwain\n- Ghee for roasting\n- **Vintage Recipes Chhunda**, to serve\n\n### Method\n1. Knead the flour with water, salt and ajwain into a soft dough. Rest for 15 minutes.\n2. Roll, fold and layer with ghee for a flaky paratha.\n3. Roast on a hot tawa until golden on both sides.\n\nServe warm with a generous spoon of Chhunda and a cup of masala chai.`,
    },
    {
      id: 'b2', title: 'Chai-Time Chips Chaat with Waffle Cut', prepTime: '10 min', date: '2026-10-30',
      cover: '/covers/blog-chaat.jpg',
      excerpt: 'Crunchy chips, fresh onions, lemon and a spoon of chutney — a 10-minute evening snack.',
      content: `## The shortcut\nWaffle Cut chips are sturdy enough to hold a topping, so chaat is ready in minutes.\n\n### Ingredients\n- 1 pouch **Waffle Cut** chips\n- 1 small onion, finely chopped\n- 1 tomato, finely chopped\n- Juice of half a lemon\n- 1 tbsp **Vintage Recipes Green Chutney**\n\n### Method\n1. Toss the onion, tomato, lemon and chutney together.\n2. Pile onto a plate of Waffle Cut chips.\n3. Serve right away so the crunch stays.`,
    },
    {
      id: 'b3', title: 'Khichdi & Raai Vaara Mercha', prepTime: '30 min', date: '2026-10-05',
      cover: '/covers/blog-khichdi.jpg',
      excerpt: 'Comfort in a bowl: soft moong dal khichdi with a fiery, mustardy green-chilli pickle.',
      content: `## A classic pairing\nSimple khichdi is the perfect canvas for a punchy pickle like **Raai Vaara Mercha**.\n\n### Ingredients\n- 1 cup rice and 1/2 cup moong dal\n- 1 tsp turmeric\n- Ghee, salt\n- **Raai Vaara Mercha**, to serve\n\n### Method\n1. Wash the rice and dal; pressure cook with turmeric, salt and 4 cups of water.\n2. Mash lightly and finish with a spoon of ghee.\n3. Serve hot with the pickle on the side and a dollop of curd.`,
    },
  ],
  reels: [
    { id: 'r1', title: 'Chhunda jar unboxing ✨', videoUrl: '', thumbnail: scene('#0f3d2e', '#1d6b50', 'pickle', 'Unboxing', '720x1280'), instagramUrl: 'https://www.instagram.com/vintage_recipes_/' },
    { id: 'r2', title: 'The Waffle Cut crunch test', videoUrl: '', thumbnail: scene('#3a3228', '#6f5a3a', 'snack', 'Crunch', '720x1280'), instagramUrl: 'https://www.instagram.com/vintage_recipes_/' },
    { id: 'r3', title: 'Bubble Bands, bowl ready', videoUrl: '', thumbnail: '/covers/reel-bubble.jpg', instagramUrl: 'https://www.instagram.com/vintage_recipes_/' },
    { id: 'r4', title: 'Achari Mirchi, the tadka way', videoUrl: '', thumbnail: scene('#2c4a3a', '#4f6f5c', 'masala', 'Tadka', '720x1280'), instagramUrl: 'https://www.instagram.com/vintage_recipes_/' },
  ],
  settings: {
    brandName: 'Vintage Recipes',
    heroMode: 'product',
    instagram: 'https://www.instagram.com/vintage_recipes_/',
    facebook: 'https://facebook.com/',
    whatsapp: '919999999999',
    whatsappTemplate: 'Hi Vintage Recipes! I’d like to order *{product}* ({weight}) priced at ₹{price}.',
    footerDescription: 'Vintage Recipes brings generations of Indian kitchen wisdom to your table — pickles sun-cured, masalas stone-ground and gravies slow-simmered, now in a beautiful new look.',
    storyHeading: 'A recipe book, reborn',
    storyBody: 'For over sixty years our kitchen has followed the same unhurried method: the best produce, patient hands, and nothing that doesn’t belong. This year we redesigned our packaging — airtight, tactile and beautiful — so the taste of home reaches you exactly as intended.',
    policies: {
      privacy: `## Privacy Policy\nWe respect your privacy. We collect only the information you share with us (such as your name, phone number and email when you contact us or subscribe to our newsletter) to respond to your enquiries and improve our service.\n\n### What we collect\n- Contact details you provide voluntarily\n- Basic, anonymous usage data\n\n### How we use it\nWe never sell your data. You may ask us to delete your information at any time by writing to us.`,
      terms: `## Terms & Conditions\nBy using this website you agree to these terms. Product images are for illustration; actual packaging may vary slightly during our packaging transition.\n\n### Orders\nOrders are placed via our marketplace partners or WhatsApp and are subject to availability and confirmation.\n\n### Pricing\nAll prices are in Indian Rupees (₹) and inclusive of applicable taxes unless stated otherwise.`,
      shipping: `## Shipping Policy\nWe ship across India.\n\n### Timelines\n- Metro cities: 2–4 business days\n- Rest of India: 4–8 business days\n\n### Charges\nFree shipping on orders above ₹699. A flat ₹59 applies below that value.`,
      refund: `## Refund & Return Policy\nYour satisfaction matters. Because our products are food items, we can only accept returns for items that arrive damaged or incorrect.\n\n### How to claim\nShare an unboxing photo within 48 hours of delivery on WhatsApp. We will replace or refund within 5–7 business days after verification.`,
    },
  },
}
