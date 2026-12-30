export interface OpeningHourEntry {
  day: string;
  hours: string;
  verified: boolean;
}

export interface TrustBadgeItem {
  id: string;
  label: string;
  tamilLabel?: string;
  icon: 'flame' | 'utensils' | 'leaf' | 'drumstick' | 'shield' | 'sparkles';
  confirmed: boolean;
  note?: string;
}

export interface SocialLink {
  platform: 'Instagram' | 'Facebook' | 'YouTube';
  url: string;
  verified: boolean;
}

export interface RestaurantConfig {
  /** Official English brand name shown in the header and metadata */
  name: string;
  /** Official Tamil name from the restaurant signboard */
  tamilName: string;
  /** Secondary grill/hot-kitchen sub-brand printed on the signboard */
  subBrandName: string;
  /** Tamil tagline printed on the signboard */
  tamilTagline: string;
  /** Short English subtitle */
  tagline: string;
  /** Confirmation status for public launch checklist */
  isDraftDemo: boolean;
  /** Cuisine descriptors */
  cuisines: string[];
  /** Service highlights confirmed by signboard or listing */
  serviceHighlights: string[];
  /** Provisional price indication from Google listing */
  priceRangeIndication: string;
  priceRangeVerified: boolean;
  /** Contact details */
  phone: {
    display: string;
    e164: string;
    /** Additional numbers visible on signboard; confirm active line with owner */
    signboardAlternatesNote: string;
    verified: boolean;
  };
  whatsapp: {
    /** Digits only with country code, e.g. 917448693825 */
    numberE164Digits: string;
    defaultMessage: string;
    verified: boolean;
  };
  address: {
    plusCode: string;
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    fullFormatted: string;
  };
  maps: {
    directionsUrl: string;
    /** Optional verified Google Maps embed URL from env or owner */
    embedUrl: string;
    /** Fallback query URL for click-to-load lightweight map */
    lightweightEmbedQueryUrl: string;
    verified: boolean;
  };
  hours: {
    summary: string;
    closingNote: string;
    schedule: OpeningHourEntry[];
    verified: boolean;
  };
  trustBadges: TrustBadgeItem[];
  socialLinks: SocialLink[];
  hero: {
    eyebrow: string;
    headline: string;
    description: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
  };
  story: {
    title: string;
    subtitle: string;
    paragraphs: string[];
    cateringTamilNotice: string;
    cateringEnglishNotice: string;
    placeholderNotice: string;
  };
  seo: {
    canonicalBaseUrl: string;
    title: string;
    description: string;
  };
}

const envEmbedUrl = import.meta.env.VITE_GOOGLE_MAPS_EMBED_URL?.trim() || '';
const envSiteUrl =
  import.meta.env.VITE_SITE_URL?.trim().replace(/\/+$/, '') ||
  'https://your-domain.example.com';

