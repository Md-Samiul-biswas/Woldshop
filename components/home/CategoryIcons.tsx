import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { CATEGORIES } from '@/lib/mockData';

export default function CategoryIcons() {
  return (
    <section className="my-8">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg sm:text-xl font-extrabold text-[#081621] tracking-tight">
            Featured Categories
          </h2>
          <p className="text-xs text-gray-500">Explore products by category</p>
        </div>
        <Link
          href="/shop"
          className="text-xs font-bold text-[#02718f] hover:text-[#015870] hover:underline"
        >
          View All &rarr;
        </Link>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-4">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.id}
            href={`/product-category/${cat.slug}`}
            className="group flex flex-col items-center bg-white p-3 rounded-2xl border border-gray-100 hover:border-[#02718f]/30 hover:shadow-md transition-all text-center"
          >
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gray-50 overflow-hidden mb-2.5 p-1 group-hover:scale-105 transition-transform">
              <Image
                src={cat.image || ''}
                alt={cat.name}
                fill
                className="object-cover rounded-full"
                sizes="(max-width: 640px) 33vw, 16vw"
              />
            </div>
            <span className="text-xs font-bold text-gray-800 group-hover:text-[#02718f] line-clamp-1">
              {cat.name}
            </span>
            <span className="text-[10px] text-gray-400 mt-0.5">
              {cat.count} items
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
