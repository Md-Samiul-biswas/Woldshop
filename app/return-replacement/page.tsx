import React from 'react';

export const metadata = {
  title: 'Return and Replacement Policy | Sale Bangladesh',
};

export default function ReturnPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
      <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4">
        Return &amp; Replacement Policy
      </h1>
      <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed shadow-2xs">
        <h3 className="text-base font-bold text-gray-900">৭ দিনের রিটার্ন ও রিপ্লেসমেন্ট পলিসি:</h3>
        <p>
          গ্রাহকের সন্তুষ্টি আমাদের প্রধান অগ্রাধিকার। ডেলিভারি পাওয়ার পর পণ্যে কোনো প্রকার ম্যানুফ্যাকচারিং ত্রুটি বা ক্ষতিগ্রস্ত পণ্য পাওয়া গেলে ডেলিভারির ৭ দিনের মধ্যে আমাদের জানালে সম্পূর্ণ ফ্রিতে পরিবর্তন (Replacement) করে দেওয়া হবে।
        </p>

        <h3 className="text-base font-bold text-gray-900 pt-2">রিটার্নের শর্তাবলী:</h3>
        <ul className="list-disc pl-5 space-y-1">
          <li>পণ্যটি অব্যবহৃত এবং আসল প্যাকেট ও এক্সেসরিজসহ থাকতে হবে।</li>
          <li>বক্স বা ইনভয়েস অক্ষত রাখতে হবে।</li>
          <li>ত্রুটিপূর্ণ পণ্যের ছবি বা ভিডিও আমাদের হোয়াটসঅ্যাপে (01800-000000) পাঠাতে হবে।</li>
        </ul>
      </div>
    </div>
  );
}
