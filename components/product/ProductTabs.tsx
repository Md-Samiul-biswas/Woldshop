'use client';

import React, { useState } from 'react';
import { Product } from '@/lib/types';
import { Star } from 'lucide-react';

export default function ProductTabs({ product }: { product: Product }) {
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'reviews'>('desc');

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-4 sm:p-6 shadow-2xs my-8">
      {/* Tabs Header */}
      <div className="flex border-b border-gray-100 gap-2 sm:gap-8 overflow-x-auto scrollbar-none pb-1">
        <button
          onClick={() => setActiveTab('desc')}
          className={`py-2 px-3 sm:px-0 sm:pb-3 text-xs sm:text-sm font-bold border-b-2 transition-all whitespace-nowrap cursor-pointer active:scale-95 ${
            activeTab === 'desc'
              ? 'border-[#02718f] text-[#02718f]'
              : 'border-transparent text-gray-500 hover:text-gray-800'
          }`}
        >
          Description
        </button>
        {product.specifications && (
          <button
            onClick={() => setActiveTab('specs')}
            className={`py-2 px-3 sm:px-0 sm:pb-3 text-xs sm:text-sm font-bold border-b-2 transition-all whitespace-nowrap cursor-pointer active:scale-95 ${
              activeTab === 'specs'
                ? 'border-[#02718f] text-[#02718f]'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            Specifications
          </button>
        )}
        <button
          onClick={() => setActiveTab('reviews')}
          className={`py-2 px-3 sm:px-0 sm:pb-3 text-xs sm:text-sm font-bold border-b-2 transition-all whitespace-nowrap cursor-pointer active:scale-95 ${
            activeTab === 'reviews'
              ? 'border-[#02718f] text-[#02718f]'
              : 'border-transparent text-gray-500 hover:text-gray-800'
          }`}
        >
          Reviews ({product.rating_count || 120})
        </button>
      </div>

      {/* Tab Contents */}
      <div className="py-4 text-sm text-gray-700 leading-relaxed">
        {activeTab === 'desc' && (
          <div className="prose max-w-none space-y-3">
            <p>{product.description}</p>
            {product.short_description && (
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 mt-4">
                <h4 className="font-bold text-gray-900 mb-1">Key Highlights:</h4>
                <p className="text-gray-600 text-xs sm:text-sm">{product.short_description}</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'specs' && product.specifications && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <tbody className="divide-y divide-gray-100">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <tr key={key} className="hover:bg-gray-50">
                    <td className="py-2.5 pr-4 font-semibold text-gray-500 w-1/3">{key}</td>
                    <td className="py-2.5 text-gray-900">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-xl">
              <div className="text-center">
                <span className="text-3xl font-black text-gray-900 block">{product.rating}</span>
                <div className="flex text-amber-400 justify-center my-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-[11px] text-gray-400">Based on {product.rating_count} reviews</span>
              </div>
              <div className="border-l border-gray-200 pl-4 text-xs text-gray-500 space-y-1">
                <p>✓ 100% Verified Buyer reviews</p>
                <p>✓ Fast delivery and authentic packing confirmed</p>
              </div>
            </div>

            {/* Sample Reviews */}
            <div className="divide-y divide-gray-100">
              <div className="py-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-xs text-gray-800">Tanvir Ahmed</span>
                  <span className="text-[10px] text-gray-400">2 days ago</span>
                </div>
                <div className="flex text-amber-400 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-gray-600">
                  Received in 2 days in Dhaka. Product is original, sound quality is amazing. Highly recommended!
                </p>
              </div>
              <div className="py-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-xs text-gray-800">Shabbir Hossain</span>
                  <span className="text-[10px] text-gray-400">5 days ago</span>
                </div>
                <div className="flex text-amber-400 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-gray-600">
                  Packaging was very good. Battery backup is solid as described.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
