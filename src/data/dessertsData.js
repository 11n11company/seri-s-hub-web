export const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

export const COLLECTION_CATEGORIES = [
  'All',
  'Cakes',
  'Brownies',
  'Tiramisu',
  'Cookies',
  'Coffee',
  'Tea',
];

export const MENU_ITEMS = [
  {
    id: 'belgian-fudge-cake',
    name: 'Belgian Dark Fudge Cake',
    category: 'Cakes',
    price: 1450,
    weight: '1 kg',
    description:
      'Three layers of moist single-origin cocoa sponge drenched in warm 70% dark chocolate ganache.',
    ingredients: '70% Belgian dark chocolate, cultured butter, organic cocoa, Madagascar vanilla',
    image: '/images/chocolate-fudge-cake.webp',
  },
  {
    id: 'sea-salt-brownie-stack',
    name: 'Salted Espresso Brownies',
    category: 'Brownies',
    price: 620,
    weight: 'Box of 6',
    description:
      'Dense, crackle-top dark chocolate brownies finished with Maldon sea salt flakes and espresso.',
    ingredients: 'Dark couverture chocolate, Arabica espresso, brown butter, Maldon sea salt',
    image: '/images/brownie-stack.webp',
  },
  {
    id: 'classic-espresso-tiramisu',
    name: 'Classic Espresso Tiramisu',
    category: 'Tiramisu',
    price: 450,
    weight: '250 g Tub',
    description:
      'Savoiardi ladyfingers soaked in freshly pulled Arabica espresso, layered with whipped mascarpone and cocoa.',
    ingredients: 'Mascarpone cheese, freshly brewed espresso, ladyfingers, Dutch cocoa',
    image: '/images/tiramisu-classic.webp',
  },
  {
    id: 'scalloped-ganache-cookie',
    name: 'Scalloped Ganache Cookie',
    category: 'Cookies',
    price: 480,
    weight: 'Box of 4',
    description:
      'Crisp French butter shortbread cookies cradling thick, slow-dripping dark chocolate fudge.',
    ingredients: 'French cultured butter, dark chocolate praline, sea salt, stone-milled flour',
    image: '/images/hero-dessert.webp',
    isCutout: true,
  },
  {
    id: 'seris-signature-latte',
    name: 'Spanish Velvet Iced Latte',
    category: 'Coffee',
    price: 240,
    weight: '300 ml',
    description:
      'Double-shot Malabar Arabica espresso poured over chilled milk and house condensed cream.',
    ingredients: 'Single-estate Arabica espresso, chilled milk, condensed sweet cream',
    image: '/images/spanish-iced-latte.webp',
  },
  {
    id: 'masala-spiced-chai',
    name: 'Artisan Spiced Chai',
    category: 'Tea',
    price: 160,
    weight: '220 ml',
    description:
      'Assam loose-leaf black tea simmered with crushed green cardamom, ginger, and cinnamon.',
    ingredients: 'Assam CTC & whole leaf, green cardamom, fresh ginger, Ceylon cinnamon',
    image: '/images/masala-spiced-chai.webp',
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    quote:
      "The Belgian Dark Fudge Cake is pure theatre. Rich without ever feeling heavy—every guest at our dinner asked where it came from.",
    author: 'Amira Rahman',
    role: 'Creative Director',
    item: 'Belgian Dark Fudge Cake',
  },
  {
    id: 2,
    quote:
      "Seri's Hub turned our anniversary cake into the centerpiece of the entire evening. The ganache drip and ivory buttercream were unforgettable.",
    author: 'Daniel & Maya Lin',
    role: 'Custom Celebration Clients',
    item: 'Ivory & Ganache Tier Cake',
  },
  {
    id: 3,
    quote:
      "Those scalloped chocolate-filled butter cookies ruined every other bakery cookie for me. Crisp, buttery, and deeply chocolaty.",
    author: 'Nadia Karim',
    role: 'Food Stylist',
    item: 'Scalloped Ganache Cookie',
  },
];
