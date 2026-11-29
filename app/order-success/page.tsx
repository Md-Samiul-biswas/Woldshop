'use client';

import React, { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, PhoneCall, ArrowRight, Home } from 'lucide-react';
import { formatPrice } from '@/lib/utils';

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId') || 'SBD-982412';
  const [order, setOrder] = useState<any>(null);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem('last_order');
      if (saved) {
        setOrder(JSON.parse(saved));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  return (
    <div className="max-w-2xl mx-auto px-4 py-12 sm:py-16 text-center">
      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-xs">
        <CheckCircle2 className="w-10 h-10 sm:w-12 sm:h-12" />
      </div>

      <span className="text-xs font-bold text-[#F26E1D] uppercase tracking-wider bg-orange-50 px-3 py-1 rounded-full">
        অর্ডার সফলভাবে গ্রহণ করা হয়েছে
      </span>

      <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mt-3 mb-2">
        ধন্যবাদ! আপনার অর্ডারটি নিশ্চিত করা হয়েছে
      </h1>

      <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto mb-6">
        আপনার অর্ডার আইডি: <strong className="text-gray-800 font-bold">#{orderId}</strong>। আমাদের কাস্টমার কেয়ার প্রতিনিধি শীঘ্রই আপনার নম্বরে কল করে অর্ডারটি ভেরিফাই করবেন।
      </p>

      {/* Order Invoice Card */}
      {order && (
        <div className="bg-white rounded-2xl border border-gray-100 p-5 sm:p-6 text-left shadow-2xs mb-8 space-y-4">
          <div className="border-b border-gray-100 pb-3 flex justify-between items-center text-xs">
            <span className="text-gray-400">তারিখ: {new Date(order.date).toLocaleDateString('bn-BD')}</span>
            <span className="bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-full font-bold">
              ক্যাশ অন ডেলিভারি
            </span>
          </div>

          <div className="text-xs sm:text-sm space-y-1 text-gray-700">
            <p><strong>গ্রাহকের নাম:</strong> {order.customer.fullName}</p>
            <p><strong>ফোন নম্বর:</strong> {order.customer.phoneNumber}</p>
            <p><strong>ঠিকানা:</strong> {order.customer.address}</p>
          </div>

          {/* Items */}
          <div className="border-t border-gray-100 pt-3 space-y-2">
            <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-2">অর্ডারকৃত পণ্য:</h4>
            {order.items.map((item: any) => (
              <div key={item.id} className="flex justify-between items-center text-xs text-gray-600">
                <span>{item.name} × {item.quantity}</span>
                <span className="font-bold text-gray-900">{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="border-t border-gray-200 pt-3 flex justify-between items-baseline text-sm font-bold text-gray-900">
            <span>সর্বমোট প্রদেয় টাকা:</span>
            <span className="text-xl font-black text-[#F26E1D]">{formatPrice(order.total)}</span>
          </div>
        </div>
      )}

      {/* Support Info */}
      <div className="bg-[#fff9f5] border border-orange-200 rounded-xl p-4 text-xs text-gray-700 mb-8 flex items-center justify-center gap-2">
        <PhoneCall className="w-4 h-4 text-[#F26E1D]" />
        <span>যেকোনো প্রয়োজনে আমাদের কল করুন: <strong className="text-[#F26E1D]">01800-000000</strong></span>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link
          href="/"
          className="w-full sm:w-auto px-6 py-3 bg-[#02718f] hover:bg-[#015870] text-white rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md"
        >
          <Home className="w-4 h-4" /> হোমপেজে ফিরে যান
        </Link>
        <Link
          href="/shop"
          className="w-full sm:w-auto px-6 py-3 bg-white border border-gray-200 hover:border-gray-300 text-gray-700 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all"
        >
          আরও প্রোডাক্ট দেখুন <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<div className="p-16 text-center text-sm text-gray-400">Loading order details...</div>}>
      <OrderSuccessContent />
    </Suspense>
  );
}
