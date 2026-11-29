'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ShieldCheck, Truck, ArrowLeft, CheckCircle2, Lock, CreditCard } from 'lucide-react';
import { useCart } from '@/lib/cartContext';
import { formatPrice } from '@/lib/utils';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
    shippingMethod: 'standard', // standard | express
    shippingCharge: 0,
    paymentMethod: 'card', // card | paypal | cod
    notes: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const shippingCost = formData.shippingMethod === 'express' ? 9.95 : subtotal >= 35 ? 0 : 4.95;
  const grandTotal = subtotal + shippingCost;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.address.trim() || !formData.city.trim() || !formData.zipCode.trim()) {
      setErrorMessage('Please complete all required shipping fields.');
      return;
    }

    if (items.length === 0) {
      setErrorMessage('Your cart is empty. Please select a product first.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const orderPayload = {
        orderId: `PP-${Math.floor(100000 + Math.random() * 900000)}`,
        customer: {
          ...formData,
          shippingCharge: shippingCost,
        },
        items,
        subtotal,
        shipping: shippingCost,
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
      router.push('/order-success');
    } catch (err) {
      console.error(err);
      setErrorMessage('Failed to place order. Please try again.');
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-black text-gray-900">Your Cart is Empty</h1>
        <p className="text-xs text-gray-500">Add PurePurr™ to your cart to proceed with checkout.</p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#02718f] text-white rounded-xl text-xs font-bold"
        >
          <ArrowLeft className="w-4 h-4" /> Return to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-[#02718f]"
        >
          <ArrowLeft className="w-4 h-4" /> Continue Shopping
        </Link>
        <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
          <Lock className="w-3.5 h-3.5" /> 256-Bit Encrypted Secure Checkout
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Form (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Shipping Address Box */}
          <div className="bg-white p-5 sm:p-6 rounded-3xl border border-gray-200/80 shadow-xs space-y-4">
            <h2 className="text-base font-bold text-gray-900 border-b border-gray-100 pb-3 flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#02718f]" /> 1. Shipping Details
            </h2>

            {errorMessage && (
              <div className="p-3 bg-red-50 text-red-600 rounded-xl text-xs font-semibold">
                {errorMessage}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="e.g. John Doe"
                  className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f] focus:bg-white transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Email Address (for tracking) *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. john@example.com"
                  className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f] focus:bg-white transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Phone Number (for courier)</label>
                <input
                  type="tel"
                  value={formData.phoneNumber}
                  onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                  placeholder="e.g. +1 (555) 000-0000"
                  className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f] focus:bg-white transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Country *</label>
                <select
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f] focus:bg-white transition-all"
                >
                  <option value="United States">United States (US)</option>
                  <option value="United Kingdom">United Kingdom (UK)</option>
                  <option value="Canada">Canada (CA)</option>
                  <option value="Australia">Australia (AU)</option>
                  <option value="Germany">Germany (DE)</option>
                  <option value="France">France (FR)</option>
                  <option value="Worldwide">Other / Worldwide</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Street Address *</label>
              <input
                type="text"
                required
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="123 Maple Street, Apt 4B"
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f] focus:bg-white transition-all"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">City *</label>
                <input
                  type="text"
                  required
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="Austin"
                  className="w-full text-xs sm:text-sm px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f] focus:bg-white transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">State / Province</label>
                <input
                  type="text"
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  placeholder="TX"
                  className="w-full text-xs sm:text-sm px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f] focus:bg-white transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">ZIP / Postal Code *</label>
                <input
                  type="text"
                  required
                  value={formData.zipCode}
                  onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                  placeholder="78701"
                  className="w-full text-xs sm:text-sm px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f] focus:bg-white transition-all"
                />
              </div>
            </div>

            {/* Shipping Method */}
            <div className="pt-2">
              <label className="block text-xs font-bold text-gray-700 mb-2">Shipping Method</label>
              <div className="space-y-2">
                <div
                  onClick={() => setFormData({ ...formData, shippingMethod: 'standard' })}
                  className={`p-3 rounded-2xl border text-xs flex items-center justify-between cursor-pointer ${
                    formData.shippingMethod === 'standard'
                      ? 'border-[#02718f] bg-[#02718f]/5 font-bold'
                      : 'border-gray-200 bg-white'
                  }`}
                >
                  <div>
                    <p className="text-gray-900">Standard Tracked Delivery (7-12 business days)</p>
                    <p className="text-[11px] text-gray-400 font-normal">USPS / Royal Mail / Global Express</p>
                  </div>
                  <span className="text-emerald-600 font-bold">
                    {subtotal >= 35 ? 'FREE' : '$4.95'}
                  </span>
                </div>

                <div
                  onClick={() => setFormData({ ...formData, shippingMethod: 'express' })}
                  className={`p-3 rounded-2xl border text-xs flex items-center justify-between cursor-pointer ${
                    formData.shippingMethod === 'express'
                      ? 'border-[#02718f] bg-[#02718f]/5 font-bold'
                      : 'border-gray-200 bg-white'
                  }`}
                >
                  <div>
                    <p className="text-gray-900">Express Priority Insured (5-9 business days)</p>
                    <p className="text-[11px] text-gray-400 font-normal">Includes loss &amp; damage protection guarantee</p>
                  </div>
                  <span className="text-gray-900 font-bold">$9.95</span>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Method Box */}
          <div className="bg-white p-5 sm:p-6 rounded-3xl border border-gray-200/80 shadow-xs space-y-4">
            <h2 className="text-base font-bold text-gray-900 border-b border-gray-100 pb-3 flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-[#02718f]" /> 2. Payment Method
            </h2>

            <div className="space-y-2.5">
              <label
                className={`flex items-center justify-between p-3.5 rounded-2xl border cursor-pointer ${
                  formData.paymentMethod === 'card'
                    ? 'border-[#02718f] bg-[#02718f]/5'
                    : 'border-gray-200 bg-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="payment"
                    checked={formData.paymentMethod === 'card'}
                    onChange={() => setFormData({ ...formData, paymentMethod: 'card' })}
                    className="text-[#02718f]"
                  />
                  <div>
                    <p className="text-xs font-bold text-gray-900">Credit / Debit Card</p>
                    <p className="text-[11px] text-gray-400">Visa, Mastercard, Amex, Discover</p>
                  </div>
                </div>
                <div className="flex gap-1 text-[10px] font-bold text-gray-500">
                  <span className="bg-gray-100 px-2 py-0.5 rounded">VISA</span>
                  <span className="bg-gray-100 px-2 py-0.5 rounded">MC</span>
                  <span className="bg-gray-100 px-2 py-0.5 rounded">AMEX</span>
                </div>
              </label>

              <label
                className={`flex items-center justify-between p-3.5 rounded-2xl border cursor-pointer ${
                  formData.paymentMethod === 'paypal'
                    ? 'border-[#02718f] bg-[#02718f]/5'
                    : 'border-gray-200 bg-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="payment"
                    checked={formData.paymentMethod === 'paypal'}
                    onChange={() => setFormData({ ...formData, paymentMethod: 'paypal' })}
                    className="text-[#02718f]"
                  />
                  <div>
                    <p className="text-xs font-bold text-gray-900">PayPal</p>
                    <p className="text-[11px] text-gray-400">Safe, 1-click checkout</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#003087]">PayPal</span>
              </label>
            </div>
          </div>
        </div>

        {/* Right Summary (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white p-5 sm:p-6 rounded-3xl border border-gray-200/80 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-gray-900 pb-3 border-b border-gray-100">
              Order Summary ({items.length} items)
            </h3>

            {/* Items */}
            <div className="space-y-3 max-h-60 overflow-y-auto">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3 items-center text-xs">
                  <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-gray-50 border border-gray-100 shrink-0">
                    <Image src={item.image} alt={item.name} fill className="object-cover" sizes="56px" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-gray-900 truncate">{item.name}</p>
                    <p className="text-gray-400 text-[11px]">Qty: {item.quantity}</p>
                    {item.selectedColor && (
                      <p className="text-gray-400 text-[11px]">Color: {item.selectedColor}</p>
                    )}
                  </div>
                  <p className="font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>

            {/* Calculations */}
            <div className="space-y-2 pt-3 border-t border-gray-100 text-xs">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-bold text-gray-900">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className="font-bold text-emerald-600">
                  {shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-base font-black text-gray-950 pt-2 border-t border-gray-100">
                <span>Total</span>
                <span>${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Complete Order Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-2 bg-[#F26E1D] hover:bg-[#d8580b] text-white text-sm sm:text-base font-black py-4 rounded-2xl shadow-lg shadow-orange-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
            >
              <Lock className="w-4 h-4" />
              <span>{isSubmitting ? 'PROCESSING ORDER...' : `COMPLETE ORDER • $${grandTotal.toFixed(2)}`}</span>
            </button>

            <div className="text-center pt-2">
              <p className="text-[11px] text-gray-400 flex items-center justify-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                30-Day Money Back Guarantee • No Questions Asked
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