export const restaurant: RestaurantConfig = {
  name: 'Aachi Mess',
  tamilName: 'ஆச்சி மெஸ்',
  subBrandName: 'Aachi Hot King',
  tamilTagline: 'உயர்தர அசைவம் & சைவம் · டிபன், சாப்பாடு, பிரியாணி & பாஸ்ட்புட்',
  tagline: 'Veg & Non-Veg · Tiffin, Meals, Biryani & Grill',
  isDraftDemo: true,
  cuisines: [
    'South Indian',
    'Tamil Nadu Mess',
    'Biryani',
    'Grill & Tandoori',
    'Fast Food',
  ],
  serviceHighlights: [
    'A/c Dining Available',
    'Dine-in & Takeaway',
    'Pre-order Party Cooking',
  ],
  priceRangeIndication: '₹1–₹200 per person (listing indication — confirm with owner)',
  priceRangeVerified: false,
  phone: {
    display: '074486 93825',
    e164: '+917448693825',
    signboardAlternatesNote:
      'Older numbers also appear on the signboard; confirm the primary active phone & WhatsApp number with the owner.',
    verified: false,
  },
  whatsapp: {
    numberE164Digits: '917448693825',
    defaultMessage:
      "Hello Aachi Mess! I would like to know today's menu and prices.",
    verified: false,
  },
  address: {
    plusCode: 'JVMF+9G5',
    street: 'Salem Main Road',
    city: 'Chinnasalem',
    state: 'Tamil Nadu',
    postalCode: '606201',
    country: 'India',
    fullFormatted:
      'JVMF+9G5, Salem Main Rd, Chinnasalem, Tamil Nadu 606201, India',
  },
  maps: {
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Aachi+Mess+Salem+Main+Rd+Chinnasalem+Tamil+Nadu+606201',
    embedUrl: envEmbedUrl,
    lightweightEmbedQueryUrl:
      'https://maps.google.com/maps?q=Aachi%20Mess%20Salem%20Main%20Rd%20Chinnasalem%20Tamil%20Nadu%20606201&t=&z=16&ie=UTF8&iwloc=&output=embed',
    verified: false,
  },
  hours: {
    summary: 'Closes 10:30 PM (opening time to be confirmed)',
    closingNote:
      'Listed closing time is 10:30 PM. Opening hours and daily break timings must be confirmed with the owner before publishing.',
    schedule: [
      {
        day: 'Monday – Sunday',
        hours: 'Opening time TBC · Closes 10:30 PM (provisional)',
        verified: false,
      },
    ],
    verified: false,
  },
  trustBadges: [
    {
      id: 'tamil-flavours',
      label: 'Tamil Nadu Flavours',
      tamilLabel: 'தமிழ்நாடு சுவை',
      icon: 'sparkles',
      confirmed: true,
    },
    {
      id: 'veg-nonveg',
      label: 'Veg & Non-Veg',
      tamilLabel: 'சைவம் & அசைவம்',
      icon: 'utensils',
      confirmed: true,
    },
    {
      id: 'chicken-specials',
      label: 'Grill, BBQ & Biryani',
      tamilLabel: 'பிரியாணி & கிரில்',
      icon: 'drumstick',
      confirmed: true,
    },
    {
      id: 'fresh-tiffin',
      label: 'Tiffin & Banana Leaf Meals',
      tamilLabel: 'டிபன் & சாப்பாடு',
      icon: 'leaf',
      confirmed: true,
    },
    {
      id: 'ac-dining',
      label: 'A/c Dining Space',
      icon: 'flame',
      confirmed: true,
    },
    {
      // Signboard shows a Halal emblem on the top left; keep hidden until owner confirms current certification/status.
      id: 'halal-status',
      label: 'Halal Certified',
      icon: 'shield',
      confirmed: false,
      note: 'Enable only after owner confirms halal status and applicable certification.',
    },
  ],
  socialLinks: [
    // Add verified social profile URLs here and set verified: true
  ],
  hero: {
    eyebrow: 'Salem Main Road, Chinnasalem · ஆச்சி மெஸ் A/c',
    headline: 'Authentic Flavours. Timeless Tamil Tradition.',
    description:
      'From morning tiffin and hearty banana-leaf meals to smoky grill chicken, shawarma, and aromatic biryani—freshly served on Salem Main Road, Chinnasalem.',
    primaryCtaLabel: 'Explore Menu',
    secondaryCtaLabel: 'Get Directions',
  },
  story: {
    title: 'Rooted in Tamil Nadu Hospitality',
    subtitle: 'Our Story (Draft Copy — Awaiting Owner Details)',
    paragraphs: [
      'Positioned along Salem Main Road in Chinnasalem, Aachi Mess brings together the comfort of a traditional Tamil Nadu mess—warm steamed meals, rich kulambu, flaky parotta, and tiffin favourites—alongside freshly grilled chicken, tikka, tandoori, and shawarma from our Aachi Hot King counter.',
      'This story section is prepared as draft copy for the owner to review. Before going live, we will update it with the restaurant’s authentic founding story, kitchen specialties, and family hospitality values.',
    ],
    cateringTamilNotice:
      'ஆர்டரின் பேரில் உணவு வகைகள் சிறந்த முறையில் சமைத்து தரப்படும்',
    cateringEnglishNotice:
      'Bulk & party orders are freshly prepared on advance request (confirm minimum order size & lead time with the owner).',
    placeholderNotice:
      'Draft heritage copy — do not publish as final brand history until confirmed by the restaurant owner.',
  },
  seo: {
    canonicalBaseUrl: envSiteUrl,
    title:
      'Aachi Mess (Veg & Non-Veg) | South Indian Meals, Biryani & Grill in Chinnasalem',
    description:
      'Visit Aachi Mess on Salem Main Road, Chinnasalem for authentic Tamil Nadu meals, tiffin, chicken biryani, Chicken 65, parotta, grill chicken, tikka, and shawarma.',
  },
};
