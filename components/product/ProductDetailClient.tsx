'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronRight, PackageOpen, RefreshCw } from 'lucide-react';
import { Product } from '@/lib/types';
import { calculateDiscount } from '@/lib/utils';
import { getClientProducts } from '@/lib/productsStorage';
import ImageGallery from '@/components/product/ImageGallery';
import ProductInfo from '@/components/product/ProductInfo';
import ProductTabs from '@/components/product/ProductTabs';
import ProductCard from '@/components/product/ProductCard';

interface Props {
  slug: string;
}

export default function ProductDetailClient({ slug }: Props) {
  const [product, setProduct] = useState<Product | null>(() => {
    const list = getClientProducts();
    let targetSlug = slug;
    if (typeof window !== 'undefined') {
      const parts = window.location.pathname.split('/product/');
      if (parts.length > 1 && parts[1]) {
        targetSlug = decodeURIComponent(parts[1].replace(/\/$/, ''));
      }
    }
    return list.find((p: Product) => p.slug === targetSlug || String(p.id) === targetSlug) || null;
  });
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(!product);

  useEffect(() => {
    async function loadProduct() {
      try {
        let list = getClientProducts();
        try {
          const res = await fetch('/api/products');
          const data = await res.json();
          if (data.products && Array.isArray(data.products) && data.products.length > 0) {
            list = data.products;
          }
        } catch (fetchErr) {
          // ignore API error, rely on list
        }

        let targetSlug = slug;
        if (typeof window !== 'undefined') {
          const parts = window.location.pathname.split('/product/');
          if (parts.length > 1 && parts[1]) {
            targetSlug = decodeURIComponent(parts[1].replace(/\/$/, ''));
          }
        }

        const found = list.find(
          (p: Product) => p.slug === targetSlug || String(p.id) === targetSlug
        );
        if (found) {
          setProduct(found);
          const related = list
            .filter(
              (p: Product) =>
                p.id !== found.id &&
                p.categories?.some((c) =>
                  found.categories?.some((fc: any) => fc.slug === c.slug)
                )
            )
            .slice(0, 5);
          setRelatedProducts(related);
        }
      } catch (err) {
        console.error('Error fetching product details:', err);
      } finally {
        setLoading(false);
      }
    }
    loadProduct();
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center text-gray-400 text-xs flex flex-col items-center justify-center gap-3">
        <RefreshCw className="w-8 h-8 animate-spin text-[#02718f]" />
        <span>Loading product details...</span>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-2xl mx-auto my-16 p-8 bg-white rounded-3xl border border-gray-100 text-center shadow-xs space-y-4">
        <PackageOpen className="w-14 h-14 text-[#02718f]/40 mx-auto" />
        <h2 className="text-xl font-bold text-gray-800">Product Not Found</h2>
        <p className="text-xs text-gray-400">
          The product you are looking for might have been updated or is currently unavailable.
        </p>
        <Link
          href="/shop"
          className="inline-block px-6 py-2.5 bg-[#02718f] hover:bg-[#0383a6] text-white rounded-xl text-xs font-bold transition-all shadow-xs active:scale-95"
        >
          Explore All Deals &rarr;
        </Link>
      </div>
    );
  }

  const discount = calculateDiscount(product.regular_price, product.price);

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.images?.map((img) => img.src) || [],
    description: product.short_description || product.description || product.name,
    sku: `SW-${product.id}`,
    brand: {
      '@type': 'Brand',
      name: 'AliExpress Verified Partner',
    },
    offers: {
      '@type': 'Offer',
      url: `https://woldshop.samiulbiswas016.workers.dev/product/${product.slug}`,
      priceCurrency: 'USD',
      price: Number(product.price).toFixed(2),
      priceValidUntil: '2027-12-31',
      itemCondition: 'https://schema.org/NewCondition',
      availability: 'https://schema.org/InStock',
      seller: {
        '@type': 'Organization',
        name: 'AliExpress Direct Store',
      },
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: String(product.rating || 4.9),
      reviewCount: product.rating_count || 120,
      bestRating: '5',
      worstRating: '1',
    },
  };

  const breadcrumbsJsonLd = {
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
        name: product.categories?.[0]?.name || 'Catalog',
        item: `https://woldshop.samiulbiswas016.workers.dev/product-category/${product.categories?.[0]?.slug || 'smart-watch'}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: product.name,
        item: `https://woldshop.samiulbiswas016.workers.dev/product/${product.slug}`,
      },
    ],
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
      {/* Schema.org Rich Snippets JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />

      {/* Breadcrumbs */}
      <nav className="flex items-center gap-1.5 text-xs text-gray-400 mb-6 overflow-x-auto scrollbar-none whitespace-nowrap">
        <Link href="/" className="hover:text-[#02718f] transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        {product.categories && product.categories[0] && (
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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-12 bg-white p-3.5 sm:p-8 rounded-2xl sm:rounded-3xl border border-gray-100 shadow-xs">
        {/* Left: Image Gallery */}
        <ImageGallery
          images={product.images || []}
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
