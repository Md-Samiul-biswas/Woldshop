import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ChevronRight } from 'lucide-react';
import { PRODUCTS } from '@/lib/mockData';
import { calculateDiscount } from '@/lib/utils';
import ImageGallery from '@/components/product/ImageGallery';
import ProductInfo from '@/components/product/ProductInfo';
import ProductTabs from '@/components/product/ProductTabs';
import ProductCard from '@/components/product/ProductCard';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) return { title: 'Product Not Found | Sale Bangladesh' };

  return {
    title: `${product.name} | Sale Bangladesh`,
    description: product.short_description || product.description.slice(0, 160),
    openGraph: {
      title: `${product.name} - ৳${product.price}`,
      description: product.short_description,
      images: [{ url: product.images[0]?.src || '' }],
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const discount = calculateDiscount(product.regular_price, product.price);
  const relatedProducts = PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      p.categories.some((c) =>
        product.categories.some((pc) => pc.slug === c.slug)
      )
  ).slice(0, 5);

  // Google Rich Snippet JSON-LD
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.images.map((i) => i.src),
    description: product.short_description || product.description,
    sku: product.sku || `SKU-${product.id}`,
    brand: {
      '@type': 'Brand',
      name: product.brand || 'Sale Bangladesh',
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'BDT',
      price: product.price,
      availability:
        product.stock_status === 'instock'
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
      seller: {
        '@type': 'Organization',
        name: 'Sale Bangladesh',
      },
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.rating,
      reviewCount: product.rating_count,
    },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
      {/* Inject Google SEO Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumbs */}
      <nav className="flex items-center gap-1.5 text-xs text-gray-400 mb-6 overflow-x-auto scrollbar-none whitespace-nowrap">
        <Link href="/" className="hover:text-[#02718f] transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        {product.categories[0] && (
          <>
            <Link
              href={`/product-category/${product.categories[0].slug}`}
              className="hover:text-[#02718f] transition-colors"
            >
              {product.categories[0].name}
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
          </>
        )}
        <span className="text-gray-700 font-medium truncate max-w-xs sm:max-w-md">
          {product.name}
        </span>
      </nav>

      {/* Main Product Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 bg-white p-4 sm:p-8 rounded-3xl border border-gray-100 shadow-xs">
        {/* Left: Image Gallery */}
        <ImageGallery
          images={product.images}
          productName={product.name}
          discountPercentage={discount}
        />

        {/* Right: Product Details & Buying Actions */}
        <ProductInfo product={product} />
      </div>

      {/* Product Tabs (Specs, Desc, Reviews) */}
      <ProductTabs product={product} />

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="my-10">
          <h3 className="text-lg sm:text-xl font-black text-gray-900 mb-4">
            You May Also Like
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
