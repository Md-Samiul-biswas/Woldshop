'use client';

import React, { useRef } from 'react';
import { Flame, ChevronLeft, ChevronRight } from 'lucide-react';
import { Product } from '@/lib/types';
import ProductCard from '@/components/product/ProductCard';

interface Props {
  liveProducts?: Product[];
}

export default function FlashDeals({ liveProducts = [] }: Props) {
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

  const dealProducts = liveProducts.filter((p) => p.is_flash_deal || p.price < p.regular_price);
  const displayProducts = dealProducts.length > 0 ? dealProducts : liveProducts;

  if (displayProducts.length === 0) {
    return null; // Don't render empty deals bar if store has 0 products
  }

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

        {displayProducts.length > 3 && (
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => scroll('left')}
              className="p-1.5 rounded-full bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 shadow-2xs transition-colors cursor-pointer active:scale-90"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-1.5 rounded-full bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 shadow-2xs transition-colors cursor-pointer active:scale-90"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scrollbar-none scroll-smooth pb-2"
      >
        {displayProducts.map((product) => (
          <div key={product.id} className="w-[180px] sm:w-[220px] shrink-0">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}
