'use client';

import React, { useEffect, useState } from 'react';
import HeroSlider from '@/components/home/HeroSlider';
import TrustBadges from '@/components/home/TrustBadges';
import FlashDeals from '@/components/home/FlashDeals';
import CategoryIcons from '@/components/home/CategoryIcons';
import ProductGridSection from '@/components/home/ProductGridSection';
import { Product } from '@/lib/types';
import Link from 'next/link';
import { Sparkles, PackageOpen, ArrowRight } from 'lucide-react';

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProducts() {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        if (data.products) {
          setProducts(data.products);
        }
      } catch (e) {
        console.error('Error fetching live products:', e);
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, []);

  const watchProducts = products.filter((p) =>
    p.categories.some((c) => c.slug === 'smart-watch')
  );
  const audioProducts = products.filter((p) =>
    p.categories.some((c) => c.slug === 'headphone')
  );
  const mobileProducts = products.filter((p) =>
    p.categories.some((c) => c.slug === 'mobiles')
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
      {/* 1. Hero Campaign Banner Carousel */}
      <HeroSlider />

      {/* 2. Trust & Delivery Badges */}
      <TrustBadges />

      {/* 3. Flash Deals Shelf */}
      <FlashDeals liveProducts={products} />

      {/* 4. Featured Category Icons */}
      <CategoryIcons />

      {/* 5. Products Section or Empty Notice */}
      {loading ? (
        <div className="py-16 text-center text-gray-400 text-xs flex flex-col items-center gap-2">
          <div className="w-6 h-6 border-2 border-[#02718f] border-t-transparent rounded-full animate-spin" />
          <span>ওয়ার্ডপ্রেস থেকে লাইভ প্রোডাক্ট সিঙ্ক হচ্ছে...</span>
        </div>
      ) : products.length === 0 ? (
        <div className="my-12 p-10 bg-white rounded-3xl border border-gray-100 shadow-xs text-center space-y-3">
          <PackageOpen className="w-12 h-12 text-[#02718f]/40 mx-auto" />
          <h3 className="text-lg font-black text-gray-800">আপনার শপে বর্তমানে কোনো পণ্য নেই</h3>
          <p className="text-xs text-gray-500 max-w-md mx-auto">
            যেহেতু আপনি ওয়ার্ডপ্রেস ব্যাকএন্ড থেকে ডেমো প্রোডাক্টগুলো মুছে ফেলেছেন, তাই সাইটটি এখন পুরোপুরি ফ্রেশ। ওয়ার্ডপ্রেস বা CJdropshipping থেকে নতুন পণ্য যুক্ত করলেই তা এখানে স্বয়ংক্রিয়ভাবে দেখাবে।
          </p>
          <div className="pt-2">
            <Link
              href="/admin/products"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#02718f] hover:bg-[#038cb2] text-white text-xs font-bold rounded-xl shadow-xs transition-colors"
            >
              অ্যাডমিন প্যানেল থেকে প্রোডাক্ট দেখুন <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      ) : (
        <>
          {watchProducts.length > 0 && (
            <ProductGridSection
              title="Smart Watches & Timepieces"
              subtitle="Stay fit, connected, and stylish with biometric tracking"
              products={watchProducts}
              viewAllLink="/product-category/smart-watch"
            />
          )}

          {audioProducts.length > 0 && (
            <ProductGridSection
              title="Headphones & Audio"
              subtitle="High-fidelity sound, deep bass, and crystal clear calls"
              products={audioProducts}
              viewAllLink="/product-category/headphone"
            />
          )}

          {mobileProducts.length > 0 && (
            <ProductGridSection
              title="Phones & Mobile Accessories"
              subtitle="Fast chargers, mobile stands, and essential gear"
              products={mobileProducts}
              viewAllLink="/product-category/mobiles"
            />
          )}

          {/* Fallback All Products Grid if no category match */}
          {watchProducts.length === 0 && audioProducts.length === 0 && mobileProducts.length === 0 && (
            <ProductGridSection
              title="All Available Products"
              subtitle="Browse through our live collection"
              products={products}
              viewAllLink="/shop"
            />
          )}
        </>
      )}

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
    </div>
  );
}
