'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShoppingBag, Mail, Phone, MapPin, ShieldCheck, Truck, RefreshCw, Headphones } from 'lucide-react';
import { getStoreSettings, StoreSettings, DEFAULT_SETTINGS } from '@/lib/settings';

export default function Footer() {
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
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-[#02718f] text-white p-2 rounded-xl shadow-xs">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <span className="text-2xl font-black tracking-tight text-white">
                {settings.siteName}
              </span>
            </Link>

            <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
              {settings.footerAbout}
            </p>

            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2 text-gray-300">
                <Phone className="w-4 h-4 text-[#F26E1D]" />
                <span>{settings.hotline} (10 AM - 10 PM)</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <Mail className="w-4 h-4 text-[#02718f]" />
                <span>{settings.email}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <MapPin className="w-4 h-4 text-emerald-500" />
                <span>{settings.address}</span>
              </div>
            </div>
          </div>

          {/* Col 2: Categories */}
          <div>
            <h5 className="text-white text-xs font-bold uppercase tracking-wider mb-4">
              Top Categories
            </h5>
            <ul className="space-y-2.5 text-xs text-gray-400">
              {settings.headerLinks.map((link) => (
                <li key={link.id}>
                  <Link href={link.url} className="hover:text-white transition-colors">
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Customer Service */}
          <div>
            <h5 className="text-white text-xs font-bold uppercase tracking-wider mb-4">
              Customer Service
            </h5>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li>
                <Link href="/shipping" className="hover:text-white transition-colors">
                  Shipping &amp; Delivery
                </Link>
              </li>
              <li>
                <Link href="/return-replacement" className="hover:text-white transition-colors">
                  Return &amp; Replacement
                </Link>
              </li>
              <li>
                <Link href="/payment" className="hover:text-white transition-colors">
                  Payment Methods
                </Link>
              </li>
              <li>
                <Link href="/support" className="hover:text-white transition-colors">
                  Help Center &amp; Support
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Information */}
          <div>
            <h5 className="text-white text-xs font-bold uppercase tracking-wider mb-4">
              Information
            </h5>
            <ul className="space-y-2.5 text-xs text-gray-400">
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
                  Terms &amp; Conditions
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

      {/* 3. Bottom Copyright Bar */}
      <div className="max-w-7xl mx-auto px-4 pt-6 border-t border-gray-800 text-[11px] text-gray-400 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} {settings.siteName}. All rights reserved.</p>
        <div className="flex items-center gap-2">
          <span>Payment Partners:</span>
          <span className="px-2 py-0.5 bg-gray-800 rounded-md text-white font-medium">bKash</span>
          <span className="px-2 py-0.5 bg-gray-800 rounded-md text-white font-medium">Nagad</span>
          <span className="px-2 py-0.5 bg-gray-800 rounded-md text-white font-medium">Rocket</span>
          <span className="px-2 py-0.5 bg-gray-800 rounded-md text-white font-medium">Cash on Delivery</span>
        </div>
      </div>
    </footer>
  );
}
