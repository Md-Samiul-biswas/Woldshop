'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Star, ShoppingBag, Zap, Truck, ShieldCheck, PhoneCall, Check } from 'lucide-react';
import { Product } from '@/lib/types';
import { formatPrice, calculateDiscount } from '@/lib/utils';
import { useCart } from '@/lib/cartContext';

export default function ProductInfo({ product }: { product: Product }) {
  const router = useRouter();
  const { addToCart } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState<string>(
    product.attributes?.find((a) => a.name.toLowerCase() === 'color')?.options[0] || ''
  );
  const [selectedSize, setSelectedSize] = useState<string>(
    product.attributes?.find((a) => a.name.toLowerCase() === 'size' || a.name.toLowerCase() === 'strap')?.options[0] || ''
  );

  const discount = calculateDiscount(product.regular_price, product.price);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor, selectedSize);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedColor, selectedSize);
    router.push('/checkout');
  };

  return (
    <div className="flex flex-col space-y-4">
      {/* Title & Brand */}
      <div>
        <div className="flex items-center gap-2 mb-1.5">
          {product.brand && (
            <span className="text-xs font-bold text-[#02718f] uppercase tracking-wider bg-blue-50 px-2.5 py-0.5 rounded-full">
              {product.brand}
            </span>
          )}
          <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
            <Check className="w-3.5 h-3.5" /> In Stock
          </span>
        </div>

        <h1 className="text-xl sm:text-2xl md:text-3xl font-black text-gray-900 leading-tight">
          {product.name}
        </h1>

        {/* Rating & SKU */}
        <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
          <div className="flex items-center text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating)
                    ? 'fill-amber-400 text-amber-400'
                    : 'text-gray-300'
                }`}
              />
            ))}
            <span className="ml-1 text-gray-700 font-bold">{product.rating}</span>
            <span className="ml-1 text-gray-400">({product.rating_count} reviews)</span>
          </div>
          <span>•</span>
          {product.sku && <span>SKU: {product.sku}</span>}
        </div>
      </div>

      {/* Price Box */}
      <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 flex items-center justify-between">
        <div className="flex items-baseline gap-2">
          <span className="text-2xl sm:text-3xl font-black text-[#F26E1D]">
            {formatPrice(product.price)}
          </span>
          {product.regular_price > product.price && (
            <span className="text-sm sm:text-base text-gray-400 line-through font-semibold">
              {formatPrice(product.regular_price)}
            </span>
          )}
        </div>
        {discount > 0 && (
          <span className="bg-[#fff2ea] text-[#F26E1D] border border-orange-200 text-xs font-extrabold px-3 py-1 rounded-full">
            Save {discount}%
          </span>
        )}
      </div>

      {/* Short Description */}
      {product.short_description && (
        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
          {product.short_description}
        </p>
      )}

      {/* Attributes / Color Variant Selection */}
      {product.attributes?.map((attr) => (
        <div key={attr.name} className="space-y-2 pt-1">
          <label className="text-xs font-bold text-gray-800 uppercase tracking-wider block">
            {attr.name}: <span className="text-[#02718f] font-normal">{attr.name.toLowerCase() === 'color' ? selectedColor : selectedSize}</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {attr.options.map((opt) => {
              const isSelected =
                attr.name.toLowerCase() === 'color'
                  ? selectedColor === opt
                  : selectedSize === opt;

              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    if (attr.name.toLowerCase() === 'color') setSelectedColor(opt);
                    else setSelectedSize(opt);
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-all ${
                    isSelected
                      ? 'border-[#02718f] bg-[#02718f] text-white shadow-xs'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {/* Quantity & CTA Buttons */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-gray-700 uppercase">Quantity:</span>
          <div className="flex items-center border border-gray-200 rounded-lg bg-white overflow-hidden shadow-2xs">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="px-3 py-2 hover:bg-gray-100 text-gray-600 transition-colors font-bold text-sm"
              aria-label="Decrease"
            >
              -
            </button>
            <span className="px-4 py-2 text-xs font-bold text-gray-800 min-w-10 text-center">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="px-3 py-2 hover:bg-gray-100 text-gray-600 transition-colors font-bold text-sm"
              aria-label="Increase"
            >
              +
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <button
            onClick={handleAddToCart}
            className="w-full py-3.5 px-4 bg-white border-2 border-[#02718f] hover:bg-[#02718f]/5 text-[#02718f] rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-98 shadow-xs"
          >
            <ShoppingBag className="w-5 h-5" />
            ADD TO CART
          </button>

          <button
            onClick={handleBuyNow}
            className="w-full py-3.5 px-4 bg-[#F26E1D] hover:bg-[#d6590f] text-white rounded-xl font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-orange-500/25 transition-all active:scale-98"
          >
            <Zap className="w-5 h-5 fill-current" />
            BUY NOW (অর্ডার করুন)
          </button>
        </div>
      </div>

      {/* Call to Order Banner */}
      <div className="bg-[#fff9f5] border border-orange-200 rounded-xl p-3 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2 text-gray-800">
          <PhoneCall className="w-4 h-4 text-[#F26E1D]" />
          <span>ফোনে সরাসরি অর্ডার করতে কল করুন:</span>
        </div>
        <a
          href="tel:+8801800000000"
          className="font-black text-[#F26E1D] hover:underline"
        >
          01800-000000
        </a>
      </div>

      {/* Delivery Guarantee Info */}
      <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-100 text-xs text-gray-600 space-y-2">
        <div className="flex items-center gap-2">
          <Truck className="w-4 h-4 text-[#02718f] shrink-0" />
          <span>ডেলিভারি চার্জ: ঢাকার ভিতরে ৳৬০, ঢাকার বাইরে ৳১০০</span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>পণ্য হাতে পেয়ে চেক করে সম্পূর্ণ মূল্য পরিশোধ করার সুবিধা (ক্যাশ অন ডেলিভারি)</span>
        </div>
      </div>
    </div>
  );
}
