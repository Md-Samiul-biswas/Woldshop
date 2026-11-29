import React from 'react';
import Link from 'next/link';
import { Mail, MessageCircle, ShieldCheck, HelpCircle } from 'lucide-react';

export const metadata = {
  title: 'Customer Support & Help Center | ShopWorld',
  description:
    'Need help with an order, deal inquiry, or product review? Visit the ShopWorld Help Center for fast resolution.',
  alternates: {
    canonical: 'https://woldshop.samiulbiswas016.workers.dev/support',
  },
};

export default function SupportPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
      <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4">
        ShopWorld Help Center &amp; Support
      </h1>
      <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed shadow-2xs">
        <p>
          We are committed to providing an exceptional online shopping and deal discovery experience. If you have questions about a product recommendation or order status, explore our support channels:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 text-center">
            <Mail className="w-6 h-6 text-[#02718f] mx-auto mb-2" />
            <span className="font-bold block text-gray-900">Email Support</span>
            <span className="text-gray-500 text-xs">support@shopworld.com</span>
          </div>
          <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 text-center">
            <ShieldCheck className="w-6 h-6 text-[#F26E1D] mx-auto mb-2" />
            <span className="font-bold block text-gray-900">Buyer Protection</span>
            <span className="text-gray-500 text-xs">Full Money-Back Guarantee</span>
          </div>
          <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 text-center">
            <HelpCircle className="w-6 h-6 text-emerald-600 mx-auto mb-2" />
            <span className="font-bold block text-gray-900">FAQ &amp; Guides</span>
            <span className="text-gray-500 text-xs">24/7 Knowledge Base</span>
          </div>
        </div>

        <div className="pt-4 border-t border-gray-100 text-center">
          <p className="text-xs text-gray-500">
            Purchased via AliExpress? You can also check real-time order tracking directly inside your{' '}
            <a
              href="https://www.aliexpress.com"
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="text-[#02718f] font-bold underline"
            >
              AliExpress Account
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
