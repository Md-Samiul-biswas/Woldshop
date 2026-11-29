'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, ShoppingBag, PhoneCall, User, Menu, Flame, ExternalLink } from 'lucide-react';
import { useCart } from '@/lib/cartContext';
import { getStoreSettings, StoreSettings, DEFAULT_SETTINGS } from '@/lib/settings';

export default function Header() {
  const { setIsSearchOpen } = useCart();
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
      <div className="bg-[#081621] text-gray-200 text-[11px] sm:text-xs py-1.5 px-3 sm:px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-4 truncate">
            <span className="flex items-center gap-1.5 text-orange-400 font-bold shrink-0">
              <Flame className="w-3.5 h-3.5 fill-current animate-pulse" />
              HOT DEALS:
            </span>
            <span className="text-gray-300 truncate">
              {settings.announcement || 'Direct Factory Deals with Global Tracked Delivery'}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-xs shrink-0">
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
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3.5 flex items-center justify-between gap-3 sm:gap-4">
        {/* Brand / Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0 group">
          {settings.logoUrl ? (
            <div className="relative h-9 sm:h-10 w-28 sm:w-32">
              <Image
                src={settings.logoUrl}
                alt={settings.siteName}
                fill
                className="object-contain"
                priority
              />
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-br from-[#02718f] to-[#015870] text-white p-2 rounded-xl shadow-xs group-hover:scale-105 transition-transform">
                <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg sm:text-2xl font-black tracking-tight text-[#081621] leading-none">
                  {settings.siteName}
                </span>
                <span className="text-[9px] sm:text-[10px] tracking-widest text-[#F26E1D] font-bold uppercase mt-0.5">
                  AliExpress Affiliate Hub
                </span>
              </div>
            </div>
          )}
        </Link>

        {/* Desktop Search Bar Trigger */}
        <div className="hidden sm:block flex-1 max-w-xl mx-2 sm:mx-6">
          <div
            onClick={() => setIsSearchOpen(true)}
            className="flex items-center bg-gray-50 border border-gray-200/90 rounded-2xl px-4 py-2.5 cursor-pointer hover:border-[#02718f] transition-colors text-gray-400 text-xs sm:text-sm shadow-2xs"
          >
            <Search className="w-4 h-4 mr-2.5 text-gray-400 shrink-0" />
            <span className="flex-1 truncate">Search smart watches, wireless audio, blenders...</span>
            <span className="bg-[#02718f] text-white text-[11px] font-bold px-3 py-1 rounded-lg">
              Search
            </span>
          </div>
        </div>

        {/* Right Action Icons (Mobile Search & Deals Button) */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Mobile Search Icon Button */}
          <button
            onClick={() => setIsSearchOpen(true)}
            className="sm:hidden p-2 rounded-xl bg-gray-100 text-gray-700 hover:text-[#02718f] transition-colors active:scale-95"
            aria-label="Search"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* All Deals Link */}
          <Link
            href="/shop"
            className="flex items-center gap-1.5 bg-gradient-to-r from-[#F26E1D] to-[#ff4747] text-white px-3 sm:px-4 py-2 rounded-xl text-xs font-black shadow-xs hover:shadow-md transition-all active:scale-95 shrink-0"
          >
            <Flame className="w-4 h-4 fill-current" />
            <span>Top Deals</span>
            <ExternalLink className="w-3 h-3 hidden sm:inline-block" />
          </Link>
        </div>
      </div>

      {/* 3. Category Navigation Menu (Desktop & Tablet) */}
      <nav className="border-t border-gray-100 bg-white hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-6 overflow-x-auto text-xs font-semibold py-2.5 scrollbar-none">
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
