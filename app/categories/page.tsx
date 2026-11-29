import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { CATEGORIES } from '@/lib/mockData';

export const metadata = {
  title: 'All Product Categories & Collections | ShopWorld',
  description:
    'Browse all product collections on ShopWorld including Smart Watches, Wireless Headphones, Kitchen Blenders, Mobile Accessories, and Home Gadgets.',
  alternates: {
    canonical: 'https://woldshop.samiulbiswas016.workers.dev/categories',
  },
  openGraph: {
    title: 'All Product Categories & Collections | ShopWorld',
    description:
      'Browse all product collections on ShopWorld including Smart Watches, Wireless Audio, Kitchen Appliances, and Mobile Gadgets.',
    url: 'https://woldshop.samiulbiswas016.workers.dev/categories',
  },
};

export default function CategoriesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mb-2">
        All Product Categories
      </h1>
      <p className="text-xs sm:text-sm text-gray-500 mb-8">
        Browse smart gadgets, appliances and accessories by collection
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.id}
            href={`/product-category/${cat.slug}`}
            className="group bg-white rounded-2xl border border-gray-100 hover:border-[#02718f]/30 p-4 sm:p-5 flex flex-col items-center text-center shadow-2xs hover:shadow-md transition-all"
          >
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden bg-gray-50 mb-3 group-hover:scale-105 transition-transform">
              <Image
                src={cat.image || ''}
                alt={cat.name}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 50vw, 25vw"
              />
            </div>
            <h3 className="text-sm sm:text-base font-bold text-gray-800 group-hover:text-[#02718f] transition-colors">
              {cat.name}
            </h3>
            <span className="text-xs text-[#F26E1D] font-semibold mt-1">
              {cat.count} Products &rarr;
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
