import React from 'react';
import { Mail, Clock, HelpCircle, ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'Contact Customer Support & Partnerships | ShopWorld',
  description:
    'Get in touch with the ShopWorld support team for order questions, partner queries, product reviews, and customer assistance.',
  alternates: {
    canonical: 'https://woldshop.samiulbiswas016.workers.dev/contact-us',
  },
};

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
      <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4">
        Contact ShopWorld Support
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4 shadow-2xs text-xs sm:text-sm">
          <h3 className="text-base font-bold text-gray-900">Reach Out To Us:</h3>
          <div className="flex items-center gap-3 text-gray-700">
            <Mail className="w-5 h-5 text-[#02718f]" />
            <span>support@shopworld.com</span>
          </div>
          <div className="flex items-center gap-3 text-gray-700">
            <Clock className="w-5 h-5 text-emerald-600" />
            <span>Customer Assistance: 24/7 Online Support</span>
          </div>
          <div className="flex items-center gap-3 text-gray-700">
            <ShieldCheck className="w-5 h-5 text-[#F26E1D]" />
            <span>Direct AliExpress Buyer Protection Support</span>
          </div>
          <div className="flex items-center gap-3 text-gray-700">
            <HelpCircle className="w-5 h-5 text-gray-400" />
            <span>Affiliate &amp; Supplier Inquiries: partners@shopworld.com</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-2xs text-xs sm:text-sm space-y-3">
          <h3 className="text-base font-bold text-gray-900 mb-2">Send Us a Message:</h3>
          <input
            type="text"
            placeholder="Your Name"
            className="w-full px-3.5 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs"
          />
          <input
            type="email"
            placeholder="Your Email Address"
            className="w-full px-3.5 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs"
          />
          <textarea
            rows={3}
            placeholder="Your message or inquiry..."
            className="w-full px-3.5 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs"
          ></textarea>
          <button
            type="button"
            className="w-full py-2.5 bg-[#02718f] hover:bg-[#0383a6] active:scale-95 text-white font-bold rounded-xl text-xs transition-all cursor-pointer"
          >
            Submit Message
          </button>
        </div>
      </div>
    </div>
  );
}
