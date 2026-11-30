import { Product, Category } from './types';
import { INITIAL_PRODUCTS } from './productsData';

export const CATEGORIES: Category[] = [
  {
    id: 1,
    name: 'Smart Watches',
    slug: 'smart-watch',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=80',
    count: 24,
    subcategories: [
      { id: 11, name: 'Digital Watch', slug: 'digital-watch' },
      { id: 12, name: 'Fitness Band', slug: 'fitness-band' },
      { id: 13, name: 'Luxury Quartz', slug: 'luxury-quartz' }
    ]
  },
  {
    id: 2,
    name: 'Headphones & Audio',
    slug: 'headphone',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=80',
    count: 18,
    subcategories: [
      { id: 21, name: 'TWS Earbuds', slug: 'earphones' },
      { id: 22, name: 'Wireless Headset', slug: 'headphone' },
      { id: 23, name: 'Bluetooth Speaker', slug: 'speaker' }
    ]
  },
  {
    id: 3,
    name: 'Kitchen & Blenders',
    slug: 'blender',
    image: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=500&auto=format&fit=crop&q=80',
    count: 15,
    subcategories: [
      { id: 31, name: 'Portable Juicer', slug: 'portable-juicer' },
      { id: 32, name: 'Air Fryer', slug: 'air-fryer' },
      { id: 33, name: 'Mixer Grinder', slug: 'mixer-grinder' }
    ]
  },
  {
    id: 4,
    name: 'Phones & Accessories',
    slug: 'mobiles',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&auto=format&fit=crop&q=80',
    count: 32,
    subcategories: [
      { id: 41, name: 'Fast Charger', slug: 'fast-charger' },
      { id: 42, name: 'Mobile Stand', slug: 'mobile-stand' },
      { id: 43, name: 'USB-C Cable', slug: 'usb-cable' }
    ]
  },
  {
    id: 5,
    name: 'Cameras & Gadgets',
    slug: 'dslr-camera',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&auto=format&fit=crop&q=80',
    count: 12,
    subcategories: [
      { id: 51, name: 'DSLR Cameras', slug: 'dslr-camera' },
      { id: 52, name: 'Camera Accessories', slug: 'camera-accessories' }
    ]
  },
  {
    id: 6,
    name: 'Home Appliances',
    slug: 'home-appliances',
    image: 'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=500&auto=format&fit=crop&q=80',
    count: 19,
    subcategories: [
      { id: 61, name: 'Refrigerator', slug: 'refrigerator' },
      { id: 62, name: 'Electric Kettle', slug: 'electric-kettle' }
    ]
  }
];

export const PRODUCTS: Product[] = INITIAL_PRODUCTS;

export const HERO_SLIDES = [
  {
    id: 1,
    badge: 'HOT DEAL • LIMITED STOCK',
    title: 'Your next phone.\nRight here.',
    subtitle: 'Premium leather design with 50MP AI camera & 5000mAh battery.',
    ctaText: 'SHOP PHONES',
    link: '/product-category/mobiles',
    bgGradient: 'from-[#02718f] via-[#015870] to-[#081621]',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 2,
    badge: 'UP TO 50% OFF',
    title: 'Turn it up.\nSpend less.',
    subtitle: 'Active noise cancelling wireless headphones with 20h playtime.',
    ctaText: 'EXPLORE AUDIO',
    link: '/product-category/headphone',
    bgGradient: 'from-[#1e293b] via-[#0f172a] to-[#F26E1D]',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 3,
    badge: 'TRENDING GADGET',
    title: 'Fresh starts.\nEasy blends.',
    subtitle: 'Rechargeable portable USB blenders for fresh smoothies anywhere.',
    ctaText: 'ORDER NOW',
    link: '/product-category/blender',
    bgGradient: 'from-[#02718f] via-[#0383a6] to-[#044a5e]',
    image: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=800&auto=format&fit=crop&q=80'
  }
];
