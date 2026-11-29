import React from 'react';

export const metadata = {
  title: 'About Us | ShopWorld Global Tech & Lifestyle Deals',
  description:
    'Learn about ShopWorld, your premier destination for discovering high quality trending tech gadgets, smartwatches, and everyday lifestyle innovations.',
  alternates: {
    canonical: 'https://woldshop.samiulbiswas016.workers.dev/about-us',
  },
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
      <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4">
        About ShopWorld
      </h1>
      <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed shadow-2xs">
        <p>
          Welcome to <strong>ShopWorld</strong>, your trusted international product discovery and curation platform. We connect smart shoppers worldwide with the hottest trending consumer gadgets, smartwatches, wireless audio, kitchen innovations, and pet care essentials.
        </p>
        <p>
          Our editorial team rigorously filters through thousands of direct-from-factory suppliers and AliExpress premier partners to highlight top-rated items featuring verified buyer reviews, guaranteed authenticity, and transparent competitive pricing.
        </p>
        <p>
          Whether you are looking for next-generation smart accessories or ergonomic home essentials, ShopWorld offers seamless navigation, complete product specifications, and direct purchase channels backed by comprehensive Buyer Protection.
        </p>
      </div>
    </div>
  );
}
