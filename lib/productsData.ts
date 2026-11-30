import { Product } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Haylou Solar Pro Smartwatch 1.43" AMOLED Bluetooth Phone Call AI Voice',
    slug: 'haylou-solar-pro-smartwatch-amoled',
    price: 34.99,
    regular_price: 69.99,
    sale_price: 34.99,
    on_sale: true,
    featured: true,
    is_flash_deal: true,
    brand: 'Haylou Official Store',
    seller_name: 'Haylou Global Direct',
    store_badge: 'AliExpress Top Brand',
    sku: 'HL-SPRO-01',
    stock_status: 'instock',
    in_stock: true,
    rating: 4.9,
    rating_count: 1420,
    orders_count: '6,200+ sold',
    shipping_info: 'Free Global Tracked Shipping',
    delivery_time: '7-12 Days Delivery',
    buyer_protection: 'AliExpress 75-Day Buyer Protection Guarantee',
    button_text: 'BUY NOW ON ALIEXPRESS',
    affiliate_url: 'https://s.click.aliexpress.com/e/_DkExampleHaylou',
    external_url: 'https://s.click.aliexpress.com/e/_DkExampleHaylou',
    short_description: '1.43-inch HD AMOLED anti-glare display, Bluetooth 5.3 phone calls, 100+ workout modes, 24H heart rate, SpO2 & sleep tracking, 20-day standby battery.',
    description: `### Overview & Features:
* **1.43-inch AMOLED Ultra-Clear Display:** Stunning 466*466 resolution with always-on display (AOD) support and aviation-grade aluminum bezel.
* **Bluetooth Phone Calling & Notifications:** Built-in high-fidelity microphone and noise-reduction speaker to answer/make phone calls on the go.
* **105 Sports Modes:** Smart recognition of running, cycling, hiking, gym training, and swimming (IP68 waterproof).
* **Comprehensive Health Suite:** High-precision bio-optical sensor monitoring continuous heart rate, blood oxygen saturation (SpO2), stress levels, and female health cycle.
* **Long-Lasting Battery:** Up to 7 days of typical daily usage and 20 days in basic battery saver mode.

### Specifications:
* **Display:** 1.43" AMOLED (466x466 pixels)
* **Connectivity:** Bluetooth 5.3
* **Waterproof Rating:** IP68
* **Battery:** 350mAh Li-Po (Magnetic fast charging)
* **Compatibility:** Android 6.0+ / iOS 11.0+`,
    highlights: [
      '1.43" AMOLED Display with Always-On Mode',
      'One-Tap Bluetooth HD Phone Calling',
      '105+ Workout & Sports Modes',
      'IP68 Dust & Water Resistance',
      'Up to 20-Day Extended Battery Life'
    ],
    images: [
      { id: 1, src: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800', alt: 'Haylou Solar Pro Smartwatch Front View' },
      { id: 2, src: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800', alt: 'Haylou Solar Pro Smartwatch On Wrist' },
      { id: 3, src: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800', alt: 'Haylou Solar Pro Smartwatch Screen Details' }
    ],
    categories: [
      { id: 1, name: 'Smart Watches', slug: 'smart-watch' }
    ]
  },
  {
    id: 2,
    name: 'Anker Soundcore Space One Active Noise Cancelling Wireless Headphones',
    slug: 'anker-soundcore-space-one-anc-headphones',
    price: 79.99,
    regular_price: 119.99,
    sale_price: 79.99,
    on_sale: true,
    featured: true,
    is_flash_deal: true,
    brand: 'Anker Official Store',
    seller_name: 'Anker Global Official',
    store_badge: 'AliExpress Top Brand',
    sku: 'ANK-SP1-BLK',
    stock_status: 'instock',
    in_stock: true,
    rating: 4.9,
    rating_count: 2890,
    orders_count: '12,500+ sold',
    shipping_info: 'Free AliExpress Choice Shipping',
    delivery_time: '5-10 Days Fast Delivery',
    buyer_protection: 'AliExpress Money Back Guarantee (15-Day Free Returns)',
    button_text: 'BUY NOW ON ALIEXPRESS',
    affiliate_url: 'https://s.click.aliexpress.com/e/_DkExampleAnker',
    external_url: 'https://s.click.aliexpress.com/e/_DkExampleAnker',
    short_description: '2X stronger voice reduction, 98% adaptive active noise cancellation (ANC), Hi-Res wireless audio with LDAC, 40mm dynamic drivers, and 55-hour battery life.',
    description: `### Soundcore Space One - Unrivaled Noise Cancelling:
* **2X Stronger Voice Reduction:** Upgraded active noise cancellation structure detects mid-to-high frequency commuter noises and human chatter, silencing 98% of ambient distractions.
* **Hi-Res Wireless Sound:** Certified Hi-Res Audio and Hi-Res Audio Wireless with LDAC technology delivers 3X more detail than standard Bluetooth codecs.
* **55-Hour Marathon Playtime:** Enjoy 40 hours with active noise cancelling turned on, or a whopping 55 hours in standard mode. A 5-minute charge delivers 4 hours of music.
* **Ultra-Comfort Ergonomic Fit:** Floating 8-degree rotating earcups conform naturally to any head shape with plush protein leather cushions.

### What is in the Box:
* 1x Soundcore Space One Headphones
* 1x Waterproof Travel Pouch
* 1x USB-C Fast Charging Cable
* 1x 3.5mm AUX Audio Cable
* 1x User Manual`,
    highlights: [
      'Adaptive Active Noise Cancellation (ANC)',
      'Hi-Res Audio Wireless Certified with LDAC',
      'Up to 55 Hours Battery Life (Fast USB-C Charging)',
      'Multi-Point Connection for Laptop & Phone'
    ],
    images: [
      { id: 1, src: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800', alt: 'Anker Soundcore Space One Headphones' },
      { id: 2, src: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800', alt: 'Soundcore Space One Over-Ear Comfort' }
    ],
    categories: [
      { id: 2, name: 'Headphones & Audio', slug: 'headphone' }
    ]
  },
  {
    id: 3,
    name: 'Deerma Portable Electric Blender USB-C Rechargeable 400ml Smoothie Maker',
    slug: 'deerma-portable-electric-blender-juicer',
    price: 21.90,
    regular_price: 38.00,
    sale_price: 21.90,
    on_sale: true,
    featured: true,
    is_flash_deal: false,
    brand: 'Deerma Official Store',
    seller_name: 'Deerma Appliance Hub',
    store_badge: 'Verified Supplier',
    sku: 'DM-BL400-W',
    stock_status: 'instock',
    in_stock: true,
    rating: 4.8,
    rating_count: 840,
    orders_count: '4,100+ sold',
    shipping_info: 'Free Global Shipping',
    delivery_time: '8-14 Days Delivery',
    buyer_protection: 'AliExpress Buyer Protection Guarantee',
    button_text: 'BUY NOW ON ALIEXPRESS',
    affiliate_url: 'https://s.click.aliexpress.com/e/_DkExampleDeerma',
    external_url: 'https://s.click.aliexpress.com/e/_DkExampleDeerma',
    short_description: 'Wireless portable 6-blade stainless steel mini juicer cup, 400ml food-grade BPA-free tumbler, 1500mAh USB-C rechargeable battery for gym, office & travel.',
    description: `### Portable Juicing Freedom:
* **Crush Ice & Fresh Fruit in 30 Seconds:** Powered by a 21,000 RPM high-speed motor with 6 serrated 304 stainless steel blades for silky smoothies and protein shakes.
* **Food-Grade BPA-Free Material:** Safe for baby food and fresh daily juices. The drinking cup detaches directly with a sealed sports sip cap.
* **Magnetic USB-C Quick Charging:** Built-in dual 1500mAh lithium batteries make up to 15 cups of fresh juice on a single charge.
* **Double-Click Safety Start:** Prevents accidental activation when washing or storing in backpacks. Auto-stops if the cup is separated from the motor base.`,
    highlights: [
      '6 Serrated 304 Stainless Steel Blades (21,000 RPM)',
      'BPA-Free Food Grade 400ml Sports Cup',
      'Type-C Fast Charging (15 Cups per Charge)',
      'One-Button Automatic Self-Cleaning Cycle'
    ],
    images: [
      { id: 1, src: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=800', alt: 'Deerma Portable Electric Blender' },
      { id: 2, src: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=800', alt: 'Fresh Smoothie in Deerma Blender Cup' }
    ],
    categories: [
      { id: 3, name: 'Kitchen & Blenders', slug: 'blender' }
    ]
  },
  {
    id: 4,
    name: 'Baseus 65W GaN5 Pro Fast Charger 3-Port USB-C Desktop Charging Station',
    slug: 'baseus-65w-gan5-pro-fast-charger',
    price: 27.50,
    regular_price: 49.99,
    sale_price: 27.50,
    on_sale: true,
    featured: true,
    is_flash_deal: true,
    brand: 'Baseus Official Store',
    seller_name: 'Baseus Flagship Direct',
    store_badge: 'AliExpress Top Brand',
    sku: 'BAS-GAN65-BLK',
    stock_status: 'instock',
    in_stock: true,
    rating: 4.9,
    rating_count: 3650,
    orders_count: '18,900+ sold',
    shipping_info: 'Free AliExpress Choice Delivery',
    delivery_time: '6-11 Days Fast Delivery',
    buyer_protection: 'AliExpress 75-Day Buyer Protection Guarantee',
    button_text: 'BUY NOW ON ALIEXPRESS',
    affiliate_url: 'https://s.click.aliexpress.com/e/_DkExampleBaseus',
    external_url: 'https://s.click.aliexpress.com/e/_DkExampleBaseus',
    short_description: '65W GaN5 Pro charging technology, 2x USB-C + 1x USB-A ports, charges MacBook Pro, iPhone 16/15, Samsung Galaxy S24, iPad and accessories at peak speed.',
    description: `### Baseus GaN5 Pro 65W Power Delivery:
* **Next-Gen GaN5 Technology:** 55% smaller than original 60W laptop bricks while running cooler thanks to BCT (Baseus Cooling Technology).
* **Power 3 Devices Simultaneously:** Intelligently allocates power across 2 USB-C and 1 USB-A ports. Powers a laptop at 45W and a phone at 20W at the same time.
* **Broad Fast-Charging Protocols:** Fully supports PD 3.0, QC 4.0+, PPS, SCP, FCP, and AFC for Apple, Samsung, Xiaomi, and Google Pixel devices.
* **BPS II Safety Protection:** 8 safety safeguards against over-voltage, over-current, electrostatic discharge, and short circuits.`,
    highlights: [
      '65W High-Speed Output with Dual USB-C & USB-A',
      'GaN5 Pro Technology for Cooler & Smaller Footprint',
      'Charges MacBook Air to 100% in 1.5 Hours',
      'Worldwide 100-240V Voltage Support'
    ],
    images: [
      { id: 1, src: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800', alt: 'Baseus 65W GaN5 Pro Fast Charger' },
      { id: 2, src: 'https://images.unsplash.com/photo-1622445262464-84b1456045b6?w=800', alt: 'Baseus Charger Connected to Devices' }
    ],
    categories: [
      { id: 4, name: 'Phones & Accessories', slug: 'mobiles' }
    ]
  },
  {
    id: 5,
    name: 'SJCAM C300 Pocket 4K 30FPS Action Camera Dual Touch Screen Handheld Gimbal Gyro',
    slug: 'sjcam-c300-pocket-4k-action-camera',
    price: 139.00,
    regular_price: 199.00,
    sale_price: 139.00,
    on_sale: true,
    featured: true,
    is_flash_deal: false,
    brand: 'SJCAM Official Store',
    seller_name: 'SJCAM Camera Direct',
    store_badge: 'AliExpress Top Brand',
    sku: 'SJC-C300-4K',
    stock_status: 'instock',
    in_stock: true,
    rating: 4.8,
    rating_count: 512,
    orders_count: '2,300+ sold',
    shipping_info: 'Free Tracked Shipping with Insurance',
    delivery_time: '7-14 Days Delivery',
    buyer_protection: 'AliExpress Buyer Protection Guarantee',
    button_text: 'BUY NOW ON ALIEXPRESS',
    affiliate_url: 'https://s.click.aliexpress.com/e/_DkExampleSJCAM',
    external_url: 'https://s.click.aliexpress.com/e/_DkExampleSJCAM',
    short_description: '4K 30fps Ultra HD vlogging action cam, 6-axis gyro stabilization, dual touch screens, 30m waterproof housing, and magnetic wearable body mount.',
    description: `### Professional 4K Pocket Action Camera:
* **True 4K UHD Video & 20MP Photos:** Capture crisp, vibrant travel footage and action sports with wide-angle 154° low-distortion lens.
* **6-Axis Gyro Anti-Shake Stabilization:** Smooth out running, skiing, and bike vibrations without needing a bulky motorized gimbal.
* **Dual Touch Displays:** Front 1.3" selfie preview screen and rear 1.33" high-sensitivity touch screen for intuitive framing and menu control.
* **30-Meter Waterproof Case Included:** Dive, surf, or snorkel underwater with complete sealing protection.
* **Magnetic Body Wear:** Snap the camera to your chest or jacket for hands-free POV vlogging.`,
    highlights: [
      '4K 30FPS Video Recording & 20MP Stills',
      '6-Axis Gyroscopic Anti-Shake Image Stabilization',
      'Dual Color Touch Screens for Front & Rear Framing',
      '30M Waterproof Case & Magnetic Wearable Mount'
    ],
    images: [
      { id: 1, src: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800', alt: 'SJCAM C300 4K Action Camera Front' },
      { id: 2, src: 'https://images.unsplash.com/photo-1502982720700-bfff97f2ecac?w=800', alt: 'Action Camera in Hands Outdoors' }
    ],
    categories: [
      { id: 5, name: 'Cameras & Gadgets', slug: 'dslr-camera' }
    ]
  },
  {
    id: 6,
    name: 'Ultrasonic Anti-Gravity Water Droplet Air Humidifier & Ambient LED Desk Lamp',
    slug: 'anti-gravity-water-droplet-air-humidifier',
    price: 26.80,
    regular_price: 49.00,
    sale_price: 26.80,
    on_sale: true,
    featured: true,
    is_flash_deal: true,
    brand: 'HomeSmart Global',
    seller_name: 'HomeSmart Choice Store',
    store_badge: 'Verified Supplier',
    sku: 'HS-ANTIG-800',
    stock_status: 'instock',
    in_stock: true,
    rating: 4.8,
    rating_count: 730,
    orders_count: '5,800+ sold',
    shipping_info: 'Free Global Tracked Shipping',
    delivery_time: '8-12 Days Delivery',
    buyer_protection: 'AliExpress Money Back Guarantee',
    button_text: 'BUY NOW ON ALIEXPRESS',
    affiliate_url: 'https://s.click.aliexpress.com/e/_DkExampleHumidifier',
    external_url: 'https://s.click.aliexpress.com/e/_DkExampleHumidifier',
    short_description: 'Visual optical levitation effect where water droplets appear to flow upward, 800ml large water tank, whisper-quiet ultrasonic mist, and warm night light.',
    description: `### Mesmerizing Anti-Gravity Technology:
* **Fascinating Optical Illusion:** Uses black optical technology and stroboscopic light to create the soothing visual effect of water droplets floating upward against gravity.
* **Moisturizes Air Efficiently:** Ultrasonic atomization breaks water into micron-level mist, relieving dry skin, chapped lips, and winter heating dryness.
* **Large 800ml Capacity:** Provides 8 consecutive hours of continuous misting without constant refilling.
* **Smart Auto-Shutoff:** Integrated water level sensor automatically turns off power when water is depleted, preventing dry burning.`,
    highlights: [
      'Mesmerizing Optical Upward Droplet Visual Effect',
      '800ml Large Water Capacity (8h Runtime)',
      'Whisper-Quiet <36dB Night Sleep Operation',
      'Dual Auto-Off Dry-Burn Protection'
    ],
    images: [
      { id: 1, src: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800', alt: 'Anti Gravity Water Droplet Humidifier' },
      { id: 2, src: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800', alt: 'Humidifier Mist on Nightstand' }
    ],
    categories: [
      { id: 6, name: 'Home Appliances', slug: 'home-appliances' }
    ]
  }
];
