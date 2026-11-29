import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ChevronRight } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '@/lib/mockData';
import ProductCard from '@/components/product/ProductCard';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);
  if (!category) return { title: 'Category | Sale Bangladesh' };

  return {
    title: `${category.name} – Best Online Deals | Sale Bangladesh`,
    description: `Shop genuine ${category.name} at the best price in Bangladesh with cash on delivery and 7 days return warranty.`,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  const categoryProducts = PRODUCTS.filter((p) =>
    p.categories.some((c) => c.slug === slug)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-1.5 text-xs text-gray-400 mb-6">
        <Link href="/" className="hover:text-[#02718f] transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/shop" className="hover:text-[#02718f] transition-colors">
          Categories
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-gray-700 font-medium">{category.name}</span>
      </nav>

      {/* Category Header Banner */}
      <div className="bg-gradient-to-r from-[#02718f] to-[#081621] rounded-2xl p-6 sm:p-8 text-white mb-8 shadow-sm">
        <h1 className="text-2xl sm:text-3xl font-black">{category.name}</h1>
        <p className="text-xs sm:text-sm text-gray-200 mt-1">
          Showing {categoryProducts.length} items with nationwide fast delivery
        </p>

        {/* Subcategories tags */}
        {category.subcategories && category.subcategories.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4 pt-2">
            {category.subcategories.map((sub) => (
              <span
                key={sub.id}
                className="text-xs bg-white/20 hover:bg-white/30 backdrop-blur-xs text-white px-3 py-1 rounded-full cursor-pointer transition-colors"
              >
                {sub.name}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Product Grid */}
      {categoryProducts.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-gray-100 p-6">
          <p className="text-base font-semibold text-gray-700">No products found in this category</p>
          <p className="text-xs text-gray-400 mt-1">More items will be arriving soon.</p>
          <Link
            href="/shop"
            className="inline-block mt-4 px-6 py-2 bg-[#02718f] text-white rounded-lg text-xs font-semibold"
          >
            Explore Other Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
          {categoryProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
