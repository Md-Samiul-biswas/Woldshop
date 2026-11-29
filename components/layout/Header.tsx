'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, ShoppingBag, PhoneCall, User, Menu } from 'lucide-react';
import { useCart } from '@/lib/cartContext';
import { formatPrice } from '@/lib/utils';
import { getStoreSettings, StoreSettings, DEFAULT_SETTINGS } from '@/lib/settings';

export default function Header() {
  const { totalItems, subtotal, setIsCartOpen, setIsSearchOpen } = useCart();
  const [settings, setSettings] = useState<StoreSettings>(DEFAULT_SETTINGS);

  const loadSettings = () => {
    setSettings(getStoreSettings());
  };

  useEffect(() => {
    loadSettings();
    const handleUpdate = () => loadSettings();
    window.addEventListener('shopworld_settings_updated', handleUpdate);
    return () => window.removeEventListener('shopworld_settings_updated', handleUpdate);
  }, []);

  return (
    <header className="w-full bg-white shadow-xs sticky top-0 z-40">
      {/* 1. Top Notice Bar */}
      <div className="bg-[#081621] text-gray-200 text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-gray-300">
              <PhoneCall className="w-3.5 h-3.5 text-[#F26E1D]" />
              Hotline: <strong className="text-white">{settings.hotline}</strong>
            </span>
            <span className="hidden sm:inline-block text-gray-400">|</span>
            <span className="hidden sm:inline-block text-gray-300">
              {settings.announcement}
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
          {settings.logoUrl ? (
            <div className="relative h-10 w-32">
              <Image
                src={settings.logoUrl}
                alt={settings.siteName}
                fill
                className="object-contain"
              />
            </div>
          ) : (
            <>
              <div className="bg-[#02718f] text-white p-2 rounded-xl group-hover:bg-[#015870] transition-colors shadow-sm">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-black tracking-tight text-[#081621] leading-none">
                  {settings.siteName}
                </span>
                <span className="text-[10px] tracking-widest text-gray-500 font-semibold uppercase mt-0.5">
                  {settings.tagline}
                </span>
              </div>
            </>
          )}
        </Link>

        {/* Search Bar Trigger */}
        <div className="flex-1 max-w-2xl mx-2 sm:mx-6">
          <div
            onClick={() => setIsSearchOpen(true)}
            className="flex items-center bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 cursor-pointer hover:border-gray-300 transition-colors text-gray-400 text-xs sm:text-sm"
          >
            <Search className="w-4 h-4 mr-2.5 text-gray-400 shrink-0" />
            <span className="flex-1 truncate">Search for products, smart watches, earbuds...</span>
            <button className="hidden sm:inline-block bg-[#02718f] text-white text-xs font-bold px-3 py-1.5 rounded-lg">
              Search
            </button>
          </div>
        </div>

        {/* User Account & Cart Button */}
        <div className="flex items-center gap-3">
          <Link
            href="/my-account"
            className="hidden sm:flex items-center gap-2 text-gray-600 hover:text-[#02718f] transition-colors px-2 py-1.5 rounded-xl hover:bg-gray-50"
          >
            <User className="w-5 h-5 text-gray-500" />
            <div className="text-left leading-tight hidden lg:block">
              <span className="text-[10px] text-gray-400 block font-medium">Welcome</span>
              <span className="text-xs font-bold text-gray-800">Account</span>
            </div>
          </Link>

          {/* Cart Drawer Trigger */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative flex items-center gap-2 bg-[#fff2ea] hover:bg-[#ffe6d6] text-[#F26E1D] px-3.5 py-2 rounded-xl transition-all border border-orange-100 shadow-2xs group cursor-pointer"
            aria-label="View Shopping Cart"
          >
            <ShoppingBag className="w-5 h-5 group-hover:scale-105 transition-transform" />
            <div className="text-left leading-none">
              <span className="text-[10px] uppercase font-bold text-[#F26E1D]/70 block mb-0.5">
                My Cart
              </span>
              <span className="text-xs font-black text-[#F26E1D]">
                {formatPrice(subtotal)}
              </span>
            </div>
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-[#F26E1D] text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-xs animate-bounce">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* 3. Category Navigation Menu */}
      <nav className="border-t border-gray-100 bg-white hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-6 overflow-x-auto text-xs font-semibold py-2.5">
          <Link
            href="/categories"
            className="flex items-center gap-1.5 text-[#02718f] font-bold hover:text-[#015870] transition-colors shrink-0"
          >
            <Menu className="w-4 h-4" />
            All Categories
          </Link>

          {settings.headerLinks.map((link) => (
            <Link
              key={link.id}
              href={link.url}
              className="text-gray-600 hover:text-[#02718f] transition-colors shrink-0 whitespace-nowrap"
            >
              {link.title}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
