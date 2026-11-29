import React from 'react';

export const metadata = {
  title: 'Return, Refund & Buyer Protection Policy | ShopWorld',
  description:
    'ShopWorld guarantees 100% peace of mind through official AliExpress Buyer Protection and 15-day free returns on eligible merchandise.',
  alternates: {
    canonical: 'https://woldshop.samiulbiswas016.workers.dev/return-replacement',
  },
};

export default function ReturnPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
      <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4">
        Returns, Refunds &amp; Buyer Protection
      </h1>
      <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed shadow-2xs">
        <h3 className="text-base font-bold text-gray-900">15-Day Free Returns:</h3>
        <p>
          Products ordered via our verified AliExpress direct links come with a 15-Day Free Return window on items with the &ldquo;Free Return&rdquo; label. If you are not satisfied with your item, you can return it locally for a full refund without international return shipping hassles.
        </p>

        <h3 className="text-base font-bold text-gray-900 pt-2">Full Refund Coverage:</h3>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Item Not as Described:</strong> If the product received differs substantially from the specifications or photos shown, you are entitled to a full or partial refund.</li>
          <li><strong>Damaged or Defective:</strong> In case of transit damage or manufacturing defects, dispute resolutions provide instant refunds or replacements.</li>
          <li><strong>Non-Delivery:</strong> If your package does not arrive within the guaranteed delivery time, you receive a 100% money-back refund.</li>
        </ul>

        <h3 className="text-base font-bold text-gray-900 pt-2">How to Open a Dispute:</h3>
        <p>
          Simply log into your AliExpress account, locate your order in the &ldquo;My Orders&rdquo; tab, and click &ldquo;Open Dispute&rdquo; or &ldquo;Contact Seller&rdquo; to initiate your resolution within 24–48 hours.
        </p>
      </div>
    </div>
  );
}
