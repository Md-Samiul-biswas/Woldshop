'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, X, ArrowRight } from 'lucide-react';
import { useCart } from '@/lib/cartContext';
import { Product } from '@/lib/types';
import { getClientProducts } from '@/lib/productsStorage';
import { formatPrice } from '@/lib/utils';

export default function SearchModal() {
  const { isSearchOpen, setIsSearchOpen } = useCart();
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState<Product[]>(() => getClientProducts());

  useEffect(() => {
    if (!isSearchOpen) return;
    async function fetchLiveProducts() {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        if (data.products && Array.isArray(data.products) && data.products.length > 0) {
          setProducts(data.products);
        }
      } catch (e) {
        console.warn('Search using cached products');
      }
    }
    fetchLiveProducts();
  }, [isSearchOpen]);

  const filteredProducts = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categories?.some((c) => c.name.toLowerCase().includes(q)) ||
        p.short_description?.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [query, products]);

  if (!isSearchOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 md:p-20">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={() => setIsSearchOpen(false)}
      />

      <div className="relative mx-auto max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden ring-1 ring-black/5 divide-y divide-gray-100">
        {/* Search Bar Input */}
        <div className="flex items-center px-4 py-3 bg-gray-50/50">
          <Search className="w-5 h-5 text-gray-400 shrink-0 mr-3" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products by title or keyword..."
            className="w-full bg-transparent text-gray-900 placeholder-gray-400 focus:outline-hidden text-base"
            autoFocus
          />
          <button
            onClick={() => setIsSearchOpen(false)}
            className="p-1.5 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-96 overflow-y-auto p-4">
          {query.trim() === '' ? (
            <div className="text-center py-8 text-gray-400">
              <p className="text-sm">Start typing to search products across your live catalog</p>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p className="text-sm font-medium">No products found matching &ldquo;{query}&rdquo;</p>
              <p className="text-xs text-gray-400 mt-1">Try another keyword or browse our categories.</p>
            </div>
          ) : (
            <div className="space-y-2">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                Products ({filteredProducts.length})
              </p>
              {filteredProducts.map((p) => (
                <Link
                  key={p.id}
                  href={`/product/${p.slug}`}
                  onClick={() => setIsSearchOpen(false)}
                  className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 transition-colors group"
                >
                  <div className="relative w-12 h-12 rounded-lg bg-gray-100 overflow-hidden shrink-0">
                    <Image
                      src={p.images[0]?.src || ''}
                      alt={p.name}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-gray-800 truncate group-hover:text-[#02718f]">
                      {p.name}
                    </h4>
                    <p className="text-xs text-[#F26E1D] font-bold mt-0.5">
                      {formatPrice(p.price)}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-[#02718f] transition-colors" />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
