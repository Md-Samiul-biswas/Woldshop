'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ShieldCheck, Truck, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useCart } from '@/lib/cartContext';
import { formatPrice } from '@/lib/utils';
import { OrderCustomerInfo } from '@/lib/types';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();

  const [formData, setFormData] = useState<OrderCustomerInfo>({
    fullName: '',
    phoneNumber: '',
    address: '',
    deliveryArea: 'inside_dhaka',
    deliveryCharge: 60,
    notes: '',
    paymentMethod: 'cod',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleDeliveryAreaChange = (area: 'inside_dhaka' | 'outside_dhaka') => {
    setFormData((prev) => ({
      ...prev,
      deliveryArea: area,
      deliveryCharge: area === 'inside_dhaka' ? 60 : 100,
    }));
  };

  const grandTotal = subtotal + formData.deliveryCharge;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.phoneNumber.trim() || !formData.address.trim()) {
      setErrorMessage('অনুগ্রহ করে নাম, মোবাইল নম্বর এবং সম্পূর্ণ ঠিকানা লিখুন।');
      return;
    }

    if (items.length === 0) {
      setErrorMessage('আপনার কার্ট খালি। অন্তত একটি পণ্য নির্বাচন করুন।');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const orderPayload = {
        orderId: `SW-${Math.floor(100000 + Math.random() * 900000)}`,
        customer: formData,
        items,
        subtotal,
        shipping: formData.deliveryCharge,
        total: grandTotal,
      };

      // Call Backend API to save in database
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload),
      });

      const data = await res.json();
      const savedOrder = data.order || orderPayload;

      // Save order in session for instant receipt display
      sessionStorage.setItem('last_order', JSON.stringify(savedOrder));

      // Clear cart
      clearCart();

      // Navigate to order success
      router.push(`/order-success?orderId=${savedOrder.id || orderPayload.orderId}`);
    } catch (err) {
      console.error(err);
      setErrorMessage('অর্ডার সাবমিট করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।');
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <h2 className="text-xl font-bold text-gray-800 mb-2">আপনার কার্টে কোনো পণ্য নেই</h2>
        <p className="text-sm text-gray-500 mb-6">চেকআউট করতে প্রথমে যেকোনো একটি পণ্য কার্টে যোগ করুন।</p>
        <Link
          href="/shop"
          className="px-6 py-2.5 bg-[#02718f] text-white rounded-xl font-semibold text-xs"
        >
          প্রোডাক্ট দেখুন
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      <div className="mb-6">
        <Link
          href="/cart"
          className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-[#02718f] font-semibold mb-2"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> কার্টে ফিরে যান
        </Link>
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900">
          অর্ডার কনফার্মেশন (Checkout)
        </h1>
        <p className="text-xs text-gray-500 mt-1">
          ক্যাশ অন ডেলিভারিতে অর্ডার করতে নিচের তথ্যগুলো পূরণ করুন
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Form (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Customer Details Box */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-gray-100 shadow-2xs space-y-4">
            <h2 className="text-base font-bold text-gray-900 border-b border-gray-100 pb-3 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#02718f]" /> আপনার ডেলিভারি তথ্য
            </h2>

            {errorMessage && (
              <div className="p-3 bg-red-50 text-red-600 rounded-lg text-xs font-semibold">
                {errorMessage}
              </div>
            )}

            <div>
              <label htmlFor="customer-name" className="block text-xs font-bold text-gray-700 mb-1">
                আপনার নাম *
              </label>
              <input
                id="customer-name"
                type="text"
                required
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="যেমন: মোঃ সাকিব হোসেন"
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f] focus:bg-white transition-all"
              />
            </div>

            <div>
              <label htmlFor="customer-phone" className="block text-xs font-bold text-gray-700 mb-1">
                মোবাইল নম্বর * (১১ ডিজিট)
              </label>
              <input
                id="customer-phone"
                type="tel"
                required
                value={formData.phoneNumber}
                onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                placeholder="যেমন: 01700000000"
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f] focus:bg-white transition-all"
              />
            </div>

            <div>
              <label htmlFor="customer-address" className="block text-xs font-bold text-gray-700 mb-1">
                সম্পূর্ণ ঠিকানা * (বাসা নং, রোড, থানা, জেলা)
              </label>
              <textarea
                id="customer-address"
                rows={3}
                required
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="যেমন: বাড়ি # ১২, রোড # ৪, ধানমন্ডি, ঢাকা"
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f] focus:bg-white transition-all"
              />
            </div>

            {/* Delivery Area Selection */}
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-2">
                ডেলিভারি এরিয়া নির্বাচন করুন *
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleDeliveryAreaChange('inside_dhaka')}
                  className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                    formData.deliveryArea === 'inside_dhaka'
                      ? 'border-[#02718f] bg-blue-50/50 text-[#02718f] font-bold shadow-xs'
                      : 'border-gray-200 hover:border-gray-300 text-gray-700'
                  }`}
                >
                  <span className="text-xs sm:text-sm block">ঢাকার ভিতরে</span>
                  <span className="text-xs text-[#F26E1D] font-black">৳৬০</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleDeliveryAreaChange('outside_dhaka')}
                  className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                    formData.deliveryArea === 'outside_dhaka'
                      ? 'border-[#02718f] bg-blue-50/50 text-[#02718f] font-bold shadow-xs'
                      : 'border-gray-200 hover:border-gray-300 text-gray-700'
                  }`}
                >
                  <span className="text-xs sm:text-sm block">ঢাকার বাইরে</span>
                  <span className="text-xs text-[#F26E1D] font-black">৳১০০</span>
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="customer-notes" className="block text-xs font-medium text-gray-500 mb-1">
                বিশেষ কোনো নোট (ঐচ্ছিক)
              </label>
              <input
                id="customer-notes"
                type="text"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="যেমন: বিকেল ৫টার পর ডেলিভারি দিন"
                className="w-full text-xs px-3.5 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f]"
              />
            </div>
          </div>

          {/* Payment Method Box */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-gray-100 shadow-2xs space-y-3">
            <h2 className="text-base font-bold text-gray-900 border-b border-gray-100 pb-3">
              পেমেন্ট মেথড
            </h2>

            <div className="space-y-2">
              <label className="flex items-center gap-3 p-3.5 border-2 border-[#02718f] bg-blue-50/30 rounded-xl cursor-pointer">
                <input
                  type="radio"
                  name="payment"
                  checked={formData.paymentMethod === 'cod'}
                  onChange={() => setFormData({ ...formData, paymentMethod: 'cod' })}
                  className="text-[#02718f] focus:ring-[#02718f]"
                />
                <div>
                  <span className="text-xs sm:text-sm font-bold text-gray-900 block">
                    Cash on Delivery (ক্যাশ অন ডেলিভারি)
                  </span>
                  <span className="text-[11px] text-gray-500">
                    পণ্য হাতে পেয়ে দেখে টাকা পরিশোধ করুন।
                  </span>
                </div>
              </label>

              <label className="flex items-center gap-3 p-3.5 border border-gray-200 rounded-xl cursor-pointer hover:border-gray-300">
                <input
                  type="radio"
                  name="payment"
                  checked={formData.paymentMethod === 'bkash'}
                  onChange={() => setFormData({ ...formData, paymentMethod: 'bkash' })}
                  className="text-[#02718f] focus:ring-[#02718f]"
                />
                <div>
                  <span className="text-xs sm:text-sm font-bold text-gray-900 block">
                    bKash / Nagad / Online Payment
                  </span>
                  <span className="text-[11px] text-gray-500">
                    অর্ডার কনফার্ম করার পর পেমেন্ট গেটওয়ে ওপেন হবে।
                  </span>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Right Order Summary (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-gray-100 shadow-2xs space-y-4">
            <h2 className="text-base font-bold text-gray-900 border-b border-gray-100 pb-3">
              অর্ডারের বিবরণ ({items.length}টি পণ্য)
            </h2>

            {/* Item list */}
            <div className="divide-y divide-gray-100 max-h-60 overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.id} className="py-2.5 flex items-center gap-3">
                  <div className="relative w-12 h-12 rounded-lg bg-gray-50 overflow-hidden shrink-0 border border-gray-100">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-semibold text-gray-800 line-clamp-1">{item.name}</h4>
                    <span className="text-[11px] text-gray-400">
                      {formatPrice(item.price)} × {item.quantity}
                    </span>
                  </div>
                  <span className="text-xs font-black text-gray-900 shrink-0">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            {/* Calculations */}
            <div className="space-y-2 border-t border-gray-100 pt-3 text-xs sm:text-sm text-gray-600">
              <div className="flex justify-between">
                <span>পণ্যের মোট মূল্য:</span>
                <span className="font-bold text-gray-800">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>ডেলিভারি চার্জ:</span>
                <span className="font-bold text-gray-800">{formatPrice(formData.deliveryCharge)}</span>
              </div>
              <div className="border-t border-gray-200 pt-2 flex justify-between items-baseline">
                <span className="text-sm font-black text-gray-900">সর্বমোট (Grand Total):</span>
                <span className="text-2xl font-black text-[#F26E1D]">
                  {formatPrice(grandTotal)}
                </span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-[#F26E1D] hover:bg-[#d6590f] active:scale-98 text-white rounded-xl font-black text-base shadow-lg shadow-orange-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? 'অর্ডার সেভ হচ্ছে...' : 'অর্ডার কনফার্ম করুন'}
            </button>

            <div className="pt-2 text-center text-[11px] text-gray-400 flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>১০০% নিরাপদ ও বিশ্বস্ত ডেলিভারি গ্যারান্টি</span>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
