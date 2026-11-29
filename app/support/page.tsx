import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MessageCircle } from 'lucide-react';

export const metadata = {
  title: 'Customer Support | Sale Bangladesh',
};

export default function SupportPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
      <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4">
        Help Center &amp; Support
      </h1>
      <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed shadow-2xs">
        <p>যেকোনো জিজ্ঞাসা, অর্ডার সংক্রান্ত সমস্যা বা পরামর্শের জন্য আমাদের হেল্প সেন্টারে যোগাযোগ করতে পারেন:</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 text-center">
            <Phone className="w-6 h-6 text-[#F26E1D] mx-auto mb-2" />
            <span className="font-bold block text-gray-900">হটলাইন কল</span>
            <span className="text-gray-500 text-xs">01800-000000</span>
          </div>
          <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 text-center">
            <Mail className="w-6 h-6 text-[#02718f] mx-auto mb-2" />
            <span className="font-bold block text-gray-900">ইমেইল সাপোর্ট</span>
            <span className="text-gray-500 text-xs">support@salebangladesh.com</span>
          </div>
          <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 text-center">
            <MessageCircle className="w-6 h-6 text-[#25D366] mx-auto mb-2" />
            <span className="font-bold block text-gray-900">হোয়াটসঅ্যাপ চ্যাট</span>
            <span className="text-gray-500 text-xs">২৪ ঘণ্টা এক্টিভ</span>
          </div>
        </div>
      </div>
    </div>
  );
}
