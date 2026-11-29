'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Grid, Search, Flame, HelpCircle } from 'lucide-react';
import { useCart } from '@/lib/cartContext';

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { setIsSearchOpen } = useCart();

  const navItems = [
    { label: 'Home', href: '/', icon: Home },
    { label: 'Deals', href: '/shop', icon: Flame },
    { label: 'Search', action: () => setIsSearchOpen(true), icon: Search },
    { label: 'Categories', href: '/categories', icon: Grid },
    { label: 'Support', href: '/support', icon: HelpCircle },
  ];

  return (
    <div className="fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-md border-t border-gray-200/90 z-40 md:hidden py-1.5 px-3 shadow-2xl safe-area-pb">
      <div className="flex items-center justify-around">
        {navItems.map((item, idx) => {
          const Icon = item.icon;
          const isActive = item.href ? pathname === item.href : false;

          if (item.action) {
            return (
              <button
                key={idx}
                onClick={item.action}
                className="flex flex-col items-center justify-center py-1 px-2 text-gray-500 hover:text-[#02718f] transition-colors cursor-pointer active:scale-95"
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] mt-0.5 font-medium">{item.label}</span>
              </button>
            );
          }

          return (
            <Link
              key={idx}
              href={item.href!}
              className={`flex flex-col items-center justify-center py-1 px-2 transition-colors active:scale-95 ${
                isActive ? 'text-[#02718f] font-black' : 'text-gray-500 hover:text-[#02718f]'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : ''}`} />
              <span className="text-[10px] mt-0.5 font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
