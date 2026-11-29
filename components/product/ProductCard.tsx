'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Star, ShoppingBag } from 'lucide-react';
import { Product } from '@/lib/types';
import { formatPrice, calculateDiscount } from '@/lib/utils';
import { useCart } from '@/lib/cartContext';

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const discount = calculateDiscount(product.regular_price, product.price);

  return (
    <div className="bg-white rounded-xl border border-gray-100 hover:border-gray-200 shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col overflow-hidden group">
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
          <span className="absolute top-2 left-2 bg-[#F26E1D] text-white text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full shadow-xs">
            -{discount}%
          </span>
        )}

        {/* Stock Badge */}
        {product.stock_status === 'outofstock' && (
          <span className="absolute top-2 right-2 bg-gray-800 text-white text-[10px] font-semibold px-2 py-0.5 rounded-md">
            Out of Stock
          </span>
        )}
      </Link>

      {/* 2. Content */}
      <div className="p-3 sm:p-4 flex flex-col flex-1">
        {/* Category & Brand */}
        <div className="flex items-center justify-between text-[11px] text-gray-400 mb-1">
          <span className="truncate">{product.categories[0]?.name || 'Gadget'}</span>
          {product.brand && <span className="font-medium text-gray-500">{product.brand}</span>}
        </div>

        {/* Title */}
        <Link
          href={`/product/${product.slug}`}
          className="text-xs sm:text-sm font-semibold text-gray-800 group-hover:text-[#02718f] line-clamp-2 leading-snug transition-colors mb-2 min-h-[2.5rem]"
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
                  i < Math.floor(product.rating)
                    ? 'fill-amber-400 text-amber-400'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-[10px] text-gray-400 font-medium">
            ({product.rating_count})
          </span>
        </div>

        {/* Price & Add to Cart Button */}
        <div className="mt-auto pt-2 border-t border-gray-50 flex items-center justify-between gap-1">
          <div className="flex flex-col">
            <span className="text-sm sm:text-base font-extrabold text-[#F26E1D] leading-tight">
              {formatPrice(product.price)}
            </span>
            {product.regular_price > product.price && (
              <span className="text-[11px] text-gray-400 line-through">
                {formatPrice(product.regular_price)}
              </span>
            )}
          </div>

          <button
            onClick={() => addToCart(product, 1)}
            disabled={product.stock_status === 'outofstock'}
            className="p-2 sm:px-3 sm:py-1.5 bg-[#02718f] hover:bg-[#015870] active:scale-95 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-2xs"
            aria-label="Add to cart"
            title="Add to cart"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Add</span>
          </button>
        </div>
      </div>
    </div>
  );
}
