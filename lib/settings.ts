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
  tagline: 'AliExpress Affiliate Hub',
  logoUrl: '',
  hotline: '+1 (800) 928-1420',
  whatsapp: '+1 (800) 928-1420',
  announcement: '🔥 FLASH SALE: 50% OFF TODAY ONLY + FREE US & GLOBAL SHIPPING!',
  email: 'support@shopworld.store',
  address: 'Sheridan, WY 82801, United States',
  footerAbout: 'ShopWorld is a premier global deal discovery platform curating high-quality tech gadgets, smart watches, audio accessories, and home appliances directly from verified AliExpress top-brand suppliers.',
  currency: '$',
  aliexpressTrackingId: '',
  aliexpressPortalUrl: 'https://portals.aliexpress.com',
  shippingStandard: 0,
  shippingExpress: 4.99,
  shippingInsideDhaka: 0,
  shippingOutsideDhaka: 4.99,
  heroSlides: [
    {
      id: 1,
      badge: 'TOP ALIEXPRESS DEALS • UP TO 60% OFF',
      title: 'Smart Gadgets.\nFactory Direct Prices.',
      subtitle: 'Discover trending tech, smart watches, and audio gear with official AliExpress Buyer Protection & worldwide tracked shipping.',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80',
      link: '/shop',
      bgGradient: 'from-[#02718f] via-[#045065] to-[#081621]',
    },
  ],
  headerLinks: [
    { id: 1, title: 'All Deals', url: '/shop' },
    { id: 2, title: 'Smart Watches', url: '/product-category/smart-watch' },
    { id: 3, title: 'Headphones & Audio', url: '/product-category/headphone' },
    { id: 4, title: 'Categories', url: '/categories' },
    { id: 5, title: 'About Us', url: '/about-us' },
    { id: 6, title: 'Support', url: '/support' },
  ],
};

export function getStoreSettings(): StoreSettings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;
  try {
    const saved = localStorage.getItem('shopworld_store_settings');
    if (saved) {
      const parsed = JSON.parse(saved);
      // Clean up old hash anchor links if present
      if (parsed.headerLinks && parsed.headerLinks.some((l: any) => l.url?.startsWith('#'))) {
        parsed.headerLinks = DEFAULT_SETTINGS.headerLinks;
      }
      return { ...DEFAULT_SETTINGS, ...parsed };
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
