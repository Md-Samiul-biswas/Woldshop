'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { PackageOpen, Sparkles, ArrowRight, RefreshCw, Flame, ShoppingBag } from 'lucide-react';
import HeroSlider from '@/components/home/HeroSlider';
import TrustBadges from '@/components/home/TrustBadges';
import CategoryIcons from '@/components/home/CategoryIcons';
import ProductCard from '@/components/product/ProductCard';
import { Product } from '@/lib/types';
import { CATEGORIES } from '@/lib/mockData';
import { getClientProducts } from '@/lib/productsStorage';

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>(() => getClientProducts());
  const [loading, setLoading] = useState(products.length === 0);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        if (data.products && Array.isArray(data.products) && data.products.length > 0) {
          setProducts(data.products);
        }
      } catch (err) {
        console.warn('Using client products fallback on homepage');
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  const filteredProducts =
    activeCategory === 'all'
      ? products
      : products.filter((p) =>
          p.categories?.some(
            (c) => c.slug === activeCategory || c.name.toLowerCase() === activeCategory.toLowerCase()
          )
        );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
      {/* 1. Hero Campaign Banner Carousel */}
      <HeroSlider />

      {/* 2. Global Trust & Delivery Badges */}
      <TrustBadges />

      {/* 3. Featured Categories Quick Navigation */}
      <CategoryIcons />

      {/* 4. Category Filter Pills */}
      <div className="my-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5 border-b border-gray-100 pb-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-gray-950 flex items-center gap-2">
              <Flame className="w-5 h-5 text-[#F26E1D]" /> Top Trending AliExpress Deals
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              Curated viral tech, smart gadgets, and trending products direct from verified AliExpress suppliers
            </p>
          </div>

          <Link
            href="/shop"
            className="text-xs font-bold text-[#02718f] hover:text-[#015870] flex items-center gap-1 shrink-0"
          >
            <span>View Full Shop</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Filter Buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-3 scrollbar-none">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-bold transition-all shrink-0 cursor-pointer active:scale-95 ${
              activeCategory === 'all'
                ? 'bg-[#02718f] text-white shadow-xs'
                : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            All Products ({products.length})
          </button>
          {CATEGORIES.map((cat) => {
            const count = products.filter((p) =>
              p.categories?.some((c) => c.slug === cat.slug || c.name.toLowerCase() === cat.name.toLowerCase())
            ).length;

            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.slug)}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-bold transition-all shrink-0 cursor-pointer active:scale-95 ${
                  activeCategory === cat.slug
                    ? 'bg-[#02718f] text-white shadow-xs'
                    : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
                }`}
              >
                {cat.name} {count > 0 && `(${count})`}
              </button>
            );
          })}
        </div>
      </div>

      {/* 5. Live Products Grid / Loading / Empty State */}
      {loading ? (
        <div className="py-24 text-center text-gray-400 text-xs flex flex-col items-center justify-center gap-3">
          <RefreshCw className="w-8 h-8 animate-spin text-[#02718f]" />
          <span>Syncing live AliExpress deals from store catalog...</span>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="my-8 p-10 bg-white rounded-3xl border border-gray-100 shadow-xs text-center space-y-3">
          <PackageOpen className="w-12 h-12 text-[#02718f]/40 mx-auto" />
          <h3 className="text-lg font-black text-gray-800">No products found in this category</h3>
          <p className="text-xs text-gray-500 max-w-md mx-auto">
            New products and deals added to your store will sync and appear here automatically.
          </p>
          <div className="pt-2 flex justify-center gap-3">
            <button
              onClick={() => setActiveCategory('all')}
              className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold rounded-xl transition-colors cursor-pointer active:scale-95"
            >
              View All Products
            </button>
            <Link
              href="/shop"
              className="px-5 py-2.5 bg-[#02718f] hover:bg-[#0383a6] text-white text-xs font-bold rounded-xl transition-colors active:scale-95"
            >
              Explore Shop &rarr;
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {filteredProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}

      {/* 6. Promotional Mid-banner */}
      <div className="mt-14 bg-gradient-to-r from-[#02718f] to-[#081621] rounded-3xl p-6 sm:p-10 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="space-y-2 text-center sm:text-left">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F26E1D] bg-white/10 px-3 py-1 rounded-full uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Global Free Shipping
          </span>
          <h3 className="text-xl sm:text-2xl font-black">
            Enjoy Fast Tracked Delivery to USA, UK &amp; Worldwide!
          </h3>
          <p className="text-xs sm:text-sm text-gray-300 max-w-lg">
            High quality trending gadgets and home essentials with a 30-day money-back guarantee and 100% secure checkout.
          </p>
        </div>
        <Link
          href="/shop"
          className="w-full sm:w-auto justify-center shrink-0 bg-[#F26E1D] hover:bg-[#d6590f] text-white px-6 py-3.5 rounded-2xl font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-orange-600/30 transition-all active:scale-95"
        >
          Explore All Products <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
