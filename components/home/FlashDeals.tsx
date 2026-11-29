'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { Flame, ChevronLeft, ChevronRight } from 'lucide-react';
import { PRODUCTS } from '@/lib/mockData';
import ProductCard from '@/components/product/ProductCard';

export default function FlashDeals() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.75;
      scrollRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  const dealProducts = PRODUCTS.filter((p) => p.featured || p.on_sale);

  return (
    <section className="my-8 bg-gradient-to-r from-[#fff2ea] via-white to-[#e6f1f4] p-4 sm:p-6 rounded-2xl border border-orange-100 shadow-xs">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#F26E1D] text-white flex items-center justify-center shadow-xs">
            <Flame className="w-5 h-5 fill-current animate-pulse" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#081621] tracking-tight">
              Flash Deals &amp; Top Picks
            </h2>
            <p className="text-xs text-gray-500">Limited time discounts on bestsellers</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => scroll('left')}
            className="p-1.5 rounded-full bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 shadow-2xs transition-colors"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="p-1.5 rounded-full bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 shadow-2xs transition-colors"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Carousel */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scrollbar-none pb-2 pt-1 -mx-2 px-2"
      >
        {dealProducts.map((product) => (
          <div
            key={product.id}
            className="w-[180px] sm:w-[220px] shrink-0"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}
