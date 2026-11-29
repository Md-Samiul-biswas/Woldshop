'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { PackageOpen, RefreshCw } from 'lucide-react';
import { Product } from '@/lib/types';
import ProductCard from '@/components/product/ProductCard';

interface Props {
  categorySlug: string;
  categoryName: string;
}

export default function CategoryProductsClient({ categorySlug, categoryName }: Props) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProducts() {
      try {
        setLoading(true);
        const res = await fetch('/api/products');
        const data = await res.json();
        if (data.products && Array.isArray(data.products)) {
          const filtered = data.products.filter((p: Product) =>
            p.categories && p.categories.some((c) => c.slug === categorySlug || c.name.toLowerCase() === categoryName.toLowerCase())
          );
          setProducts(filtered);
        }
      } catch (err) {
        console.error('Failed to load category products:', err);
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, [categorySlug, categoryName]);

  if (loading) {
    return (
      <div className="py-20 text-center text-gray-400 text-xs flex flex-col items-center justify-center gap-3">
        <RefreshCw className="w-6 h-6 animate-spin text-[#02718f]" />
        <span>পণ্য লোড হচ্ছে...</span>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-16 bg-white rounded-2xl border border-gray-100 p-8 shadow-xs">
        <PackageOpen className="w-12 h-12 text-[#02718f]/40 mx-auto mb-3" />
        <h3 className="text-base font-bold text-gray-800">এই ক্যাটাগরিতে বর্তমানে কোনো পণ্য নেই</h3>
        <p className="text-xs text-gray-400 mt-1 max-w-md mx-auto">
          আপনার ওয়ার্ডপ্রেস বা CJdropshipping ব্যাকএন্ড থেকে এই ক্যাটাগরিতে নতুন পণ্য যোগ করলে তা এখানে সরাসরি লাইভ দেখাবে।
        </p>
        <Link
          href="/shop"
          className="inline-block mt-5 px-6 py-2.5 bg-[#02718f] hover:bg-[#0383a6] text-white rounded-xl text-xs font-bold transition-all shadow-xs"
        >
          অন্যান্য পণ্য দেখুন
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
