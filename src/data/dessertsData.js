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
    tag: 'Signature',
    description:
      'Three layers of moist single-origin cocoa sponge drenched in warm 70% dark chocolate ganache.',
    ingredients: '70% Belgian dark chocolate, cultured butter, organic cocoa, Madagascar vanilla',
    image: '/images/chocolate-fudge-cake.jpg',
    bg: '#EFE0D2',
  },
  {
    id: 'ivory-ganache-celebration',
    name: 'Ivory & Ganache Tier Cake',
    category: 'Cakes',
    price: 3200,
    weight: '2.5 kg',
    tag: 'Celebration',
    description:
      'Two-tier Swiss meringue buttercream cake crowned with a dramatic dark chocolate drip.',
    ingredients: 'Swiss meringue buttercream, Belgian chocolate ganache, vanilla bean sponge',
    image: '/images/celebration-cake.jpg',
    bg: '#EFE0D2',
  },
  {
    id: 'sea-salt-brownie-stack',
    name: 'Salted Espresso Brownies',
    category: 'Brownies',
    price: 620,
    weight: 'Box of 6',
    tag: 'Bestseller',
    description:
      'Dense, crackle-top dark chocolate brownies finished with Maldon sea salt flakes and espresso.',
    ingredients: 'Dark couverture chocolate, Arabica espresso, brown butter, Maldon sea salt',
    image: '/images/brownie-stack.jpg',
    bg: '#FFC69F',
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
    id: 'classic-espresso-tiramisu',
    name: 'Classic Espresso Tiramisu',
    category: 'Tiramisu',
    price: 450,
    weight: '250 g Tub',
    tag: 'House Favorite',
    description:
      'Savoiardi ladyfingers soaked in freshly pulled Arabica espresso, layered with whipped mascarpone and cocoa.',
    ingredients: 'Mascarpone cheese, freshly brewed espresso, ladyfingers, Dutch cocoa',
    image: '/images/pastry-assortment.jpg',
    bg: '#EFE0D2',
  },
  {
    id: 'belgian-mocha-tiramisu',
    name: 'Belgian Chocolate Tiramisu',
    category: 'Tiramisu',
    price: 520,
    weight: '250 g Tub',
    tag: 'Chef Special',
    description:
      'Velvety dark-chocolate mascarpone mousse layered over coffee-kissed sponge and cocoa nibs.',
    ingredients: 'Mascarpone, 70% dark chocolate, Arabica roast, toasted cacao nibs',
    image: '/images/chocolate-fudge-cake.jpg',
    bg: '#FFC69F',
  },
  {
    id: 'scalloped-ganache-cookie',
    name: 'Scalloped Ganache Cookie',
    category: 'Cookies',
    price: 480,
    weight: 'Box of 4',
    tag: 'Hero Pick',
    description:
      'Crisp French butter shortbread cookies cradling thick, slow-dripping dark chocolate fudge.',
    ingredients: 'French cultured butter, dark chocolate praline, sea salt, stone-milled flour',
    image: '/images/hero-dessert.png',
    bg: '#310300',
    isCutout: true,
  },
  {
    id: 'velvet-cream-cookie',
    name: 'Midnight Cream-Drip Cookie',
    category: 'Cookies',
    price: 540,
    weight: 'Box of 4',
    tag: 'Bestseller',
    description:
      'Dark cocoa-enrobed sablé cookie bursting with whipped Madagascar vanilla bean cream.',
    ingredients: 'Dutch-processed cocoa, vanilla bean mascarpone, roasted cacao nibs',
    image: '/images/choco-drip-cookie.png',
    bg: '#EFE0D2',
    isCutout: true,
  },
  {
    id: 'seris-signature-latte',
    name: 'Spanish Velvet Iced Latte',
    category: 'Coffee',
    price: 240,
    weight: '300 ml',
    tag: 'Barista Pick',
    description:
      'Double-shot Malabar Arabica espresso poured over chilled milk and house condensed cream.',
    ingredients: 'Single-estate Arabica espresso, chilled milk, condensed sweet cream',
    image: '/images/choco-drip-cookie.jpg',
    bg: '#EFE0D2',
  },
  {
    id: 'dark-mocha-pour',
    name: 'Belgian Dark Mocha',
    category: 'Coffee',
    price: 260,
    weight: '250 ml',
    tag: 'Hot / Iced',
    description:
      'Rich espresso folded into melted 70% Belgian dark chocolate and steamed velvety milk.',
    ingredients: 'Double espresso, 70% dark chocolate ganache, steamed micro-foam',
    image: '/images/wafer-pastry.jpg',
    bg: '#FFC69F',
  },
  {
    id: 'masala-spiced-chai',
    name: 'Artisan Spiced Chai',
    category: 'Tea',
    price: 160,
    weight: '220 ml',
    tag: 'Fresh Brewed',
    description:
      'Assam loose-leaf black tea simmered with crushed green cardamom, ginger, and cinnamon.',
    ingredients: 'Assam CTC & whole leaf, green cardamom, fresh ginger, Ceylon cinnamon',
    image: '/images/wafer-pastry.png',
    bg: '#EFE0D2',
    isCutout: true,
  },
  {
    id: 'peach-rose-iced-tea',
    name: 'Peach & Hibiscus Iced Tea',
    category: 'Tea',
    price: 210,
    weight: '350 ml',
    tag: 'Refreshing',
    description:
      'Cold-brewed botanical hibiscus and Nilgiri tea infused with ripe peach nectar.',
    ingredients: 'Nilgiri black tea, hibiscus petals, peach puree, raw cane syrup',
    image: '/images/pastry-assortment.jpg',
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
