import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ChevronRight } from 'lucide-react';
import { CATEGORIES } from '@/lib/mockData';
import CategoryProductsClient from '@/components/category/CategoryProductsClient';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);
  if (!category) return { title: 'Category Deals | ShopWorld' };

  return {
    title: `${category.name} – Best AliExpress Deals, Discounts & Reviews`,
    description: `Discover the best rated ${category.name} from verified global suppliers. Direct wholesale deals with fast international shipping and buyer protection.`,
    alternates: {
      canonical: `https://woldshop.samiulbiswas016.workers.dev/product-category/${category.slug}`,
    },
    openGraph: {
      title: `${category.name} – Best AliExpress Deals & Discounts | ShopWorld`,
      description: `Browse trending ${category.name} with verified factory discounts and global delivery on ShopWorld.`,
      url: `https://woldshop.samiulbiswas016.workers.dev/product-category/${category.slug}`,
      siteName: 'ShopWorld',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${category.name} Deals | ShopWorld`,
      description: `Discover top rated ${category.name} at discount prices.`,
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  const categoryBreadcrumbsJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://woldshop.samiulbiswas016.workers.dev',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Categories',
        item: 'https://woldshop.samiulbiswas016.workers.dev/categories',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: category.name,
        item: `https://woldshop.samiulbiswas016.workers.dev/product-category/${category.slug}`,
      },
    ],
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(categoryBreadcrumbsJsonLd) }}
      />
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
          Explore items with fast international and local delivery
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

      {/* Live Category Products Client */}
      <CategoryProductsClient categorySlug={category.slug} categoryName={category.name} />
    </div>
  );
}
