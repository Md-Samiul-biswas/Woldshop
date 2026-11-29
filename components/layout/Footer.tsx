'use client';

import React from 'react';
import Link from 'next/link';
import { ShoppingBag, Mail, Phone, MapPin, ShieldCheck, Truck, RefreshCw, Headphones } from 'lucide-react';
import { CATEGORIES } from '@/lib/mockData';

export default function Footer() {
  return (
    <footer className="bg-[#081621] text-gray-300 pt-12 pb-24 md:pb-12 border-t border-gray-800">
      {/* 1. Value Proposition Features */}
      <div className="max-w-7xl mx-auto px-4 pb-10 border-b border-gray-800">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#02718f]/20 flex items-center justify-center shrink-0 text-[#02718f]">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white text-sm font-bold">Fast Nationwide Shipping</h4>
              <p className="text-xs text-gray-400 mt-0.5">Prompt delivery across BD</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#F26E1D]/20 flex items-center justify-center shrink-0 text-[#F26E1D]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white text-sm font-bold">100% Authentic Quality</h4>
              <p className="text-xs text-gray-400 mt-0.5">Checked & verified items</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#02718f]/20 flex items-center justify-center shrink-0 text-[#02718f]">
              <RefreshCw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white text-sm font-bold">7-Day Easy Return</h4>
              <p className="text-xs text-gray-400 mt-0.5">Hassle-free replacement</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#F26E1D]/20 flex items-center justify-center shrink-0 text-[#F26E1D]">
              <Headphones className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white text-sm font-bold">Dedicated 24/7 Support</h4>
              <p className="text-xs text-gray-400 mt-0.5">Quick customer assistance</p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Col 1: About */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-[#02718f] text-white p-2 rounded-xl">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <span className="text-2xl font-black tracking-tight text-white">
                SHOP<span className="text-[#F26E1D]">WORLD</span>
              </span>
            </Link>
            <p className="text-xs text-gray-400 leading-relaxed pr-6">
              ShopWorld is a trusted online marketplace and modern lifestyle e-commerce platform. We deliver smart electronics, kitchen appliances, and gadgets with lightning-fast delivery and secure checkout.
            </p>
            <div className="space-y-2 text-xs text-gray-300">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#F26E1D]" />
                <span>+880 1800-000000 (10 AM - 10 PM)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#02718f]" />
                <span>support@shopworld.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gray-400" />
                <span>Dhaka, Bangladesh</span>
              </div>
            </div>
          </div>

          {/* Col 2: Categories */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4 border-b border-gray-800 pb-2">
              Top Categories
            </h4>
            <ul className="space-y-2 text-xs text-gray-400">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/product-category/${cat.slug}`}
                    className="hover:text-white transition-colors flex items-center justify-between"
                  >
                    <span>{cat.name}</span>
                    <span className="text-gray-600">({cat.count})</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Customer Care */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4 border-b border-gray-800 pb-2">
              Customer Service
            </h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li>
                <Link href="/shipping" className="hover:text-white transition-colors">
                  Shipping & Delivery
                </Link>
              </li>
              <li>
                <Link href="/return-replacement" className="hover:text-white transition-colors">
                  Return & Replacement
                </Link>
              </li>
              <li>
                <Link href="/payment" className="hover:text-white transition-colors">
                  Payment Methods
                </Link>
              </li>
              <li>
                <Link href="/support" className="hover:text-white transition-colors">
                  Help Center & Support
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Legal & Policies */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4 border-b border-gray-800 pb-2">
              Information
            </h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li>
                <Link href="/about-us" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-conditions" className="hover:text-white transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/cookie-policy" className="hover:text-white transition-colors">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/my-account" className="hover:text-white transition-colors">
                  My Account
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* 3. Bottom Bar */}
      <div className="max-w-7xl mx-auto px-4 pt-6 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
        <p>© {new Date().getFullYear()} ShopWorld. All rights reserved.</p>
        <div className="flex items-center gap-3">
          <span className="text-gray-400 text-xs">Payment Partners:</span>
          <span className="bg-gray-800 text-gray-300 px-2 py-0.5 rounded text-[10px] font-bold">bKash</span>
          <span className="bg-gray-800 text-gray-300 px-2 py-0.5 rounded text-[10px] font-bold">Nagad</span>
          <span className="bg-gray-800 text-gray-300 px-2 py-0.5 rounded text-[10px] font-bold">Rocket</span>
          <span className="bg-gray-800 text-gray-300 px-2 py-0.5 rounded text-[10px] font-bold">Cash on Delivery</span>
        </div>
      </div>
    </footer>
  );
}
