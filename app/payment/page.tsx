import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Secure Payment Methods | ShopWorld',
  description:
    'Information regarding secure international payment options including Visa, Mastercard, PayPal, and AliExpress Buyer Escrow.',
  alternates: {
    canonical: 'https://woldshop.samiulbiswas016.workers.dev/payment',
  },
};

export default function PaymentPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
      <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4">
        Accepted Payment Methods
      </h1>
      <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed shadow-2xs">
        <h3 className="text-base font-bold text-gray-900">1. Global Credit &amp; Debit Cards:</h3>
        <p>
          We and our merchant partners accept Visa, Mastercard, American Express, Discover, and JCB cards with encrypted 256-bit SSL checkout protection.
        </p>

        <h3 className="text-base font-bold text-gray-900 pt-2">2. Digital Wallets &amp; Instant Pay:</h3>
        <p>
          Pay conveniently with PayPal, Apple Pay, Google Pay, and Klarna where available.
        </p>

        <h3 className="text-base font-bold text-gray-900 pt-2">3. AliExpress Escrow Protection:</h3>
        <p>
          Your payment is held securely in escrow by AliExpress and is only released to the supplier after you receive your order in satisfactory condition.
        </p>
      </div>
    </div>
  );
}
