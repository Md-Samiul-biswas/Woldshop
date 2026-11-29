import React from 'react';

export const metadata = {
  title: 'About Us | Sale Bangladesh',
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
      <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4">
        About Sale Bangladesh
      </h1>
      <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed shadow-2xs">
        <p>
          <strong>Sale Bangladesh</strong> হলো বাংলাদেশের একটি দ্রুত বর্ধনশীল বিশ্বস্ত অনলাইন শপিং প্ল্যাটফর্ম। আমরা নিত্যপ্রয়োজনীয় স্মার্টফোন, গ্যাজেট, ব্লেন্ডার, স্মার্টওয়াচ এবং কিচেন এক্সেসরিজ গ্রাহকদের দোরগোড়ায় পৌঁছে দিতে প্রতিশ্রুতিবদ্ধ।
        </p>
        <p>
          আমরা পণ্যের গুণমান এবং দ্রুত ডেলিভারির ব্যাপারে আপসহীন। ১০০% আসল ও পরীক্ষিত পণ্য নিশ্চিত করার জন্য আমাদের রয়েছে বিশেষ কোয়ালিটি কন্ট্রোল টিম।
        </p>
      </div>
    </div>
  );
}
