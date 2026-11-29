'use client';

import React, { useEffect, useState } from 'react';
import { Settings, Save, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function AdminSettingsPage() {
  const [loading, setLoading] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [settings, setSettings] = useState({
    siteName: 'ShopWorld',
    hotline: '+880 1800-000000',
    email: 'support@shopworld.com',
    shippingInsideDhaka: 60,
    shippingOutsideDhaka: 100,
    dropshipSupplier: 'CJdropshipping',
    wcStoreUrl: '',
    wcConsumerKey: '',
    wcConsumerSecret: '',
  });

  useEffect(() => {
    fetch('/api/settings')
      .then((res) => res.json())
      .then((data) => {
        if (data.settings) setSettings(data.settings);
      })
      .catch(console.error);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      setSavedSuccess(false);
      const res = await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (data.success) {
        setSavedSuccess(true);
        setTimeout(() => setSavedSuccess(false), 3000);
      }
    } catch (e) {
      console.error(e);
      alert('Failed to save settings');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight">
          Store &amp; Dropshipping Settings
        </h1>
        <p className="text-xs text-gray-500 mt-0.5">
          Configure site details, shipping charges, and supplier auto-order bridges
        </p>
      </div>

      {savedSuccess && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" /> Settings updated successfully!
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* General Store Details */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-2xs space-y-4">
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider border-b border-gray-100 pb-3 flex items-center gap-2">
            <Settings className="w-4 h-4 text-[#02718f]" /> General Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Store Name
              </label>
              <input
                type="text"
                value={settings.siteName}
                onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Customer Support Hotline
              </label>
              <input
                type="text"
                value={settings.hotline}
                onChange={(e) => setSettings({ ...settings, hotline: e.target.value })}
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Support Email
              </label>
              <input
                type="email"
                value={settings.email}
                onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f]"
              />
            </div>
          </div>
        </div>

        {/* Shipping Charges */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-2xs space-y-4">
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider border-b border-gray-100 pb-3">
            Nationwide Delivery Charges
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Inside Dhaka Charge (৳)
              </label>
              <input
                type="number"
                value={settings.shippingInsideDhaka}
                onChange={(e) => setSettings({ ...settings, shippingInsideDhaka: Number(e.target.value) })}
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Outside Dhaka Charge (৳)
              </label>
              <input
                type="number"
                value={settings.shippingOutsideDhaka}
                onChange={(e) => setSettings({ ...settings, shippingOutsideDhaka: Number(e.target.value) })}
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f]"
              />
            </div>
          </div>
        </div>

        {/* Dropshipping & WooCommerce Sync */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-2xs space-y-4">
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider border-b border-gray-100 pb-3 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#F26E1D]" /> Dropshipping &amp; Supplier Auto-Order Bridge
          </h2>

          <div className="space-y-4 text-xs text-gray-600">
            <p>
              When you want to sync orders automatically with your cPanel WordPress / CJdropshipping plugin, enter your WooCommerce API credentials below:
            </p>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                WooCommerce Store URL
              </label>
              <input
                type="url"
                value={settings.wcStoreUrl || ''}
                onChange={(e) => setSettings({ ...settings, wcStoreUrl: e.target.value })}
                placeholder="https://api.yourdomain.com"
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Consumer Key (ck_...)
                </label>
                <input
                  type="text"
                  value={settings.wcConsumerKey || ''}
                  onChange={(e) => setSettings({ ...settings, wcConsumerKey: e.target.value })}
                  placeholder="ck_xxxxxxxxxxxxxxxx"
                  className="w-full text-xs px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Consumer Secret (cs_...)
                </label>
                <input
                  type="password"
                  value={settings.wcConsumerSecret || ''}
                  onChange={(e) => setSettings({ ...settings, wcConsumerSecret: e.target.value })}
                  placeholder="cs_xxxxxxxxxxxxxxxx"
                  className="w-full text-xs px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f]"
                />
              </div>
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full sm:w-auto px-8 py-3 bg-[#02718f] hover:bg-[#015870] text-white font-bold rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md cursor-pointer disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          {loading ? 'Saving...' : 'Save All Settings'}
        </button>
      </form>
    </div>
  );
}
