'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Package, Plus, Trash2, Search, RefreshCw, ExternalLink, AlertCircle } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { Product } from '@/lib/types';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [deletingId, setDeletingId] = useState<number | string | null>(null);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/products');
      const data = await res.json();
      if (data.products) setProducts(data.products);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id: number | string, name: string) => {
    if (!confirm(`আপনি কি নিশ্চিত যে "${name}" প্রোডাক্টটি ওয়ার্ডপ্রেস এবং স্টোরফ্রন্ট উভয় জায়গা থেকেই ডিলিট করতে চান?`)) return;
    
    try {
      setDeletingId(id);
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setProducts((prev) => prev.filter((p) => p.id !== id));
      } else {
        alert('প্রোডাক্ট ডিলিট করতে সমস্যা হয়েছে: ' + (data.error || 'Unknown error'));
      }
    } catch (e) {
      console.error(e);
      alert('সার্ভার এরর! দয়া করে আবার চেষ্টা করুন।');
    } finally {
      setDeletingId(null);
    }
  };

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.categories.some((c) => c.name.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      {/* Title & Add CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">
            লাইভ প্রোডাক্ট ক্যাটালগ (WooCommerce Sync)
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            ওয়ার্ডপ্রেস ও CJdropshipping-এর সাথে সরাসরি লাইভ অটো-সিঙ্ক যুক্ত
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={fetchProducts}
            className="p-2.5 bg-white border border-gray-200 hover:border-gray-300 rounded-xl text-gray-600 shadow-2xs transition-colors flex items-center gap-1.5 text-xs font-semibold"
            title="Refresh Products"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-[#02718f]' : ''}`} />
            রিফ্রেশ
          </button>

          <Link
            href="/admin/products/new"
            className="flex items-center gap-1.5 bg-[#02718f] hover:bg-[#038cb2] text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs transition-colors"
          >
            <Plus className="w-4 h-4" /> Add Product
          </Link>
        </div>
      </div>

      {/* Search & Counter */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative max-w-sm w-full">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="প্রোডাক্ট বা ক্যাটাগরির নাম খুঁজুন..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-800 focus:outline-hidden focus:border-[#02718f] focus:bg-white transition-all"
          />
        </div>

        <div className="text-xs text-gray-500 font-medium">
          মোট লাইভ প্রোডাক্ট: <strong className="text-gray-900">{filtered.length} টি</strong>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-2xs overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-gray-400 text-xs flex flex-col items-center gap-2">
            <RefreshCw className="w-6 h-6 animate-spin text-[#02718f]" />
            <span>ওয়ার্ডপ্রেস ব্যাকএন্ড থেকে লাইভ প্রোডাক্ট লোড হচ্ছে...</span>
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-16 text-center text-gray-500 space-y-3">
            <Package className="w-12 h-12 text-gray-300 mx-auto" />
            <h3 className="text-base font-bold text-gray-800">কোনো প্রোডাক্ট পাওয়া যায়নি</h3>
            <p className="text-xs text-gray-400 max-w-sm mx-auto">
              আপনার ওয়ার্ডপ্রেস বা CJdropshipping-এ কোনো প্রোডাক্ট আপলোড করা হলে তা এখানে স্বয়ংক্রিয়ভাবে দেখাবে।
            </p>
            <Link
              href="/admin/products/new"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#02718f] text-white text-xs font-bold rounded-xl shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" /> নতুন প্রোডাক্ট যোগ করুন
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/75 text-gray-400 font-bold uppercase text-[10px] tracking-wider">
                  <th className="py-3 px-4">Product Info</th>
                  <th className="py-3 px-4">Categories</th>
                  <th className="py-3 px-4">Price</th>
                  <th className="py-3 px-4">Stock</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50/60 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-gray-100 border border-gray-200 overflow-hidden shrink-0 relative">
                          <Image
                            src={product.images[0]?.src || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200'}
                            alt={product.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <p className="font-bold text-gray-900 line-clamp-1 max-w-xs sm:max-w-md">
                            {product.name}
                          </p>
                          <span className="text-[10px] text-gray-400 font-mono">
                            ID: #{product.id} • Slug: {product.slug}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex flex-wrap gap-1">
                        {product.categories.map((c) => (
                          <span
                            key={c.id}
                            className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-md text-[10px] font-medium"
                          >
                            {c.name}
                          </span>
                        ))}
                      </div>
                    </td>

                    <td className="py-3.5 px-4 font-bold text-gray-900">
                      {formatPrice(product.price)}
                      {product.regular_price > product.price && (
                        <span className="block text-[10px] text-gray-400 line-through font-normal">
                          {formatPrice(product.regular_price)}
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          product.in_stock
                            ? 'bg-emerald-50 text-emerald-600'
                            : 'bg-red-50 text-red-600'
                        }`}
                      >
                        {product.in_stock ? 'In Stock' : 'Out of Stock'}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/product/${product.slug}`}
                          target="_blank"
                          className="p-1.5 text-gray-400 hover:text-[#02718f] hover:bg-gray-100 rounded-lg transition-colors"
                          title="View on Storefront"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleDelete(product.id, product.name)}
                          disabled={deletingId === product.id}
                          className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                          title="Delete from WooCommerce"
                        >
                          <Trash2 className={`w-4 h-4 ${deletingId === product.id ? 'animate-spin' : ''}`} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
