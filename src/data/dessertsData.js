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
  'Cookies',
  'Cupcakes',
  'Pastries',
  'Special Desserts',
];

export const MENU_ITEMS = [
  {
    id: 'belgian-fudge-cake',
    name: 'Belgian Dark Fudge Cake',
    category: 'Cakes',
    price: 1450,
    weight: '1 kg',
    tag: 'Signature',
    featured: true,
    bestseller: true,
    description:
      'Three layers of moist single-origin cocoa sponge drenched in warm 70% dark chocolate ganache.',
    ingredients: '70% Belgian dark chocolate, cultured butter, organic cocoa, Madagascar vanilla',
    image: '/images/chocolate-fudge-cake.jpg',
    bg: '#EFE0D2',
  },
  {
    id: 'scalloped-ganache-cookie',
    name: 'Scalloped Ganache Cookie',
    category: 'Cookies',
    price: 480,
    weight: 'Box of 4',
    tag: 'Hero Pick',
    featured: true,
    bestseller: true,
    description:
      'Crisp French butter shortbread cookies cradling thick, slow-dripping dark chocolate fudge.',
    ingredients: 'French cultured butter, dark chocolate praline, sea salt, stone-milled flour',
    image: '/images/hero-dessert.png',
    bg: '#310300',
    isCutout: true,
  },
  {
    id: 'sea-salt-brownie-stack',
    name: 'Salted Espresso Brownies',
    category: 'Brownies',
    price: 620,
    weight: 'Box of 6',
    tag: 'Bestseller',
    featured: true,
    bestseller: true,
    description:
      'Dense, crackle-top dark chocolate brownies finished with Maldon sea salt flakes and espresso.',
    ingredients: 'Dark couverture chocolate, Arabica espresso, brown butter, Maldon sea salt',
    image: '/images/brownie-stack.jpg',
    bg: '#FFC69F',
  },
  {
    id: 'velvet-cream-cookie',
    name: 'Midnight Cream-Drip Cookie',
    category: 'Cookies',
    price: 540,
    weight: 'Box of 4',
    tag: 'Bestseller',
    bestseller: true,
    description:
      'Dark cocoa-enrobed sablé cookie bursting with whipped Madagascar vanilla bean cream.',
    ingredients: 'Dutch-processed cocoa, vanilla bean mascarpone, roasted cacao nibs',
    image: '/images/choco-drip-cookie.png',
    bg: '#EFE0D2',
    isCutout: true,
  },
  {
    id: 'golden-wafer-mille',
    name: 'Golden Vanilla Wafer Stack',
    category: 'Pastries',
    price: 580,
    weight: 'Box of 6',
    tag: 'Artisan',
    description:
      'Delicate, shatteringly crisp caramelized wafer sheets layered with whipped sweet cream.',
    ingredients: 'Caramelized puff wafer, sweet cream chantilly, toasted almond dust',
    image: '/images/wafer-pastry.png',
    bg: '#FFC69F',
    isCutout: true,
  },
  {
    id: 'paris-atelier-assortment',
    name: 'Patisserie Tasting Box',
    category: 'Special Desserts',
    price: 1150,
    weight: '8 Pieces',
    tag: 'Chef Curated',
    featured: true,
    bestseller: true,
    description:
      'Glazed chocolate eclairs, ganache tartlets, and vanilla bean shortbread sandwiches in one box.',
    ingredients: 'Assorted choux, dark ganache, hazelnut praline, French butter shortbread',
    image: '/images/pastry-assortment.jpg',
    bg: '#EFE0D2',
  },
  {
    id: 'ivory-ganache-celebration',
    name: 'Ivory & Ganache Tier Cake',
    category: 'Cakes',
    price: 3200,
    weight: '2.5 kg',
    tag: 'Celebration',
    bestseller: true,
    description:
      'Two-tier Swiss meringue buttercream cake crowned with a dramatic dark chocolate drip.',
    ingredients: 'Swiss meringue buttercream, Belgian chocolate ganache, vanilla bean sponge',
    image: '/images/celebration-cake.jpg',
    bg: '#EFE0D2',
  },
  {
    id: 'hazelnut-praline-brownie',
    name: 'Roasted Hazelnut Fudge Bar',
    category: 'Brownies',
    price: 680,
    weight: 'Box of 6',
    tag: 'Small Batch',
    description:
      'Piedmont hazelnut praline swirled into our signature 70% dark chocolate brownie batter.',
    ingredients: 'Roasted hazelnuts, 70% dark chocolate, caramelized sugar, cultured butter',
    image: '/images/brownie-stack.jpg',
    bg: '#EFE0D2',
  },
  {
    id: 'salted-caramel-cupcakes',
    name: 'Velvet Ganache Cupcakes',
    category: 'Cupcakes',
    price: 520,
    weight: 'Box of 6',
    tag: 'Fresh Daily',
    description:
      'Feather-light dark cocoa cupcakes cored with salted caramel and topped with swirled ganache.',
    ingredients: 'Valrhona cocoa, house-cooked salted caramel, whipped chocolate buttercream',
    image: '/images/chocolate-fudge-cake.jpg',
    bg: '#FFC69F',
  },
  {
    id: 'espresso-chantilly-cupcakes',
    name: 'Vanilla Bean & Choco Cupcakes',
    category: 'Cupcakes',
    price: 490,
    weight: 'Box of 6',
    tag: 'House Favorite',
    description:
      'Madagascar vanilla sponge crowned with silky chocolate-espresso frosting and cocoa nibs.',
    ingredients: 'Madagascar vanilla, espresso buttercream, dark chocolate shavings',
    image: '/images/pastry-assortment.jpg',
    bg: '#EFE0D2',
  },
  {
    id: 'choux-ganache-pastries',
    name: 'Dark Chocolate Eclair Duo',
    category: 'Pastries',
    price: 420,
    weight: 'Box of 4',
    tag: 'Oven Fresh',
    description:
      'Crisp choux pastry piped with silky chocolate diplomat cream and dipped in mirror glaze.',
    ingredients: 'Choux pastry, chocolate diplomat cream, dark mirror glaze',
    image: '/images/wafer-pastry.jpg',
    bg: '#EFE0D2',
  },
  {
    id: 'signature-dessert-hamper',
    name: "Seri's Grand Dessert Hamper",
    category: 'Special Desserts',
    price: 1890,
    weight: '12 Pieces',
    tag: 'Gift Edition',
    description:
      'Our celebratory tasting chest combining fudge brownies, scalloped cookies, and artisan wafers.',
    ingredients: 'Assorted brownies, ganache cookies, caramelized wafers, gold-leaf truffles',
    image: '/images/choco-drip-cookie.jpg',
    bg: '#FFC69F',
  },
];

