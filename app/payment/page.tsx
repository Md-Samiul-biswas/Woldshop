import React from 'react';

export const metadata = {
  title: 'Payment Methods | Sale Bangladesh',
};

export default function PaymentPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
      <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4">
        Payment Methods
      </h1>
      <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed shadow-2xs">
        <h3 className="text-base font-bold text-gray-900">১. ক্যাশ অন ডেলিভারি (Cash on Delivery):</h3>
        <p>সারা বাংলাদেশে পণ্য হাতে পেয়ে টাকা পরিশোধের সুবিধা।</p>
        <h3 className="text-base font-bold text-gray-900 pt-2">২. মোবাইল ব্যাংকিং ও অনলাইন পেমেন্ট:</h3>
        <p>bKash, Nagad, Rocket, Visa এবং Mastercard-এর মাধ্যমে নিরাপদ অনলাইন পেমেন্ট গ্রহণ করা হয়।</p>
      </div>
    </div>
  );
}
