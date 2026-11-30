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
  currency: string;
  aliexpressTrackingId?: string;
  aliexpressPortalUrl?: string;
  shippingStandard?: number;
  shippingExpress?: number;
  shippingInsideDhaka?: number;
  shippingOutsideDhaka?: number;
  heroSlides: HeroSlide[];
  headerLinks: NavLink[];
}

export const DEFAULT_SETTINGS: StoreSettings = {
  siteName: 'ShopWorld',
  tagline: 'PurePurr™ Pet Care',
  logoUrl: '',
  hotline: '+1 (800) 928-1420',
  whatsapp: '+1 (800) 928-1420',
  announcement: '🔥 FLASH SALE: 50% OFF TODAY ONLY + FREE US & GLOBAL SHIPPING!',
  email: 'support@shopworld.store',
  address: 'Sheridan, WY 82801, United States',
  footerAbout: 'ShopWorld brings you PurePurr™ — the #1 viral 3-in-1 steamy pet grooming and de-shedding brush. Trusted by over 45,000+ happy cat and dog owners worldwide.',
  currency: '$',
  aliexpressTrackingId: '',
  aliexpressPortalUrl: '',
  shippingStandard: 0,
  shippingExpress: 4.99,
  shippingInsideDhaka: 0,
  shippingOutsideDhaka: 4.99,
  heroSlides: [
    {
      id: 1,
      badge: 'TIKTOK VIRAL WINNER • 50% OFF',
      title: 'Stress-Free Grooming.\nZero Flying Fur.',
      subtitle: 'The revolutionary 3-in-1 steamy electric mist brush that gently removes loose hair while giving your pet a relaxing spa massage.',
      image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&auto=format&fit=crop&q=80',
      link: '#overview',
      bgGradient: 'from-[#02718f] via-[#045065] to-[#081621]',
    },
  ],
  headerLinks: [
    { id: 1, title: 'Overview', url: '#overview' },
    { id: 2, title: 'Features', url: '#features' },
    { id: 3, title: 'How It Works', url: '#how-it-works' },
    { id: 4, title: 'Customer Reviews', url: '#reviews' },
    { id: 5, title: 'FAQ', url: '#faq' },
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
