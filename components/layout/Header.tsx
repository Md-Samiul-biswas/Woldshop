'use client';

import React from 'react';
import Link from 'next/link';
import { Search, ShoppingBag, PhoneCall, User, Menu } from 'lucide-react';
import { useCart } from '@/lib/cartContext';
import { CATEGORIES } from '@/lib/mockData';
import { formatPrice } from '@/lib/utils';

export default function Header() {
  const { totalItems, subtotal, setIsCartOpen, setIsSearchOpen } = useCart();

  return (
    <header className="w-full bg-white shadow-xs sticky top-0 z-40">
      {/* 1. Top Notice Bar */}
      <div className="bg-[#081621] text-gray-200 text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-gray-300">
              <PhoneCall className="w-3.5 h-3.5 text-[#F26E1D]" />
              Hotline: <strong className="text-white">+880 1800-000000</strong>
            </span>
            <span className="hidden sm:inline-block text-gray-400">|</span>
            <span className="hidden sm:inline-block text-gray-300">
              Cash on Delivery Available Across Bangladesh
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <Link href="/shipping" className="hover:text-white transition-colors">
              Delivery Info
            </Link>
            <span>|</span>
            <Link href="/support" className="hover:text-white transition-colors">
              Help Center
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Main Header Row */}
      <div className="max-w-7xl mx-auto px-4 py-3 sm:py-4 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0 group">
          <div className="bg-[#02718f] text-white p-2 rounded-xl group-hover:bg-[#015870] transition-colors shadow-sm">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl sm:text-2xl font-black tracking-tight text-[#081621] leading-none">
              SHOP<span className="text-[#F26E1D]">WORLD</span>
            </span>
            <span className="text-[10px] tracking-widest text-gray-500 font-semibold uppercase mt-0.5">
              Premium Shopping
            </span>
          </div>
        </Link>

        {/* Search Bar Trigger */}
        <div className="flex-1 max-w-2xl mx-2 sm:mx-6">
          <div
            onClick={() => setIsSearchOpen(true)}
            className="w-full flex items-center bg-gray-50 border border-gray-300 hover:border-[#02718f] rounded-full px-4 py-2 cursor-pointer transition-colors shadow-2xs group"
          >
            <Search className="w-4 h-4 text-gray-400 group-hover:text-[#02718f] mr-2.5 shrink-0 transition-colors" />
            <span className="text-xs sm:text-sm text-gray-400 truncate select-none">
              Search for products, smart watches, earbuds...
            </span>
            <span className="ml-auto bg-[#02718f] hover:bg-[#015870] text-white text-xs px-3.5 py-1.5 rounded-full font-medium hidden sm:inline-block shrink-0 transition-colors">
              Search
            </span>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          {/* User Account Link */}
          <Link
            href="/my-account"
            className="hidden md:flex items-center gap-2 text-gray-700 hover:text-[#02718f] transition-colors"
          >
            <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
              <User className="w-5 h-5 text-gray-600" />
            </div>
            <div className="text-left hidden lg:block">
              <span className="text-[11px] text-gray-400 block leading-tight">Welcome</span>
              <span className="text-xs font-bold text-gray-800">Account</span>
            </div>
          </Link>

          {/* Cart Icon Trigger */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-2 bg-[#fff2ea] hover:bg-[#ffe6d6] border border-[#fbd3b9] p-2 sm:px-3 sm:py-2 rounded-xl transition-all group cursor-pointer"
            aria-label="Open Cart"
          >
            <div className="relative">
              <ShoppingBag className="w-5 h-5 text-[#F26E1D] group-hover:scale-110 transition-transform" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#F26E1D] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                  {totalItems}
                </span>
              )}
            </div>
            <div className="text-left hidden sm:block">
              <span className="text-[10px] text-gray-500 uppercase font-semibold block leading-tight">
                My Cart
              </span>
              <span className="text-xs font-black text-[#081621]">
                {formatPrice(subtotal)}
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* 3. Horizontal Categories Bar */}
      <nav className="border-t border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-6 overflow-x-auto scrollbar-none py-2 text-xs sm:text-sm font-semibold text-gray-700">
          <Link
            href="/shop"
            className="flex items-center gap-1.5 text-[#02718f] hover:text-[#015870] shrink-0 font-bold"
          >
            <Menu className="w-4 h-4" />
            All Categories
          </Link>

          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/product-category/${cat.slug}`}
              className="shrink-0 hover:text-[#02718f] transition-colors py-1 whitespace-nowrap"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
