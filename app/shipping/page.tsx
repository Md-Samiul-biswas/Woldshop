import React from 'react';

export const metadata = {
  title: 'Shipping & Delivery Policy | Sale Bangladesh',
};

export default function ShippingPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
      <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4">
        Shipping &amp; Delivery Information
      </h1>
      <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed shadow-2xs">
        <h3 className="text-base font-bold text-gray-900">ডেলিভারি এরিয়া ও চার্জ:</h3>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>ঢাকার ভিতরে:</strong> ডেলিভারি চার্জ মাত্র ৳৬০ (২৪ থেকে ৪৮ ঘণ্টার মধ্যে ডেলিভারি)।</li>
          <li><strong>ঢাকার বাইরে (সমগ্র বাংলাদেশ):</strong> ডেলিভারি চার্জ মাত্র ৳১০০ (২ থেকে ৪ দিনের মধ্যে ডেলিভারি)।</li>
        </ul>

        <h3 className="text-base font-bold text-gray-900 pt-2">ক্যাশ অন ডেলিভারি সুবিধা:</h3>
        <p>
          গ্রাহকদের শতভাগ নিরাপত্তার জন্য আমরা ক্যাশ অন ডেলিভারি (Cash on Delivery) প্রদান করি। ডেলিভারিম্যান থেকে পার্সেলটি হাতে পেয়ে চেক করে সম্পূর্ণ মূল্য পরিশোধ করতে পারবেন।
        </p>

        <h3 className="text-base font-bold text-gray-900 pt-2">ডেলিভারি ট্র্যাকিং:</h3>
        <p>
          আপনার অর্ডার কনফার্ম হওয়ার পর আমাদের কাস্টমার কেয়ার থেকে আপনাকে ফোন করে ট্র্যাকিং আইডি ও তথ্য জানানো হবে।
        </p>
      </div>
    </div>
  );
}