export const SIGNATURE_CAKE_VARIETIES = [
  {
    id: 'belgian-fudge-cake',
    name: 'Belgian 70% Dark Fudge',
    weight: '1 kg / 2 kg',
    price: 1450,
    notes: 'Rich single-origin cocoa sponge layered with warm satin ganache.',
  },
  {
    id: 'ivory-ganache-celebration',
    name: 'Ivory Vanilla & Chocolate Drip',
    weight: '2.5 kg Two-Tier',
    price: 3200,
    notes: 'Silky Swiss meringue buttercream paired with dark chocolate drip.',
  },
  {
    id: 'hazelnut-praline-torte',
    name: 'Roasted Hazelnut Praline Torte',
    weight: '1.5 kg',
    price: 1950,
    notes: 'Crisp hazelnut feuilletine crunch folded into velvety chocolate mousse.',
  },
  {
    id: 'caramel-espresso-velvet',
    name: 'Salted Caramel & Espresso Sponge',
    weight: '1 kg',
    price: 1550,
    notes: 'Brown-butter sponge balanced with slow-simmered sea salt caramel.',
  },
];

export const CUSTOM_OCCASIONS = [
  {
    id: 'birthday',
    title: 'Birthday Cakes',
    subtitle: 'Playful, decadent & personalized',
    detail: 'Layered fudge, custom plaques, and bold chocolate artistry tailored to every age.',
  },
  {
    id: 'anniversary',
    title: 'Anniversary Cakes',
    subtitle: 'Intimate elegance in every slice',
    detail: 'Refined ivory buttercream, gold-leaf accents, and rich Belgian ganache pairings.',
  },
  {
    id: 'wedding',
    title: 'Wedding Cakes',
    subtitle: 'Multi-tier architectural centerpieces',
    detail: 'Bespoke tasting consultations and sculpted tiers crafted for unforgettable receptions.',
  },
  {
    id: 'celebration',
    title: 'Celebration Cakes',
    subtitle: 'Milestones, showers & gatherings',
    detail: 'Designed for graduations, engagements, and family feasts—baked fresh to order.',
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
