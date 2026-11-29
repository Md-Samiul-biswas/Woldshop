import React from 'react';
import Link from 'next/link';
import { User, Package, MapPin, Heart } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'My Account | ShopWorld',
  robots: {
    index: false,
    follow: false,
  },
};

export default function MyAccountPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-[#02718f] text-white rounded-full flex items-center justify-center">
          <User className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-gray-900">Welcome to Your Account</h1>
          <p className="text-xs text-gray-500">Manage your orders and saved shipping details</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-2xs">
          <Package className="w-6 h-6 text-[#F26E1D] mb-2" />
          <h3 className="font-bold text-sm text-gray-800">My Orders</h3>
          <p className="text-xs text-gray-400 mt-0.5">Track your past &amp; ongoing deliveries</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-2xs">
          <MapPin className="w-6 h-6 text-[#02718f] mb-2" />
          <h3 className="font-bold text-sm text-gray-800">Saved Addresses</h3>
          <p className="text-xs text-gray-400 mt-0.5">Manage delivery addresses</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-2xs">
          <Heart className="w-6 h-6 text-pink-500 mb-2" />
          <h3 className="font-bold text-sm text-gray-800">Wishlist</h3>
          <p className="text-xs text-gray-400 mt-0.5">View your saved favorite products</p>
        </div>
      </div>
    </div>
  );
}
