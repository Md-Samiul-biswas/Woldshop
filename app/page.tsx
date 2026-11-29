'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Star,
  CheckCircle2,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Heart,
  Droplets,
  Zap,
  Check,
  X,
  ArrowRight,
  Flame,
  Clock,
  ThumbsUp,
  ShoppingBag,
} from 'lucide-react';
import { useCart } from '@/lib/cartContext';

interface BundleOption {
  id: number;
  title: string;
  badge?: string;
  qty: number;
  price: number;
  regularPrice: number;
  savings: string;
  isPopular?: boolean;
}

const BUNDLE_OPTIONS: BundleOption[] = [
  {
    id: 1,
    title: '1x PurePurr™ Steamy Brush',
    qty: 1,
    price: 24.95,
    regularPrice: 49.95,
    savings: 'SAVE 50%',
  },
  {
    id: 2,
    title: '2x PurePurr™ Steamy Brushes',
    badge: 'MOST POPULAR • BUY 1 GET 1 50% OFF',
    qty: 2,
    price: 39.95,
    regularPrice: 99.90,
    savings: 'SAVE 60%',
    isPopular: true,
  },
  {
    id: 3,
    title: '3x PurePurr™ Steamy Brushes',
    badge: 'BEST VALUE • BUY 2 GET 1 FREE',
    qty: 3,
    price: 49.95,
    regularPrice: 149.85,
    savings: 'SAVE 67%',
  },
];

const PRODUCT_IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&auto=format&fit=crop&q=80',
    alt: 'PurePurr Steamy Brush in Action',
  },
  {
    src: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=800&auto=format&fit=crop&q=80',
    alt: 'Happy Cat Grooming',
  },
  {
    src: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800&auto=format&fit=crop&q=80',
    alt: 'Dog Getting Brushed',
  },
  {
    src: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=800&auto=format&fit=crop&q=80',
    alt: 'Soft Silicone Bristles',
  },
];

const REVIEWS = [
  {
    name: 'Sarah M.',
    location: 'Austin, Texas',
    verified: true,
    rating: 5,
    date: '2 days ago',
    title: 'My cats literally line up and purr!',
    comment:
      'I have two domestic longhairs and shedding season used to be a nightmare with hair flying everywhere. The fine mist traps all the hair instantly. Both of my cats purr like motors the entire time. Best pet purchase I made all year!',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&auto=format&fit=crop&q=80',
  },
  {
    name: 'David K.',
    location: 'London, UK',
    verified: true,
    rating: 5,
    date: '4 days ago',
    title: 'Game changer for my Golden Retriever',
    comment:
      'Our golden sheds like crazy. With normal slicker brushes, fur flies all over the carpet and sofa. With PurePurr, the hair stays damp and peels off in one giant sheet like a carpet! Super satisfying and clean.',
    image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&auto=format&fit=crop&q=80',
  },
  {
    name: 'Emily R.',
    location: 'Melbourne, Australia',
    verified: true,
    rating: 5,
    date: '1 week ago',
    title: 'Soft silicone teeth won’t scratch skin',
    comment:
      'My rescue cat was terrified of metal brushes because they hurt her sensitive skin. This silicone brush is so soft and gentle. She closes her eyes and leans into the brush. 10/10 recommendation!',
    image: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=400&auto=format&fit=crop&q=80',
  },
];

const FAQS = [
  {
    q: 'Does the steam hurt or scare my pet?',
    a: 'Not at all! The brush uses ultrasonic room-temperature cool mist (not hot steam). It feels like a soothing, gentle morning mist. The device operates at whisper-quiet sound levels under 20dB, so even noise-sensitive pets feel completely relaxed.',
  },
  {
    q: 'Can I add leave-in pet conditioner or essential oils?',
    a: 'Yes! You can fill the water tank with regular tap water, filtered water, or mix in a few drops of leave-in pet essence or pet-safe conditioner for extra shine, softness, and fresh scent.',
  },
  {
    q: 'Is it suitable for both cats and dogs?',
    a: 'Absolutely. PurePurr™ is engineered for all hair types — short, medium, and long coats, as well as double-coated breeds like Huskies, Golden Retrievers, Persian cats, and Maine Coons.',
  },
  {
    q: 'How long does shipping take to the US, UK, and worldwide?',
    a: 'Orders are processed within 24 hours. Delivery typically takes 7-12 business days with full real-time tracking provided directly to your email.',
  },
  {
    q: 'What is your refund policy?',
    a: 'We offer a 30-Day 100% Money-Back Guarantee. If your pet does not completely fall in love with PurePurr™, contact our 24/7 support team and we will issue a full refund without hassle.',
  },
];

