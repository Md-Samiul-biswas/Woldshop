'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '@/lib/cartContext';
import { formatPrice } from '@/lib/utils';

export default function CartPage() {
  const { items, subtotal, totalItems, updateQuantity, removeFromCart, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h1 className="text-2xl font-black text-gray-900 mb-2">Your Shopping Cart is Empty</h1>
        <p className="text-sm text-gray-500 mb-6">
          Looks like you haven&apos;t added any gadgets or accessories yet.
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#02718f] hover:bg-[#015870] text-white rounded-xl font-bold text-sm shadow-md transition-all"
        >
          Browse Products <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900">
          Shopping Cart ({totalItems})
        </h1>
        <button
          onClick={clearCart}
          className="text-xs text-red-500 hover:text-red-700 font-semibold"
        >
          Clear All
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items Table / Cards */}
        <div className="lg:col-span-2 space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white p-4 rounded-2xl border border-gray-100 shadow-2xs flex gap-4 items-center"
            >
              <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-gray-50 shrink-0 border border-gray-100">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              </div>

              <div className="flex-1 min-w-0">
                <Link
                  href={`/product/${item.slug}`}
                  className="text-sm font-bold text-gray-800 hover:text-[#02718f] line-clamp-1"
                >
                  {item.name}
                </Link>
                {(item.selectedColor || item.selectedSize) && (
                  <p className="text-xs text-gray-400 mt-0.5">
                    {item.selectedColor && `Color: ${item.selectedColor}`}
                    {item.selectedColor && item.selectedSize && ' | '}
                    {item.selectedSize && `Size: ${item.selectedSize}`}
                  </p>
                )}
                <span className="text-sm font-black text-[#F26E1D] block mt-1">
                  {formatPrice(item.price)}
                </span>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center border border-gray-200 rounded-lg bg-gray-50">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="p-1.5 hover:bg-gray-200 text-gray-600 transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-2.5 text-xs font-bold text-gray-800 min-w-8 text-center">
                  {item.quantity}
                </span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="p-1.5 hover:bg-gray-200 text-gray-600 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Subtotal & Delete */}
              <div className="text-right shrink-0">
                <span className="text-sm font-black text-gray-900 block mb-1">
                  {formatPrice(item.price * item.quantity)}
                </span>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                  aria-label="Remove"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary Box */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-2xs h-fit space-y-4">
          <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-3">
            Order Summary
          </h2>

          <div className="space-y-2 text-sm text-gray-600">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-bold text-gray-900">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-xs text-gray-400">
              <span>Estimated Shipping</span>
              <span>Calculated at checkout</span>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-3 flex justify-between items-baseline">
            <span className="font-bold text-base text-gray-900">Total</span>
            <span className="font-black text-2xl text-[#F26E1D]">{formatPrice(subtotal)}</span>
          </div>

          <Link
            href="/checkout"
            className="w-full py-3.5 bg-[#F26E1D] hover:bg-[#d6590f] text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-orange-500/25 transition-all"
          >
            PROCEED TO CHECKOUT <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            href="/shop"
            className="w-full py-2.5 block text-center text-xs font-semibold text-gray-500 hover:text-gray-800"
          >
            &larr; Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
