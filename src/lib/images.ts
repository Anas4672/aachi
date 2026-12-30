import type { ImageKey } from '../data/menu';

export interface ImageAssetMeta {
  webpSrc: string;
  fallbackSrc: string;
  width: number;
  height: number;
  aspectClass: string;
  label: string;
}

export type ExtendedImageKey = ImageKey | 'murugan-logo';

/**
 * Maps each dish, gallery, and brand emblem key to optimized WebP + JPEG assets inside /public/images/.
 */
export const IMAGE_ASSETS: Record<ExtendedImageKey, ImageAssetMeta> = {
  'hero-biryani': {
    webpSrc: '/images/hero-biryani.webp',
    fallbackSrc: '/images/hero-biryani.jpg',
    width: 1408,
    height: 792,
    aspectClass: 'aspect-[16/9]',
    label: 'Chicken Biryani',
  },
  'banana-leaf-meals': {
    webpSrc: '/images/banana-leaf-meals.webp',
    fallbackSrc: '/images/banana-leaf-meals.jpg',
    width: 1200,
    height: 900,
    aspectClass: 'aspect-[4/3]',
    label: 'Banana Leaf Meals',
  },
  'grill-chicken': {
    webpSrc: '/images/grill-chicken.webp',
    fallbackSrc: '/images/grill-chicken.jpg',
    width: 1200,
    height: 900,
    aspectClass: 'aspect-[4/3]',
    label: 'Grill Chicken',
  },
  'chicken-tikka': {
    webpSrc: '/images/chicken-tikka.webp',
    fallbackSrc: '/images/chicken-tikka.jpg',
    width: 1200,
    height: 900,
    aspectClass: 'aspect-[4/3]',
    label: 'Chicken Tikka',
  },
  'chicken-shawarma': {
    webpSrc: '/images/chicken-shawarma.webp',
    fallbackSrc: '/images/chicken-shawarma.jpg',
    width: 1200,
    height: 900,
    aspectClass: 'aspect-[4/3]',
    label: 'Chicken Shawarma',
  },
  'chicken-65': {
    webpSrc: '/images/chicken-65.webp',
    fallbackSrc: '/images/chicken-65.jpg',
    width: 1200,
    height: 900,
    aspectClass: 'aspect-[4/3]',
    label: 'Chicken 65',
  },
  'parotta-salna': {
    webpSrc: '/images/parotta-salna.webp',
    fallbackSrc: '/images/parotta-salna.jpg',
    width: 1200,
    height: 900,
    aspectClass: 'aspect-[4/3]',
    label: 'Parotta & Salna',
  },
  'idli-dosa-tiffin': {
    webpSrc: '/images/idli-dosa-tiffin.webp',
    fallbackSrc: '/images/idli-dosa-tiffin.jpg',
    width: 1200,
    height: 900,
    aspectClass: 'aspect-[4/3]',
    label: 'Idli & Masala Dosa',
  },
  'south-indian-beverages': {
    webpSrc: '/images/south-indian-beverages.webp',
    fallbackSrc: '/images/south-indian-beverages.jpg',
    width: 1200,
    height: 900,
    aspectClass: 'aspect-[4/3]',
    label: 'South Indian Filter Coffee',
  },
  'south-indian-tea': {
    webpSrc: '/images/south-indian-tea.webp',
    fallbackSrc: '/images/south-indian-tea.jpg',
    width: 1200,
    height: 900,
    aspectClass: 'aspect-[4/3]',
    label: 'South Indian Hot Tea',
  },
  'murugan-logo': {
    webpSrc: '/images/murugan-logo.webp',
    fallbackSrc: '/images/murugan-logo.jpg',
    width: 256,
    height: 256,
    aspectClass: 'aspect-square',
    label: 'Sri Murugan Emblem',
  },
};
