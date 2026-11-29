import React from 'react';

export const metadata = {
  title: 'Privacy Policy | Sale Bangladesh',
};

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
      <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4">
        Privacy Policy
      </h1>
      <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed shadow-2xs">
        <p>
          Sale Bangladesh কাস্টমারদের তথ্যের গোপনীয়তা রক্ষা করতে প্রতিশ্রুতিবদ্ধ। অর্ডার ডেলিভারি সম্পন্ন করার জন্য আমরা গ্রাহকের নাম, মোবাইল নম্বর এবং ডেলিভারি ঠিকানা সংগ্রহ করি।
        </p>
        <p>
          আপনার ব্যক্তিগত কোনো তথ্য তৃতীয় কোনো পক্ষের কাছে বিক্রি বা শেয়ার করা হয় না।
        </p>
      </div>
    </div>
  );
}
