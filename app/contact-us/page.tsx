import React from 'react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

export const metadata = {
  title: 'Contact Us | Sale Bangladesh',
};

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
      <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4">
        Contact Customer Support
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4 shadow-2xs text-xs sm:text-sm">
          <h3 className="text-base font-bold text-gray-900">আমাদের সাথে যোগাযোগ করুন:</h3>
          <div className="flex items-center gap-3 text-gray-700">
            <Phone className="w-5 h-5 text-[#F26E1D]" />
            <span>+880 1800-000000</span>
          </div>
          <div className="flex items-center gap-3 text-gray-700">
            <Mail className="w-5 h-5 text-[#02718f]" />
            <span>support@salebangladesh.com</span>
          </div>
          <div className="flex items-center gap-3 text-gray-700">
            <MapPin className="w-5 h-5 text-gray-400" />
            <span>মিরপুর, ঢাকা, বাংলাদেশ</span>
          </div>
          <div className="flex items-center gap-3 text-gray-700">
            <Clock className="w-5 h-5 text-emerald-600" />
            <span>সকাল ১০:০০ টা - রাত ১০:০০ টা (প্রতিদিন)</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-2xs text-xs sm:text-sm space-y-3">
          <h3 className="text-base font-bold text-gray-900 mb-2">মেসেজ পাঠান:</h3>
          <input
            type="text"
            placeholder="আপনার নাম"
            className="w-full px-3.5 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs"
          />
          <input
            type="tel"
            placeholder="মোবাইল নম্বর"
            className="w-full px-3.5 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs"
          />
          <textarea
            rows={3}
            placeholder="আপনার বার্তা বা প্রশ্ন..."
            className="w-full px-3.5 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs"
          />
          <button
            type="button"
            className="w-full py-2.5 bg-[#02718f] hover:bg-[#015870] text-white font-bold rounded-xl text-xs"
          >
            মেসেজ পাঠান
          </button>
        </div>
      </div>
    </div>
  );
}
