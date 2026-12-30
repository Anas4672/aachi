export type MenuCategoryId =
  | 'all'
  | 'starters'
  | 'signature-meals'
  | 'biryani-rice'
  | 'grill-tandoori'
  | 'shawarma-wraps'
  | 'tiffin-parotta'
  | 'beverages'
  | 'desserts';

export type DietaryType = 'veg' | 'non-veg' | 'egg';

export type SpiceLevel = 'mild' | 'medium' | 'spicy';

export type ImageKey =
  | 'hero-biryani'
  | 'banana-leaf-meals'
  | 'grill-chicken'
  | 'chicken-tikka'
  | 'chicken-shawarma'
  | 'chicken-65'
  | 'parotta-salna'
  | 'idli-dosa-tiffin'
  | 'south-indian-beverages'
  | 'south-indian-tea';

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  tamilLabel?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  tamilName?: string;
  category: Exclude<MenuCategoryId, 'all'>;
  description: string;
  /** Price in INR; provisional demo value until owner confirms current menu card */
  priceInr: number;
  priceUnit?: string;
  isDemoPrice: boolean;
  isConfirmedDish: boolean;
  dietary: DietaryType;
  spiceLevel?: SpiceLevel;
  allergenNote?: string;
  imageKey: ImageKey;
  imageAlt: string;
  featured?: boolean;
  sourceHint: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: 'all', label: 'All Items', tamilLabel: 'அனைத்தும்' },
  { id: 'signature-meals', label: 'Signature Meals', tamilLabel: 'சாப்பாடு' },
  { id: 'biryani-rice', label: 'Biryani & Rice', tamilLabel: 'பிரியாணி' },
  { id: 'grill-tandoori', label: 'Grill & Tandoori', tamilLabel: 'கிரில் & தந்தூரி' },
  { id: 'shawarma-wraps', label: 'Shawarma & Wraps', tamilLabel: 'ஷவர்மா' },
  { id: 'starters', label: 'Starters & Chukka', tamilLabel: 'ஸ்டார்ட்டர்ஸ்' },
  { id: 'tiffin-parotta', label: 'Tiffin & Parotta', tamilLabel: 'டிபன் & பரோட்டா' },
  { id: 'beverages', label: 'Coffee & Tea', tamilLabel: 'காபி & டீ' },
  { id: 'desserts', label: 'Desserts', tamilLabel: 'இனிப்பு' },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'chicken-biryani',
    name: 'Chicken Biryani',
    tamilName: 'சிக்கன் பிரியாணி',
    category: 'biryani-rice',
    description:
      'Aromatic Tamil Nadu style spiced rice layered with tender chicken, served with raita and brinjal gravy or salna.',
    priceInr: 150,
    isDemoPrice: true,
    isConfirmedDish: true,
    dietary: 'non-veg',
    spiceLevel: 'medium',
    imageKey: 'hero-biryani',
    imageAlt:
      'South Indian style chicken biryani served in a traditional bowl with boiled egg and raita',
    featured: true,
    sourceHint: 'Shown on signboard ("பிரியாணி")',
  },
  {
    id: 'banana-leaf-meals',
    name: 'Traditional Veg Meals',
    tamilName: 'சைவ சாப்பாடு',
    category: 'signature-meals',
    description:
      'Wholesome banana-leaf lunch with steamed rice, sambar, kara kuzhambu, rasam, seasonal poriyal, kootu, curd, and appalam.',
    priceInr: 110,
    isDemoPrice: true,
    isConfirmedDish: true,
    dietary: 'veg',
    spiceLevel: 'mild',
    allergenNote: 'Includes dairy (curd/ghee)',
    imageKey: 'banana-leaf-meals',
    imageAlt:
      'Traditional Tamil Nadu vegetarian meals served on a fresh green banana leaf',
    featured: true,
    sourceHint: 'Shown on signboard ("சைவம் / சாப்பாடு") and customer reviews praising Kara Kuzhambu',
  },
  {
    id: 'grill-chicken',
    name: 'Grill Chicken',
    tamilName: 'கிரில் சிக்கன்',
    category: 'grill-tandoori',
    description:
      'Flame-roasted chicken marinated in house spices with crisp charred skin, served with lime wedges and sliced onions.',
    priceInr: 190,
    priceUnit: 'Half (Demo)',
    isDemoPrice: true,
    isConfirmedDish: true,
    dietary: 'non-veg',
    spiceLevel: 'medium',
    imageKey: 'grill-chicken',
    imageAlt:
      'Flame-grilled spiced chicken with char marks served with fresh lime wedges',
    featured: true,
    sourceHint: 'Listed on signboard ("Aachi Hot King: Grill - Chicken")',
  },
  {
    id: 'chicken-tikka',
    name: 'Chicken Tikka',
    tamilName: 'சிக்கன் டிக்கா',
    category: 'grill-tandoori',
    description:
      'Boneless chicken chunks marinated in spiced yoghurt and roasted smoky over high heat with lime wedges.',
    priceInr: 160,
    isDemoPrice: true,
    isConfirmedDish: true,
    dietary: 'non-veg',
    spiceLevel: 'medium',
    allergenNote: 'Contains dairy (yoghurt marinade)',
    imageKey: 'chicken-tikka',
    imageAlt:
      'Smoky roasted chicken tikka pieces garnished with coriander and lemon wedges',
    sourceHint: 'Listed on signboard ("Aachi Hot King: Chicken - Tikka")',
  },
  {
    id: 'tandoori-chicken',
    name: 'Tandoori Chicken',
    tamilName: 'தந்தூரி சிக்கன்',
    category: 'grill-tandoori',
    description:
      'Classic bone-in chicken infused with ginger, garlic, and roasted red chilli spices for a smoky finish.',
    priceInr: 190,
    priceUnit: 'Half (Demo)',
    isDemoPrice: true,
    isConfirmedDish: true,
    dietary: 'non-veg',
    spiceLevel: 'medium',
    allergenNote: 'Contains dairy (yoghurt marinade)',
    imageKey: 'grill-chicken',
    imageAlt:
      'Spiced tandoori roasted chicken platter with herb garnish and lime',
    sourceHint: 'Listed on signboard ("Aachi Hot King: Tandoori - Chicken")',
  },
  {
    id: 'chicken-shawarma',
    name: 'Chicken Shawarma',
    tamilName: 'சிக்கன் ஷவர்மா',
    category: 'shawarma-wraps',
    description:
      'Warm toasted flatbread rolled with rotisserie-shaved spiced chicken, crisp veggies, and creamy garlic sauce.',
    priceInr: 100,
    isDemoPrice: true,
    isConfirmedDish: true,
    dietary: 'non-veg',
    spiceLevel: 'mild',
    allergenNote: 'Contains wheat gluten & egg/garlic mayo',
    imageKey: 'chicken-shawarma',
    imageAlt:
      'Sliced chicken shawarma wrap stuffed with spiced shredded chicken and garlic sauce',
    featured: true,
    sourceHint: 'Listed on signboard ("Aachi Hot King: Chicken - Shawarma")',
  },
  {
    id: 'chicken-65',
    name: 'Chicken 65',
    tamilName: 'சிக்கன் 65',
    category: 'starters',
    description:
      'Crispy, fiery South Indian deep-fried chicken tossed with fragrant curry leaves and green chillies.',
    priceInr: 130,
    isDemoPrice: true,
    isConfirmedDish: true,
    dietary: 'non-veg',
    spiceLevel: 'spicy',
    imageKey: 'chicken-65',
    imageAlt:
      'Crispy Tamil Nadu style Chicken 65 garnished with green chillies and curry leaves',
    featured: true,
    sourceHint: 'Repeatedly praised in supplied customer review snapshots',
  },
  {
    id: 'mutton-chukka',
    name: 'Mutton Chukka',
    tamilName: 'மட்டன் சுக்கா',
    category: 'starters',
    description:
      'Slow-roasted tender mutton tossed with freshly cracked black pepper, shallots, and curry leaves.',
    priceInr: 180,
    isDemoPrice: true,
    isConfirmedDish: false,
    dietary: 'non-veg',
    spiceLevel: 'spicy',
    imageKey: 'parotta-salna',
    imageAlt:
      'Pepper-roasted Tamil Nadu mutton chukka served alongside flaky parotta and salna',
    sourceHint: 'Mentioned in customer review snapshot — confirm current availability & price',
  },
  {
    id: 'parotta-salna',
    name: 'Parotta with Salna',
    tamilName: 'பரோட்டா & சால்னா',
    category: 'tiffin-parotta',
    description:
      'Flaky, hand-stretched layered parottas served hot with rich, aromatic Tamil Nadu style salna gravy.',
    priceInr: 60,
    priceUnit: '2 Pcs (Demo)',
    isDemoPrice: true,
    isConfirmedDish: true,
    dietary: 'non-veg',
    spiceLevel: 'medium',
    allergenNote: 'Contains refined wheat flour (maida); veg kurma option available',
    imageKey: 'parotta-salna',
    imageAlt:
      'Flaky layered Tamil Nadu parotta on a banana leaf with rich salna gravy',
    featured: true,
    sourceHint: 'Shown on signboard and praised in customer review snapshots',
  },
  {
    id: 'idli-dosa-tiffin',
    name: 'Idli & Masala Dosa Tiffin',
    tamilName: 'இட்லி & தோசை டிபன்',
    category: 'tiffin-parotta',
    description:
      'Soft steamed idlis and crisp golden dosas served with coconut chutney, tomato kara chutney, and piping-hot sambar.',
    priceInr: 70,
    isDemoPrice: true,
    isConfirmedDish: true,
    dietary: 'veg',
    spiceLevel: 'mild',
    imageKey: 'idli-dosa-tiffin',
    imageAlt:
      'Golden masala dosa and soft idlis served on a banana leaf with chutneys and sambar',
    sourceHint: 'Signboard specifies "டிபன்" (Tiffin)',
  },
  {
    id: 'chicken-fried-rice',
    name: 'Chicken Fried Rice',
    tamilName: 'சிக்கன் ஃபிரைட் ரைஸ்',
    category: 'biryani-rice',
    description:
      'Wok-tossed long-grain rice with diced chicken, egg, cabbage, spring onions, and cracked black pepper.',
    priceInr: 130,
    isDemoPrice: true,
    isConfirmedDish: false,
    dietary: 'non-veg',
    spiceLevel: 'medium',
    allergenNote: 'Contains egg and soy sauce',
    imageKey: 'hero-biryani',
    imageAlt:
      'Aromatic rice dish garnished with fresh herbs served in a traditional bowl',
    sourceHint: 'Signboard lists "பாஸ்ட்புட் & Chinese" and review mentions fried rice — confirm price',
  },
  {
    id: 'south-indian-filter-coffee',
    name: 'South Indian Filter Coffee',
    tamilName: 'பில்டர் காபி',
    category: 'beverages',
    description:
      'Authentic freshly brewed decoction degree coffee whipped frothy with hot farm milk and served in classic davara tumblers.',
    priceInr: 25,
    isDemoPrice: true,
    isConfirmedDish: true,
    dietary: 'veg',
    allergenNote: 'Contains dairy milk',
    imageKey: 'south-indian-beverages',
    imageAlt:
      'Frothy South Indian degree filter coffee served in stainless steel davara tumbler sets',
    featured: true,
    sourceHint: 'Confirmed by owner — restaurant serves South Indian coffee and tea',
  },
  {
    id: 'south-indian-tea',
    name: 'South Indian Hot Tea',
    tamilName: 'சுடச்சுட டீ',
    category: 'beverages',
    description:
      'Strong, aromatic South Indian milk tea brewed fresh with tea dust and sugar—ideal alongside morning tiffin or evening snacks.',
    priceInr: 20,
    isDemoPrice: true,
    isConfirmedDish: true,
    dietary: 'veg',
    allergenNote: 'Contains dairy milk',
    imageKey: 'south-indian-tea',
    imageAlt:
      'Steaming hot frothy South Indian milk tea in a glass tumbler on a steel saucer',
    sourceHint: 'Confirmed by owner — restaurant serves South Indian coffee and tea',
  },
];
