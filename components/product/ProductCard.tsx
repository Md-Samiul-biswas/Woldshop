'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Star, ExternalLink, Tag } from 'lucide-react';
import { Product } from '@/lib/types';
import { formatPrice, calculateDiscount } from '@/lib/utils';

export default function ProductCard({ product }: { product: Product }) {
  const discount = calculateDiscount(product.regular_price, product.price);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 hover:border-orange-200 shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col overflow-hidden group">
      {/* 1. Image & Badges */}
      <Link href={`/product/${product.slug}`} className="relative aspect-square w-full bg-gray-50 overflow-hidden block">
        <Image
          src={product.images[0]?.src || ''}
          alt={product.images[0]?.alt || product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Discount Badge */}
        {discount > 0 && (
          <span className="absolute top-2 left-2 bg-[#F26E1D] text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-xs flex items-center gap-0.5">
            <Tag className="w-2.5 h-2.5" /> -{discount}%
          </span>
        )}

        <span className="absolute bottom-2 right-2 bg-black/60 backdrop-blur-xs text-white text-[9px] font-bold px-2 py-0.5 rounded-md">
          AliExpress Deal
        </span>
      </Link>

      {/* 2. Content */}
      <div className="p-3 sm:p-4 flex flex-col flex-1">
        {/* Category & Brand */}
        <div className="flex items-center justify-between text-[10px] sm:text-[11px] text-gray-400 mb-1">
          <span className="truncate">{product.categories[0]?.name || 'Top Pick'}</span>
          <span className="font-semibold text-emerald-600 text-[10px] shrink-0">Verified</span>
        </div>

        {/* Title */}
        <Link
          href={`/product/${product.slug}`}
          className="text-xs sm:text-sm font-bold text-gray-800 group-hover:text-[#F26E1D] line-clamp-2 leading-snug transition-colors mb-2 min-h-[2.5rem]"
          title={product.name}
        >
          {product.name}
        </Link>

        {/* Star Rating */}
        <div className="flex items-center gap-1 mb-2">
          <div className="flex text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${
                  i < Math.floor(product.rating || 5)
                    ? 'fill-amber-400 text-amber-400'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-[10px] text-gray-500 font-bold ml-0.5">
            {product.rating || 4.9}
          </span>
        </div>

        {/* Price & Full-Width Thumb-Friendly View Deal CTA */}
        <div className="mt-auto pt-2 border-t border-gray-100 flex flex-col gap-2">
          <div className="flex items-baseline justify-between gap-1">
            <span className="text-sm sm:text-base font-black text-[#F26E1D] leading-tight">
              {formatPrice(product.price)}
            </span>
            {product.regular_price > product.price && (
              <span className="text-[10px] sm:text-[11px] text-gray-400 line-through">
                {formatPrice(product.regular_price)}
              </span>
            )}
          </div>

          <Link
            href={`/product/${product.slug}`}
            className="w-full py-2 px-3 bg-gradient-to-r from-[#F26E1D] to-[#ff4747] hover:from-[#d8580b] hover:to-[#e03535] active:scale-95 text-white rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all shadow-xs"
            aria-label="View AliExpress Deal"
          >
            <span>Buy on AliExpress</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </Link>
        </div>
      </div>
    </div>
  );
}