export default function SingleProductLandingPage() {
  const { addToCart, setIsCartOpen } = useCart();
  const [activeImage, setActiveImage] = useState(0);
  const [selectedBundle, setSelectedBundle] = useState<number>(2); // Default to popular
  const [selectedColor, setSelectedColor] = useState<string>('Avocado Green');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [isAdding, setIsAdding] = useState(false);

  const currentBundle = BUNDLE_OPTIONS.find((b) => b.id === selectedBundle) || BUNDLE_OPTIONS[1];

  const handleOrderNow = () => {
    setIsAdding(true);

    const productItem = {
      id: 201,
      name: `PurePurr™ 3-in-1 Steamy Pet Grooming Brush (${currentBundle.title})`,
      slug: 'purepurr-steamy-pet-brush',
      price: currentBundle.price,
      regular_price: currentBundle.regularPrice,
      sale_price: currentBundle.price,
      on_sale: true,
      featured: true,
      brand: 'PurePurr™',
      sku: `PP-STEAM-${currentBundle.qty}-${selectedColor.slice(0, 3).toUpperCase()}`,
      stock_status: 'instock',
      rating: 4.9,
      rating_count: 4850,
      short_description: 'Ultrasonic steam mist pet grooming brush. Gently removes loose hair, detangles, and gives pet a soothing spa massage.',
      description: 'Ultrasonic steam mist pet grooming brush.',
      images: [{ id: 1, src: PRODUCT_IMAGES[0].src, alt: 'PurePurr Brush' }],
      categories: [{ id: 9, name: 'Pet Care', slug: 'pet-care' }],
      colors: ['Avocado Green', 'Mango Yellow'],
    };

    addToCart(productItem as any, 1, selectedColor);

    setTimeout(() => {
      setIsAdding(false);
      setIsCartOpen(true);
    }, 400);
  };

  return (
    <div className="bg-[#fcfdfd] text-[#1e293b]">
      {/* 1. Top Announcement Header Bar */}
      <div className="bg-[#02718f] text-white text-xs font-semibold py-2 px-4 text-center tracking-wide">
        <span className="inline-flex items-center gap-1.5 justify-center">
          <Flame className="w-4 h-4 text-orange-300 animate-pulse" />
          <span>TIKTOK VIRAL SENSATION: 50% OFF TODAY ONLY + FREE US &amp; WORLDWIDE SHIPPING!</span>
        </span>
      </div>

      {/* 2. Hero Section (Above the fold) */}
      <section id="overview" className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Product Images */}
          <div className="lg:col-span-6 space-y-3">
            <div className="relative aspect-square w-full rounded-3xl overflow-hidden bg-gray-100 border border-gray-200/80 shadow-md">
              <Image
                src={PRODUCT_IMAGES[activeImage].src}
                alt={PRODUCT_IMAGES[activeImage].alt}
                fill
                priority
                className="object-cover transition-all duration-300"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute top-4 left-4 bg-[#F26E1D] text-white text-xs font-black px-3 py-1.5 rounded-full uppercase tracking-wider shadow-md flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> 50% OFF TODAY
              </div>
              <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-xs text-gray-800 text-xs font-bold px-3 py-1.5 rounded-full shadow-md flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" /> 4.9 (4,850+ Reviews)
              </div>
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-2.5">
              {PRODUCT_IMAGES.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`relative aspect-square rounded-2xl overflow-hidden border-2 transition-all cursor-pointer ${
                    activeImage === idx
                      ? 'border-[#02718f] ring-2 ring-[#02718f]/20 scale-95 shadow-xs'
                      : 'border-gray-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="120px" />
                </button>
              ))}
            </div>

            {/* Quick Guarantees under Image */}
            <div className="grid grid-cols-3 gap-2 pt-2 text-center text-[11px] font-semibold text-gray-600">
              <div className="p-2.5 bg-white rounded-xl border border-gray-100 shadow-2xs flex flex-col items-center gap-1">
                <RotateCcw className="w-4 h-4 text-[#02718f]" />
                <span>30-Day Money Back</span>
              </div>
              <div className="p-2.5 bg-white rounded-xl border border-gray-100 shadow-2xs flex flex-col items-center gap-1">
                <Truck className="w-4 h-4 text-[#02718f]" />
                <span>Free Global Delivery</span>
              </div>
              <div className="p-2.5 bg-white rounded-xl border border-gray-100 shadow-2xs flex flex-col items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-[#02718f]" />
                <span>100% Pet-Safe Material</span>
              </div>
            </div>
          </div>

          {/* Right: Buy Box & Funnel Offer */}
          <div className="lg:col-span-6 space-y-5">
            {/* Social Proof Stars */}
            <div className="flex items-center gap-2">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400" />
                ))}
              </div>
              <span className="text-xs font-bold text-gray-700">4.9 / 5.0</span>
              <span className="text-xs text-gray-400">• Over 45,000+ Happy Pets Worldwide</span>
            </div>

            {/* Title */}
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-950 tracking-tight leading-tight">
                PurePurr™ 3-in-1 Steamy Pet Grooming &amp; De-Shedding Brush
              </h1>
              <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                The world’s first soothing mist brush that stops flying fur, untangles knots, and turns stressful grooming into a relaxing spa massage your cat and dog will beg for.
              </p>
            </div>

            {/* Urgency Stock Alert */}
            <div className="bg-amber-50 border border-amber-200/80 rounded-2xl p-3 flex items-center gap-2.5 text-xs text-amber-900 font-medium">
              <Clock className="w-4 h-4 text-amber-600 shrink-0 animate-spin" />
              <span>
                <strong>High Demand:</strong> Only <strong>19 units</strong> left at current discount pricing!
              </span>
            </div>

            {/* Color Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-500">
                Choose Color: <span className="text-gray-900">{selectedColor}</span>
              </label>
              <div className="flex gap-3">
                {['Avocado Green', 'Mango Yellow'].map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      selectedColor === color
                        ? 'border-[#02718f] bg-[#02718f]/10 text-[#02718f] ring-2 ring-[#02718f]/20'
                        : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <span
                      className={`w-3.5 h-3.5 rounded-full ${
                        color === 'Avocado Green' ? 'bg-emerald-500' : 'bg-amber-400'
                      }`}
                    />
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Bundle Selector (The AOV Booster) */}
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-500">
                Select Your Package &amp; Save:
              </label>
              <div className="space-y-2.5">
                {BUNDLE_OPTIONS.map((bundle) => {
                  const isSelected = selectedBundle === bundle.id;
                  return (
                    <div
                      key={bundle.id}
                      onClick={() => setSelectedBundle(bundle.id)}
                      className={`relative p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                        isSelected
                          ? 'border-[#02718f] bg-[#02718f]/5 shadow-sm ring-1 ring-[#02718f]'
                          : 'border-gray-200 bg-white hover:border-gray-300'
                      }`}
                    >
                      {bundle.badge && (
                        <span className="absolute -top-2.5 right-4 bg-[#F26E1D] text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-xs">
                          {bundle.badge}
                        </span>
                      )}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                              isSelected ? 'border-[#02718f] bg-[#02718f]' : 'border-gray-300'
                            }`}
                          >
                            {isSelected && <Check className="w-3 h-3 text-white stroke-[3]" />}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-gray-900">{bundle.title}</p>
                            <p className="text-xs font-medium text-emerald-600">{bundle.savings}</p>
                          </div>
                        </div>

                        <div className="text-right">
                          <p className="text-base font-black text-gray-950">${bundle.price.toFixed(2)}</p>
                          <p className="text-xs text-gray-400 line-through">
                            ${bundle.regularPrice.toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* CTA Button */}
            <div className="space-y-2.5 pt-2">
              <button
                onClick={handleOrderNow}
                disabled={isAdding}
                className="w-full bg-[#F26E1D] hover:bg-[#d8580b] text-white text-base sm:text-lg font-black py-4 px-8 rounded-2xl shadow-xl shadow-orange-500/25 flex items-center justify-center gap-3 transition-all transform active:scale-98 cursor-pointer"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>
                  {isAdding
                    ? 'ADDING TO CART...'
                    : `ORDER NOW • $${currentBundle.price.toFixed(2)} (SAVE 50%)`}
                </span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <div className="flex items-center justify-center gap-4 text-xs text-gray-500 pt-1">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" /> Secure SSL Checkout
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Truck className="w-4 h-4 text-blue-600" /> Tracked US &amp; Global Delivery
                </span>
              </div>
            </div>

            {/* Payment Icons */}
            <div className="p-3 bg-gray-50 rounded-xl border border-gray-200/60 text-center">
              <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-2">
                Guaranteed Safe &amp; Secure Checkout
              </p>
              <div className="flex items-center justify-center gap-3 text-xs font-bold text-gray-600">
                <span className="bg-white px-2.5 py-1 rounded-md border border-gray-200">Visa</span>
                <span className="bg-white px-2.5 py-1 rounded-md border border-gray-200">Mastercard</span>
                <span className="bg-white px-2.5 py-1 rounded-md border border-gray-200">Amex</span>
                <span className="bg-white px-2.5 py-1 rounded-md border border-gray-200">PayPal</span>
                <span className="bg-white px-2.5 py-1 rounded-md border border-gray-200">Apple Pay</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Social Proof Logo Banner */}
      <section className="bg-white border-y border-gray-200/60 py-6">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">
            VIRAL HIT FEATURED ACROSS PET SOCIAL MEDIA
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-14 text-sm font-black text-gray-400 tracking-wider">
            <span>TIKTOK PETS</span>
            <span>INSTAGRAM REELS</span>
            <span>PETDAILY MAGAZINE</span>
            <span>MODERNCAT</span>
            <span>DOGLOVER CLUB</span>
          </div>
        </div>
      </section>

      {/* 4. Problem vs Solution Comparison */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold text-[#F26E1D] uppercase tracking-widest bg-orange-50 px-3 py-1 rounded-full">
            THE NEW GROOMING STANDARD
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mt-3">
            Why Regular Brushes Are Ruining Grooming Time
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            See how PurePurr™ compares against old-fashioned pet brushes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Old Way */}
          <div className="p-6 sm:p-8 bg-red-50/60 rounded-3xl border border-red-200 space-y-4">
            <div className="flex items-center gap-2 text-red-600 font-bold text-lg">
              <X className="w-6 h-6 p-1 bg-red-200 rounded-full" />
              <h3>Traditional Metal Brushes</h3>
            </div>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex items-start gap-2.5">
                <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span>Flying hair floats everywhere — on your clothes, sofa, and lungs.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span>Sharp metal pins scratch and irritate sensitive pet skin.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span>Pets run away, hiss, or hide under beds whenever you pull it out.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span>Static electricity makes untangling painful knots impossible.</span>
              </li>
            </ul>
          </div>

          {/* PurePurr Way */}
          <div className="p-6 sm:p-8 bg-emerald-50/70 rounded-3xl border-2 border-emerald-500/80 shadow-md space-y-4 relative">
            <span className="absolute -top-3 right-6 bg-emerald-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
              PUREPURR™ ADVANTAGE
            </span>
            <div className="flex items-center gap-2 text-emerald-800 font-bold text-lg">
              <Check className="w-6 h-6 p-1 bg-emerald-200 rounded-full" />
              <h3>PurePurr™ 3-in-1 Steamy Brush</h3>
            </div>
            <ul className="space-y-3 text-sm text-gray-700">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5 font-bold" />
                <span><strong>Ultrasonic Mist:</strong> Locks down loose fur so zero hair flies into the air.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5 font-bold" />
                <span><strong>Soft Silicone Teeth:</strong> Gives a gentle massage without any scratches or pain.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5 font-bold" />
                <span><strong>Pets Love It:</strong> Cats and dogs lean in, roll over, and purr the entire session.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5 font-bold" />
                <span><strong>1-Second Peel Clean:</strong> Collected fur peels off like a clean velvet carpet.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 5. How It Works (3 Steps) */}
      <section id="how-it-works" className="bg-[#f0f8fa] py-16 border-y border-gray-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-[#02718f] uppercase tracking-widest bg-white px-3 py-1 rounded-full shadow-2xs">
              EASY AS 1-2-3
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mt-3">
              How To Use Your PurePurr™ Brush
            </h2>
            <p className="text-sm text-gray-600 mt-2">
              Transform grooming into a 3-minute enjoyable daily ritual.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-xs text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#02718f]/10 text-[#02718f] font-black text-lg flex items-center justify-center mx-auto">
                1
              </div>
              <h3 className="text-base font-bold text-gray-900">Fill The Water Tank</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Open the silicone plug on the back and add water (plus a few drops of pet essence if desired).
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-xs text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#02718f]/10 text-[#02718f] font-black text-lg flex items-center justify-center mx-auto">
                2
              </div>
              <h3 className="text-base font-bold text-gray-900">Press Power For Mist</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Press the one-touch button. The brush begins emitting a soothing, cool ultrasonic nano-mist.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-xs text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#02718f]/10 text-[#02718f] font-black text-lg flex items-center justify-center mx-auto">
                3
              </div>
              <h3 className="text-base font-bold text-gray-900">Glide &amp; Peel Off Fur</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Gently brush through coat. Watch loose fur get captured on the bristles and peel off in one clean piece!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Customer Reviews */}
      <section id="reviews" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-1 text-yellow-400 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-yellow-400" />
            ))}
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900">
            Loved By Over 45,000+ Pet Parents
          </h2>
          <p className="text-sm text-gray-500 mt-1">Real reviews from verified pet lovers.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((rev, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-3xl border border-gray-200/80 shadow-xs space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex text-yellow-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400" />
                    ))}
                  </div>
                  <span className="text-[11px] text-gray-400">{rev.date}</span>
                </div>

                <h4 className="text-sm font-bold text-gray-900">&ldquo;{rev.title}&rdquo;</h4>
                <p className="text-xs text-gray-600 leading-relaxed">{rev.comment}</p>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
                <div className="relative w-10 h-10 rounded-full overflow-hidden bg-gray-100">
                  <Image src={rev.image} alt={rev.name} fill className="object-cover" sizes="40px" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-900 flex items-center gap-1">
                    {rev.name}
                    {rev.verified && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
                  </p>
                  <p className="text-[10px] text-gray-400">{rev.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. FAQ Accordion */}
      <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <div className="text-center mb-10">
          <span className="text-xs font-bold text-[#02718f] uppercase tracking-widest bg-cyan-50 px-3 py-1 rounded-full">
            GOT QUESTIONS?
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mt-2">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-gray-200/80 overflow-hidden shadow-2xs transition-all"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-4 sm:p-5 text-left font-bold text-sm text-gray-900 hover:text-[#02718f] transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-gray-500 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-gray-500 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs text-gray-600 leading-relaxed border-t border-gray-100">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 8. Final Conversion CTA Box */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-gradient-to-r from-[#02718f] to-[#081621] rounded-3xl p-8 sm:p-12 text-white text-center space-y-6 shadow-xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F26E1D] bg-white/10 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            <Flame className="w-3.5 h-3.5" /> 50% OFF LIMITED TIME PROMOTION
          </span>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
            Give Your Pet The Grooming Spa They Deserve
          </h2>
          <p className="text-sm text-gray-200 max-w-xl mx-auto leading-relaxed">
            Join 45,000+ satisfied cat &amp; dog parents. No flying hair, no painful scratches, just pure purring happiness.
          </p>
          <div>
            <button
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 bg-[#F26E1D] hover:bg-[#d8580b] text-white text-base font-black px-8 py-4 rounded-2xl shadow-lg transition-all active:scale-95 cursor-pointer"
            >
              <span>CLAIM 50% OFF DISCOUNT NOW</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
          <p className="text-xs text-gray-300">
            Backed by our 30-Day 100% Risk-Free Money-Back Guarantee
          </p>
        </div>
      </section>

      {/* 9. Sticky Bottom Bar on Mobile for Max Conversions */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md p-3 border-t border-gray-200 shadow-2xl flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold text-gray-900 leading-none">PurePurr™ Brush</p>
          <p className="text-xs font-black text-[#F26E1D] mt-0.5">${currentBundle.price.toFixed(2)} (50% OFF)</p>
        </div>
        <button
          onClick={handleOrderNow}
          className="bg-[#F26E1D] text-white text-xs font-black px-5 py-3 rounded-xl flex items-center gap-1.5 shadow-md active:scale-95"
        >
          <span>ORDER NOW</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
