export interface HeroSlide {
  id: number | string;
  badge: string;
  title: string;
  subtitle: string;
  image: string;
  link: string;
  bgGradient: string;
}

export interface NavLink {
  id: number | string;
  title: string;
  url: string;
}

export interface StoreSettings {
  siteName: string;
  tagline: string;
  logoUrl?: string;
  hotline: string;
  whatsapp: string;
  announcement: string;
  email: string;
  address: string;
  footerAbout: string;
  shippingInsideDhaka: number;
  shippingOutsideDhaka: number;
  heroSlides: HeroSlide[];
  headerLinks: NavLink[];
}

export const DEFAULT_SETTINGS: StoreSettings = {
  siteName: 'ShopWorld',
  tagline: 'Premium Shopping',
  logoUrl: '',
  hotline: '+880 1800-000000',
  whatsapp: '+880 1800-000000',
  announcement: 'Cash on Delivery Available Across Bangladesh',
  email: 'support@shopworld.com',
  address: 'Dhaka, Bangladesh',
  footerAbout: 'ShopWorld is a trusted online marketplace. We deliver smart electronics, kitchen appliances, and lifestyle gadgets with lightning-fast delivery and secure checkout.',
  shippingInsideDhaka: 60,
  shippingOutsideDhaka: 100,
  heroSlides: [
    {
      id: 1,
      badge: 'TRENDING GADGET',
      title: 'Fresh starts.\nEasy blends.',
      subtitle: 'Rechargeable portable USB blenders for fresh smoothies anywhere.',
      image: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=800&auto=format&fit=crop&q=80',
      link: '/shop',
      bgGradient: 'from-[#02718f] via-[#045065] to-[#081621]',
    },
    {
      id: 2,
      badge: 'AUDIO ESSENTIALS',
      title: 'Spend less.\nHear more.',
      subtitle: 'Active noise cancelling wireless headphones with 20h playtime.',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
      link: '/shop',
      bgGradient: 'from-[#081621] via-[#112233] to-[#F26E1D]/80',
    },
    {
      id: 3,
      badge: 'SMART LIFESTYLE',
      title: 'Track your health.\nLive better.',
      subtitle: 'Advanced smart watches with heart-rate & biometric sensors.',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80',
      link: '/shop',
      bgGradient: 'from-[#1a3a4b] via-[#02718f] to-[#081621]',
    },
  ],
  headerLinks: [
    { id: 1, title: 'All Deals', url: '/shop' },
    { id: 2, title: 'Smart Watches', url: '/product-category/smart-watch' },
    { id: 3, title: 'Headphones & Audio', url: '/product-category/headphone' },
    { id: 4, title: 'Kitchen & Blenders', url: '/product-category/blender' },
    { id: 5, title: 'Phones & Accessories', url: '/product-category/mobiles' },
    { id: 6, title: 'Cameras & Gadgets', url: '/shop' },
  ],
};

export function getStoreSettings(): StoreSettings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;
  try {
    const saved = localStorage.getItem('shopworld_store_settings');
    if (saved) {
      return { ...DEFAULT_SETTINGS, ...JSON.parse(saved) };
    }
  } catch (e) {
    console.error(e);
  }
  return DEFAULT_SETTINGS;
}

export function saveStoreSettings(settings: StoreSettings) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('shopworld_store_settings', JSON.stringify(settings));
    window.dispatchEvent(new Event('shopworld_settings_updated'));
  } catch (e) {
    console.error(e);
  }
}
