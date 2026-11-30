import React from 'react';
import type { Metadata } from 'next';
import ProductDetailClient from '@/components/product/ProductDetailClient';
import { INITIAL_PRODUCTS } from '@/lib/productsData';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const customSlugs = [
    { slug: 'item' },
    { slug: 'anti-gravity-floating-water-drop-lamp-humidifier' },
    { slug: '3-in-1-foldable-magnetic-fast-wireless-charger' },
    { slug: 'portable-usb-rechargeable-mini-smoothie-blender' },
    { slug: 'anc-active-noise-cancelling-wireless-headphones' },
    { slug: 'ultra-amoled-smart-watch-with-biometric-sensors' },
    { slug: 'purepurr-3-in-1-steamy-pet-grooming-brush' },
  ];

  const productSlugs = INITIAL_PRODUCTS.map((p) => ({ slug: p.slug }));
  
  // Combine unique slugs
  const allSlugs = [...productSlugs, ...customSlugs];
  const unique = Array.from(new Set(allSlugs.map((s) => s.slug))).map((slug) => ({ slug }));
  return unique;
}

function formatTitle(slug: string): string {
  if (!slug || slug === 'item') return 'Trending Product Deals';
  return slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const formattedTitle = formatTitle(slug);

  return {
    title: `${formattedTitle} – Best Deal, Specs & Reviews`,
    description: `Buy ${formattedTitle} online at the best discount price. Check reviews, product specs, warranty, and fast global shipping on ShopWorld.`,
    alternates: {
      canonical: `https://woldshop.samiulbiswas016.workers.dev/product/${slug}`,
    },
    openGraph: {
      title: `${formattedTitle} – Best Deal, Specs & Reviews | ShopWorld`,
      description: `Buy ${formattedTitle} online at the best discount price with buyer protection and fast tracked worldwide shipping.`,
      url: `https://woldshop.samiulbiswas016.workers.dev/product/${slug}`,
      siteName: 'ShopWorld',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${formattedTitle} – Best Deal | ShopWorld`,
      description: `Check out ${formattedTitle} with AliExpress discount pricing and fast shipping.`,
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  return <ProductDetailClient slug={slug} />;
}
