import React from 'react';
import Link from 'next/link';
import { Product } from '@/lib/types';
import ProductCard from '@/components/product/ProductCard';

interface ProductGridSectionProps {
  title: string;
  subtitle?: string;
  products: Product[];
  viewAllLink?: string;
}

export default function ProductGridSection({
  title,
  subtitle,
  products,
  viewAllLink,
}: ProductGridSectionProps) {
  if (!products || products.length === 0) return null;

  return (
    <section className="my-8 sm:my-10">
      <div className="flex items-center justify-between mb-4 border-b border-gray-100 pb-3">
        <div>
          <h2 className="text-lg sm:text-xl font-extrabold text-[#081621] tracking-tight">
            {title}
          </h2>
          {subtitle && <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>}
        </div>

        {viewAllLink && (
          <Link
            href={viewAllLink}
            className="text-xs font-bold text-[#02718f] hover:text-[#015870] hover:underline"
          >
            View More &rarr;
          </Link>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
