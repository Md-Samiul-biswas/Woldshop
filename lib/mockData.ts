import { Product, Category } from './types';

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

export const PRODUCTS: Product[] = [
  {
    id: 101,
    name: 'P9 Pro Max TWS Wireless Bluetooth Noise Canceling Headphones',
    slug: 'p9-pro-max-tws-wireless-bluetooth-compatible-headphones',
    price: 1350,
    regular_price: 2450,
    sale_price: 1350,
    on_sale: true,
    featured: true,
    brand: 'Pro Max Audio',
    sku: 'P9-HEADSET-01',
    stock_status: 'instock',
    rating: 4.8,
    rating_count: 142,
    short_description: 'Hi-Fi Stereo Sound with Deep Bass, active noise canceling, comfortable earmuffs, up to 20 hours battery life with mic.',
    description: `The P9 Pro Max Wireless Headphones deliver rich, immersive audio with deep bass and crystal-clear highs. Designed with breathable mesh earcups and an ergonomic telescopic headband for all-day comfort. Features Bluetooth 5.1 for zero latency gaming and crystal clear calls with built-in HD microphone.`,
    images: [
      { id: 1, src: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80', alt: 'P9 Pro Max Black' },
      { id: 2, src: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&auto=format&fit=crop&q=80', alt: 'P9 Pro Max Side View' }
    ],
    categories: [{ id: 2, name: 'Headphones & Audio', slug: 'headphone' }],
    attributes: [
      { name: 'Color', options: ['Black', 'Silver White', 'Navy Blue', 'Forest Green'] }
    ],
    specifications: {
      'Bluetooth Version': 'v5.1 + EDR',
      'Battery Life': 'Up to 20 Hours',
      'Charging Time': '1.5 Hours',
      'Operating Distance': '10-15 Meters',
      'Frequency Response': '20Hz - 20KHz'
    }
  },
  {
    id: 102,
    name: 'X10 2-in-1 Smart Watch with Built-in TWS Earbuds',
    slug: 'x10-2-in-1-smart-watch-with-earbuds',
    price: 2650,
    regular_price: 4500,
    sale_price: 2650,
    on_sale: true,
    featured: true,
    brand: 'X10 Tech',
    sku: 'X10-WATCH-BUDS',
    stock_status: 'instock',
    rating: 4.9,
    rating_count: 89,
    short_description: 'Revolutionary smartwatch with hidden wireless earbuds inside the case. Heart rate monitor, sleep tracking, call receiving.',
    description: `Never lose your earbuds again! The X10 Smartwatch incorporates high-fidelity wireless earbuds directly inside the watch chassis. Charge on the wrist, answer incoming phone calls instantly, and track 15+ fitness modes with continuous biometric tracking.`,
    images: [
      { id: 1, src: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80', alt: 'X10 Smartwatch & Earbuds' },
      { id: 2, src: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&auto=format&fit=crop&q=80', alt: 'Smartwatch Close Up' }
    ],
    categories: [{ id: 1, name: 'Smart Watches', slug: 'smart-watch' }],
    attributes: [
      { name: 'Color', options: ['Obsidian Black', 'Titanium Grey'] },
      { name: 'Strap', options: ['Silicone', 'Leather'] }
    ],
    specifications: {
      'Display': '1.43-inch AMOLED HD Touch',
      'Earbud Battery': '4.5 Hours Playback',
      'Waterproof': 'IP67 Daily Splash',
      'Compatibility': 'Android & iOS'
    }
  },
  {
    id: 103,
    name: 'Portable Electric USB Juicer Blender - 6 Stainless Steel Blades',
    slug: 'portable-electric-juicer-blender-usb-mini-fruit-mixer',
    price: 950,
    regular_price: 1800,
    sale_price: 950,
    on_sale: true,
    featured: true,
    brand: 'FreshBlend',
    sku: 'BLENDER-6B-03',
    stock_status: 'instock',
    rating: 4.7,
    rating_count: 215,
    short_description: 'Rechargeable 380ml smoothie maker with 6-leaf stainless blade. Perfect for fresh fruit juice on the go, gym, and office.',
    description: `Blend nutritious fresh smoothies in seconds anywhere. USB-rechargeable 2000mAh battery allows up to 15 blends per full charge. Food-grade non-toxic PCTG material with automatic magnetic safety shutoff.`,
    images: [
      { id: 1, src: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=800&auto=format&fit=crop&q=80', alt: 'Portable USB Juicer' }
    ],
    categories: [{ id: 3, name: 'Kitchen & Blenders', slug: 'blender' }],
    attributes: [
      { name: 'Color', options: ['Pastel Pink', 'Mint Green', 'Sky Blue', 'Pure White'] }
    ],
    specifications: {
      'Blade Count': '6 Blades 304 Stainless',
      'Capacity': '380 ml',
      'Battery': '2000 mAh Rechargeable',
      'Speed': '22000 RPM Motor'
    }
  },
  {
    id: 104,
    name: 'North Edge Apache 46 Outdoor Sports Altimeter Barometer Digital Watch',
    slug: 'north-edge-apache-46-men-digital-watch-outdoor-sports',
    price: 3450,
    regular_price: 5800,
    sale_price: 3450,
    on_sale: true,
    featured: true,
    brand: 'North Edge',
    sku: 'NE-APACHE-46',
    stock_status: 'instock',
    rating: 4.9,
    rating_count: 178,
    short_description: 'Military outdoor watch with digital compass, altimeter, barometer, thermometer, weather forecast, 50M waterproof.',
    description: `Engineered for explorers and survivalists. North Edge Apache features aerospace-grade alloy casing, tempered glass, electronic compass, altitude tracking, and atmospheric pressure monitoring.`,
    images: [
      { id: 1, src: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&auto=format&fit=crop&q=80', alt: 'North Edge Apache 46' }
    ],
    categories: [{ id: 1, name: 'Smart Watches', slug: 'smart-watch' }],
    attributes: [
      { name: 'Strap Color', options: ['Tactical Black', 'Army Green'] }
    ],
    specifications: {
      'Water Resistance': '50M / 5 ATM',
      'Case Diameter': '46 mm',
      'Functions': 'Altimeter, Barometer, Compass, Temp, Pedometer',
      'Glass': 'Hardened Mineral Glass'
    }
  },
  {
    id: 105,
    name: 'Voltme 140W GaN III Fast Charger 3-Port Type-C PD 3.1 & QC 4.0',
    slug: 'voltme-140w-gan-charger-usb-type-c-pd-fast-charger',
    price: 2890,
    regular_price: 4200,
    sale_price: 2890,
    on_sale: true,
    featured: false,
    brand: 'Voltme',
    sku: 'VOLTME-140W-PD',
    stock_status: 'instock',
    rating: 5.0,
    rating_count: 64,
    short_description: 'Ultra-fast 140W GaN technology. Charges MacBook Pro 16" to 56% in 30 minutes. 2x USB-C + 1x USB-A ports.',
    description: `Powered by GaN III chip technology for smaller size, higher efficiency, and lower heat. Multi-protocol fast charging supports PD 3.1, QC 4.0, PPS 45W for Samsung, Apple, and all USB-C laptops.`,
    images: [
      { id: 1, src: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800&auto=format&fit=crop&q=80', alt: 'Voltme 140W Charger' }
    ],
    categories: [{ id: 4, name: 'Phones & Accessories', slug: 'mobiles' }],
    specifications: {
      'Total Output': '140W Max',
      'Ports': '2x USB-C + 1x USB-A',
      'Safety': 'Over-voltage, short-circuit, temperature protection'
    }
  },
  {
    id: 106,
    name: 'UGREEN Foldable Aluminum Mobile Phone & Tablet Stand',
    slug: 'ugreen-phone-holder-stand-aluminum-mobile-phone-stand',
    price: 680,
    regular_price: 1150,
    sale_price: 680,
    on_sale: true,
    featured: false,
    brand: 'UGREEN',
    sku: 'UGREEN-STAND-01',
    stock_status: 'instock',
    rating: 4.8,
    rating_count: 320,
    short_description: 'Premium weighted aluminum desktop stand with dual hinges. 360-degree rotation, anti-slip silicone cushions.',
    description: `Free your hands during video calls, watching movies, or studying. UGREEN heavy-duty alloy stand holds phones and tablets up to 12.9 inches securely without wobbling.`,
    images: [
      { id: 1, src: 'https://images.unsplash.com/photo-1586105251261-72a756497a11?w=800&auto=format&fit=crop&q=80', alt: 'UGREEN Phone Stand' }
    ],
    categories: [{ id: 4, name: 'Phones & Accessories', slug: 'mobiles' }],
    specifications: {
      'Material': 'Anodized Aluminum Alloy',
      'Compatibility': '4.7 to 12.9 inch devices',
      'Foldable': 'Pocket-sized ultra flat'
    }
  },
  {
    id: 107,
    name: 'Oppo A17 (4GB RAM + 64GB Storage) Premium Leather-Feel Design',
    slug: 'oppo-a17-price-in-bangladesh',
    price: 14990,
    regular_price: 16990,
    sale_price: 14990,
    on_sale: true,
    featured: true,
    brand: 'OPPO',
    sku: 'OPPO-A17-64',
    stock_status: 'instock',
    rating: 4.6,
    rating_count: 52,
    short_description: '5000mAh Long-Lasting Battery, 50MP AI Main Camera, IPX4 Water Resistance with geometric leather back texture.',
    description: `Oppo A17 features a striking leather-feel back with fingerprint resistance, 6.56-inch color-rich eye-care display, and powerful MediaTek Helio G35 processor.`,
    images: [
      { id: 1, src: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=80', alt: 'Oppo A17 Smartphone' }
    ],
    categories: [{ id: 4, name: 'Phones & Accessories', slug: 'mobiles' }],
    attributes: [
      { name: 'Color', options: ['Midnight Black', 'Lake Blue', 'Sunlight Orange'] }
    ],
    specifications: {
      'RAM / ROM': '4GB RAM + 64GB ROM',
      'Camera': '50MP AI Dual Rear + 5MP Front',
      'Battery': '5000 mAh'
    }
  },
  {
    id: 108,
    name: 'Canon EOS 2000D DSLR Camera with EF-S 18-55mm IS II Lens',
    slug: 'canon-eos-2000d-digital-slr-camera-with-ef-s-18-55mm-lens',
    price: 46500,
    regular_price: 52000,
    sale_price: 46500,
    on_sale: true,
    featured: false,
    brand: 'Canon',
    sku: 'CANON-2000D-KIT',
    stock_status: 'instock',
    rating: 4.9,
    rating_count: 41,
    short_description: '24.1 Megapixel APS-C CMOS Sensor, Wi-Fi & NFC connection, Full HD cinematic video recording, intuitive auto focus.',
    description: `Step up to effortless DSLR storytelling. Take detailed 24.1 Megapixel photos and cinematic Full HD movies with ease, even in difficult low-light situations, using the Canon EOS 2000D. Share instantly with Wi-Fi and Canon Camera Connect app.`,
    images: [
      { id: 1, src: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&auto=format&fit=crop&q=80', alt: 'Canon EOS 2000D DSLR' }
    ],
    categories: [{ id: 5, name: 'Cameras & Gadgets', slug: 'dslr-camera' }],
    specifications: {
      'Sensor': '24.1 MP APS-C',
      'Video': 'Full HD 1080p @ 30fps',
      'Connectivity': 'Wi-Fi & NFC'
    }
  }
];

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
