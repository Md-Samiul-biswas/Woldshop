import React from 'react';

export const metadata = {
  title: 'Global Shipping & Delivery Information | ShopWorld',
  description:
    'Information regarding worldwide tracked shipping, estimated delivery timelines to the US, UK, Canada, Europe, and AliExpress Buyer Protection.',
  alternates: {
    canonical: 'https://woldshop.samiulbiswas016.workers.dev/shipping',
  },
};

export default function ShippingPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
      <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4">
        Global Shipping &amp; Delivery Information
      </h1>
      <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed shadow-2xs">
        <h3 className="text-base font-bold text-gray-900">Worldwide Tracked Delivery:</h3>
        <p>
          Products curated on ShopWorld are fulfilled directly through official AliExpress premier manufacturers and logistics partners. Every order includes end-to-end international tracking to over 150+ countries.
        </p>

        <h3 className="text-base font-bold text-gray-900 pt-2">Estimated Delivery Timelines:</h3>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>United States &amp; Canada:</strong> 7 – 14 business days (AliExpress Standard / Choice Shipping).</li>
          <li><strong>United Kingdom &amp; Europe:</strong> 6 – 12 business days with local carrier handover.</li>
          <li><strong>Australia &amp; New Zealand:</strong> 7 – 15 business days.</li>
          <li><strong>Rest of the World:</strong> 10 – 20 business days depending on destination customs clearance.</li>
        </ul>

        <h3 className="text-base font-bold text-gray-900 pt-2">AliExpress Buyer Protection Guarantee:</h3>
        <p>
          All purchases made through our curated deal links are backed by AliExpress Buyer Protection. If your package arrives damaged, missing, or is delayed past the delivery guarantee window, you are entitled to a full refund.
        </p>

        <h3 className="text-base font-bold text-gray-900 pt-2">Tracking Your Parcel:</h3>
        <p>
          Once your order is processed on AliExpress, you will receive a real-time tracking number allowing you to track shipment milestones from dispatch to final porch delivery.
        </p>
      </div>
    </div>
  );
}
