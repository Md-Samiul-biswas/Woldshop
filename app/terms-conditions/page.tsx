import React from 'react';

export const metadata = {
  title: 'Terms & Conditions of Service | ShopWorld',
  description:
    'Review the Terms and Conditions of using the ShopWorld deal discovery website, affiliate partnerships, and purchase policies.',
  alternates: {
    canonical: 'https://woldshop.samiulbiswas016.workers.dev/terms-conditions',
  },
};

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
      <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4">
        Terms &amp; Conditions of Service
      </h1>
      <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed shadow-2xs">
        <p>
          1. <strong>Use of the Website:</strong> By accessing and using ShopWorld, you accept and agree to be bound by these terms and all applicable laws and regulations.
        </p>
        <p>
          2. <strong>Pricing and Availability:</strong> Product prices, flash coupons, and stock availability on AliExpress and supplier platforms are subject to change without prior notice. Final transaction pricing is confirmed at checkout on the supplier&apos;s portal.
        </p>
        <p>
          3. <strong>Affiliate Relationships:</strong> ShopWorld functions as a product curator and affiliate referrer. We do not manufacture products directly. All purchases are executed under the transaction and buyer protection rules of the merchant platform.
        </p>
        <p>
          4. <strong>Intellectual Property:</strong> All content, branding, design, and graphics displayed on ShopWorld are the property of ShopWorld or licensed from brand partners.
        </p>
      </div>
    </div>
  );
}
