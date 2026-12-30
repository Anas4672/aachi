import type { ImageKey } from '../data/menu';

export interface ImageAssetMeta {
  webpSrc: string;
  webp800?: string;
  webp480?: string;
  fallbackSrc: string;
  width: number;
  height: number;
  aspectClass: string;
  label: string;
}

export type ExtendedImageKey = ImageKey | 'murugan-logo';

export const IMAGE_ASSETS: Record<ExtendedImageKey, ImageAssetMeta> = {
  'hero-biryani': {
    webpSrc: '/images/hero-biryani.webp',
    webp800: '/images/hero-biryani-800.webp',
    webp480: '/images/hero-biryani-480.webp',
    fallbackSrc: '/images/hero-biryani.jpg',
    width: 1280,
    height: 720,
    aspectClass: 'aspect-[16/9]',
    label: 'Chicken Biryani',
  },
  'banana-leaf-meals': {
    webpSrc: '/images/banana-leaf-meals.webp',
    webp800: '/images/banana-leaf-meals-800.webp',
    webp480: '/images/banana-leaf-meals-480.webp',
    fallbackSrc: '/images/banana-leaf-meals.jpg',
    width: 1080,
    height: 810,
    aspectClass: 'aspect-[4/3]',
    label: 'Banana Leaf Meals',
  },
  'grill-chicken': {
    webpSrc: '/images/grill-chicken.webp',
    webp800: '/images/grill-chicken-800.webp',
    webp480: '/images/grill-chicken-480.webp',
    fallbackSrc: '/images/grill-chicken.jpg',
    width: 1080,
    height: 810,
    aspectClass: 'aspect-[4/3]',
    label: 'Grill Chicken',
  },
  'chicken-tikka': {
    webpSrc: '/images/chicken-tikka.webp',
    webp800: '/images/chicken-tikka-800.webp',
    webp480: '/images/chicken-tikka-480.webp',
    fallbackSrc: '/images/chicken-tikka.jpg',
    width: 1080,
    height: 810,
    aspectClass: 'aspect-[4/3]',
    label: 'Chicken Tikka',
  },
  'chicken-65': {
    webpSrc: '/images/chicken-65.webp',
    webp800: '/images/chicken-65-800.webp',
    webp480: '/images/chicken-65-480.webp',
    fallbackSrc: '/images/chicken-65.jpg',
    width: 1080,
    height: 810,
    aspectClass: 'aspect-[4/3]',
    label: 'Chicken 65',
  },
  'parotta-salna': {
    webpSrc: '/images/parotta-salna.webp',
    webp800: '/images/parotta-salna-800.webp',
    webp480: '/images/parotta-salna-480.webp',
    fallbackSrc: '/images/parotta-salna.jpg',
    width: 1080,
    height: 810,
    aspectClass: 'aspect-[4/3]',
    label: 'Parotta & Salna',
  },
  'idli-dosa-tiffin': {
    webpSrc: '/images/idli-dosa-tiffin.webp',
    webp800: '/images/idli-dosa-tiffin-800.webp',
    webp480: '/images/idli-dosa-tiffin-480.webp',
    fallbackSrc: '/images/idli-dosa-tiffin.jpg',
    width: 1080,
    height: 810,
    aspectClass: 'aspect-[4/3]',
    label: 'Idli & Masala Dosa',
  },
  'murugan-logo': {
    webpSrc: '/images/murugan-logo.webp',
    fallbackSrc: '/images/murugan-logo.jpg',
    width: 96,
    height: 96,
    aspectClass: 'aspect-square',
    label: 'Sri Murugan Emblem',
  },
};
