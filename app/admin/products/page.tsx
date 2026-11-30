'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Package, Plus, Trash2, Search, RefreshCw, ExternalLink, Link2, Star, CheckCircle2 } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { Product } from '@/lib/types';
import { getClientProducts, deleteClientProduct } from '@/lib/productsStorage';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [deletingId, setDeletingId] = useState<number | string | null>(null);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      // 1. Load client cached products immediately
      const clientProds = getClientProducts();
      if (clientProds.length > 0) {
        setProducts(clientProds);
      }

      // 2. Refresh from API
      const res = await fetch('/api/products');
      const data = await res.json();
      if (data.products && data.products.length > 0) {
        setProducts(data.products);
      }
    } catch (e) {
      console.warn('Using client products fallback');
      setProducts(getClientProducts());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id: number | string, name: string) => {
    if (!confirm(`আপনি কি নিশ্চিত যে "${name}" প্রোডাক্টটি তালিকা থেকে ডিলিট করতে চান?`)) return;

    try {
      setDeletingId(id);
      // 1. Delete from client storage
      const updated = deleteClientProduct(id);
      setProducts(updated);

      // 2. Call delete API
      await fetch(`/api/products/${id}`, { method: 'DELETE' });
    } catch (e) {
      console.error(e);
    } finally {
      setDeletingId(null);
    }
  };

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.categories?.some((c) => c.name.toLowerCase().includes(query.toLowerCase())) ||
      (p.brand && p.brand.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      {/* Title & Add CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">
            AliExpress অ্যাফিলিয়েট প্রোডাক্ট ক্যাটালগ
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            সরাসরি Next.js ম্যানেজড — কোনো ওয়ার্ডপ্রেস ছাড়াই লাইভ অ্যাফিলিয়েট ট্র্যাকিং
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={fetchProducts}
            className="p-2.5 bg-white border border-gray-200 hover:border-gray-300 rounded-xl text-gray-600 shadow-2xs transition-colors flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
            title="Refresh Products"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-[#F26E1D]' : ''}`} />
            রিফ্রেশ
          </button>

          <Link
            href="/admin/products/new"
            className="flex items-center gap-1.5 bg-gradient-to-r from-[#F26E1D] to-[#ff4747] hover:from-[#d8580b] hover:to-[#e03535] text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs transition-colors"
          >
            <Plus className="w-4 h-4" /> Add AliExpress Product
          </Link>
        </div>
      </div>

      {/* Search & Counter */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative max-w-sm w-full">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="প্রোডাক্ট বা ব্র্যান্ড বা ক্যাটাগরি খুঁজুন..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-800 focus:outline-hidden focus:border-[#F26E1D] focus:bg-white transition-all"
          />
        </div>

        <div className="text-xs text-gray-500 font-medium">
          মোট লাইভ প্রোডাক্ট: <strong className="text-gray-900">{filtered.length} টি</strong>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-2xs overflow-hidden">
        {loading && products.length === 0 ? (
          <div className="p-12 text-center text-gray-400 text-xs flex flex-col items-center gap-2">
            <RefreshCw className="w-6 h-6 animate-spin text-[#F26E1D]" />
            <span>প্রোডাক্ট লোড হচ্ছে...</span>
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-16 text-center text-gray-500 space-y-3">
            <Package className="w-12 h-12 text-gray-300 mx-auto" />
            <h3 className="text-base font-bold text-gray-800">কোনো প্রোডাক্ট পাওয়া যায়নি</h3>
            <p className="text-xs text-gray-400 max-w-sm mx-auto">
              নতুন AliExpress প্রোডাক্ট যুক্ত করতে নিচের বাটনে ক্লিক করুন।
            </p>
            <Link
              href="/admin/products/new"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#F26E1D] text-white text-xs font-bold rounded-xl shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" /> নতুন প্রোডাক্ট যোগ করুন
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/75 text-gray-400 font-bold uppercase text-[10px] tracking-wider">
                  <th className="py-3 px-4">Product &amp; Supplier</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Deal Price ($)</th>
                  <th className="py-3 px-4">AliExpress Affiliate Link</th>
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
                            src={product.images?.[0]?.src || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200'}
                            alt={product.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <p className="font-bold text-gray-900 line-clamp-1 max-w-xs sm:max-w-md">
                            {product.name}
                          </p>
                          <div className="flex items-center gap-2 mt-0.5 text-[10px] text-gray-500">
                            <span className="font-semibold text-emerald-700">
                              {product.seller_name || product.brand || 'AliExpress Supplier'}
                            </span>
                            <span>•</span>
                            <span className="flex items-center gap-0.5 text-amber-500 font-bold">
                              <Star className="w-3 h-3 fill-amber-500" /> {product.rating || 4.9}
                            </span>
                            {product.orders_count && (
                              <>
                                <span>•</span>
                                <span className="text-gray-400">{product.orders_count}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded-md text-[10px] font-semibold">
                        {product.categories?.[0]?.name || 'General'}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 font-black text-gray-900">
                      <div className="text-[#F26E1D] text-sm">
                        {formatPrice(product.price)}
                      </div>
                      {product.regular_price > product.price && (
                        <span className="block text-[10px] text-gray-400 line-through font-normal">
                          {formatPrice(product.regular_price)}
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-4">
                      {product.affiliate_url || product.external_url ? (
                        <a
                          href={product.affiliate_url || product.external_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-[#F26E1D] hover:underline bg-orange-50 px-2.5 py-1 rounded-lg border border-orange-200"
                          title={product.affiliate_url || product.external_url}
                        >
                          <Link2 className="w-3.5 h-3.5" />
                          <span className="max-w-[140px] truncate">
                            {product.button_text || 'AliExpress Link'}
                          </span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <span className="text-[10px] text-gray-400 italic">Auto-search link</span>
                      )}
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
                          className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50 cursor-pointer"
                          title="Delete Product"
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
