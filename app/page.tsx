import React from 'react';
import HeroSlider from '@/components/home/HeroSlider';
import TrustBadges from '@/components/home/TrustBadges';
import FlashDeals from '@/components/home/FlashDeals';
import CategoryIcons from '@/components/home/CategoryIcons';
import ProductGridSection from '@/components/home/ProductGridSection';
import { PRODUCTS } from '@/lib/mockData';
import Link from 'next/link';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function HomePage() {
  const watchProducts = PRODUCTS.filter((p) =>
    p.categories.some((c) => c.slug === 'smart-watch')
  );
  const audioProducts = PRODUCTS.filter((p) =>
    p.categories.some((c) => c.slug === 'headphone')
  );
  const mobileProducts = PRODUCTS.filter((p) =>
    p.categories.some((c) => c.slug === 'mobiles')
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
      {/* 1. Hero Campaign Banner Carousel */}
      <HeroSlider />

      {/* 2. Trust & Delivery Badges */}
      <TrustBadges />

      {/* 3. Flash Deals Shelf */}
      <FlashDeals />

      {/* 4. Featured Category Icons */}
      <CategoryIcons />

      {/* 5. Watches & Wearables Section */}
      <ProductGridSection
        title="Smart Watches &amp; Timepieces"
        subtitle="Stay fit, connected, and stylish with biometric tracking"
        products={watchProducts}
        viewAllLink="/product-category/smart-watch"
      />

      {/* 6. Promotional Mid-banner */}
      <div className="my-10 bg-gradient-to-r from-[#02718f] to-[#081621] rounded-2xl p-6 sm:p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
        <div className="space-y-2 text-center sm:text-left">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F26E1D] bg-white/10 px-3 py-1 rounded-full uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Special Offer
          </span>
          <h3 className="text-xl sm:text-2xl font-black">
            Get Extra 10% Discount on Online Payments!
          </h3>
          <p className="text-xs sm:text-sm text-gray-300 max-w-lg">
            Enjoy instant discounts via bKash, Nagad or card checkout. Cash on delivery also available.
          </p>
        </div>
        <Link
          href="/shop"
          className="shrink-0 bg-[#F26E1D] hover:bg-[#d6590f] text-white px-6 py-3 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-orange-600/30 transition-all active:scale-95"
        >
          Explore All Deals <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* 7. Audio & Headphones Section */}
      <ProductGridSection
        title="Headphones &amp; Earbuds"
        subtitle="Hi-Fi stereo bass sound and noise cancellation"
        products={audioProducts}
        viewAllLink="/product-category/headphone"
      />

      {/* 8. Phones & Chargers Section */}
      <ProductGridSection
        title="Phones &amp; Mobile Accessories"
        subtitle="High-speed GaN chargers, durable cables and desk stands"
        products={mobileProducts}
        viewAllLink="/product-category/mobiles"
      />

      {/* 9. Full Catalog Grid */}
      <ProductGridSection
        title="All Featured Products"
        subtitle="Handpicked quality gadgets with nationwide delivery warranty"
        products={PRODUCTS}
        viewAllLink="/shop"
      />
    </div>
  );
}
