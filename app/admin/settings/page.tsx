'use client';

import React, { useEffect, useState } from 'react';
import {
  Settings,
  Save,
  CheckCircle2,
  Image as ImageIcon,
  Sliders,
  Phone,
  Layout,
  Truck,
  Plus,
  Trash2,
  ExternalLink,
  Store,
} from 'lucide-react';
import {
  getStoreSettings,
  saveStoreSettings,
  StoreSettings,
  DEFAULT_SETTINGS,
  HeroSlide,
  NavLink,
} from '@/lib/settings';

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState<'branding' | 'slider' | 'header' | 'footer' | 'shipping' | 'affiliate'>('affiliate');
  const [settings, setSettings] = useState<StoreSettings>(DEFAULT_SETTINGS);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setSettings(getStoreSettings());
  }, []);

  const handleSave = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setLoading(true);
    setSavedSuccess(false);

    try {
      saveStoreSettings(settings);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      console.error(err);
      alert('Failed to save settings');
    } finally {
      setLoading(false);
    }
  };

  // Slider actions
  const handleAddSlide = () => {
    const newSlide: HeroSlide = {
      id: Date.now(),
      badge: 'NEW ARRIVAL',
      title: 'Amazing Deal.\nShop Now.',
      subtitle: 'Premium gadgets at unbeatable prices with fast home delivery.',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
      link: '/shop',
      bgGradient: 'from-[#02718f] via-[#045065] to-[#081621]',
    };
    setSettings({
      ...settings,
      heroSlides: [...settings.heroSlides, newSlide],
    });
  };

  const handleUpdateSlide = (index: number, field: keyof HeroSlide, value: string) => {
    const updated = [...settings.heroSlides];
    updated[index] = { ...updated[index], [field]: value };
    setSettings({ ...settings, heroSlides: updated });
  };

  const handleDeleteSlide = (index: number) => {
    if (settings.heroSlides.length <= 1) {
      alert('কমপক্ষে একটি স্লাইড থাকা আবশ্যক!');
      return;
    }
    const updated = settings.heroSlides.filter((_, i) => i !== index);
    setSettings({ ...settings, heroSlides: updated });
  };

  // Header Nav Links actions
  const handleAddNavLink = () => {
    const newLink: NavLink = {
      id: Date.now(),
      title: 'New Category',
      url: '/shop',
    };
    setSettings({
      ...settings,
      headerLinks: [...settings.headerLinks, newLink],
    });
  };

  const handleUpdateNavLink = (index: number, field: keyof NavLink, value: string) => {
    const updated = [...settings.headerLinks];
    updated[index] = { ...updated[index], [field]: value };
    setSettings({ ...settings, headerLinks: updated });
  };

  const handleDeleteNavLink = (index: number) => {
    const updated = settings.headerLinks.filter((_, i) => i !== index);
    setSettings({ ...settings, headerLinks: updated });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Title & Save Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">
            স্টোর থিম ও সেটিংস কাস্টমাইজার (Store Customizer)
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            লোগো, ব্যানার স্লাইডার, হটলাইন নম্বর, ফুটার লিংক ও ডেলিভারি চার্জ পরিবর্তন করুন
          </p>
        </div>

        <button
          onClick={() => handleSave()}
          disabled={loading}
          className="flex items-center gap-2 bg-[#02718f] hover:bg-[#038cb2] text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-xs transition-colors self-start sm:self-auto cursor-pointer"
        >
          <Save className="w-4 h-4" />
          {loading ? 'সংরক্ষণ হচ্ছে...' : 'Save All Changes'}
        </button>
      </div>

      {savedSuccess && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-semibold flex items-center gap-2 shadow-2xs animate-fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          <span>সেটিংস সফলভাবে সংরক্ষিত হয়েছে! আপনার লাইভ ওয়েবসাইটে পরিবর্তনগুলো সাথে সাথে কার্যকর হয়েছে।</span>
        </div>
      )}

      {/* Tabs Bar */}
      <div className="flex items-center gap-2 border-b border-gray-200 pb-2 overflow-x-auto scrollbar-none text-xs font-bold">
        <button
          onClick={() => setActiveTab('branding')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-colors cursor-pointer ${
            activeTab === 'branding'
              ? 'bg-[#02718f] text-white shadow-xs'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <Store className="w-4 h-4" />
          লোগো ও ব্র্যান্ডিং
        </button>

        <button
          onClick={() => setActiveTab('slider')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-colors cursor-pointer ${
            activeTab === 'slider'
              ? 'bg-[#02718f] text-white shadow-xs'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <Sliders className="w-4 h-4" />
          হিরো স্লাইডার ব্যানার ({settings.heroSlides.length})
        </button>

        <button
          onClick={() => setActiveTab('header')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-colors cursor-pointer ${
            activeTab === 'header'
              ? 'bg-[#02718f] text-white shadow-xs'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <Phone className="w-4 h-4" />
          হটলাইন ও হেডার মেনু
        </button>

        <button
          onClick={() => setActiveTab('footer')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-colors cursor-pointer ${
            activeTab === 'footer'
              ? 'bg-[#02718f] text-white shadow-xs'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <Layout className="w-4 h-4" />
          ফুটার ও ঠিকানা
        </button>

        <button
          onClick={() => setActiveTab('shipping')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-colors cursor-pointer ${
            activeTab === 'shipping'
              ? 'bg-[#02718f] text-white shadow-xs'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <Truck className="w-4 h-4" />
          ডেলিভারি চার্জ
        </button>

        <button
          onClick={() => setActiveTab('affiliate')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-colors cursor-pointer ${
            activeTab === 'affiliate'
              ? 'bg-[#F26E1D] text-white shadow-xs'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <ExternalLink className="w-4 h-4" />
          AliExpress Affiliate কানেকশন
        </button>
      </div>

      {/* Tab 1: Logo & Branding */}
      {activeTab === 'branding' && (
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-2xs space-y-4">
          <h2 className="text-base font-bold text-gray-900 border-b border-gray-100 pb-3 flex items-center gap-2">
            <Store className="w-4 h-4 text-[#02718f]" /> স্টোর ব্র্যান্ডিং ও লোগো
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">দোকানের নাম (Site Name)</label>
              <input
                type="text"
                value={settings.siteName}
                onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                className="w-full text-xs px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:border-[#02718f] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">ট্যাগলাইন (Tagline / Slogan)</label>
              <input
                type="text"
                value={settings.tagline}
                onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                className="w-full text-xs px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:border-[#02718f] focus:bg-white"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-gray-700 mb-1">
                কাস্টম লোগো ইমেজ লিংক (Custom Logo Image URL - Optional)
              </label>
              <input
                type="url"
                placeholder="https://example.com/logo.png (খালি রাখলে ডিফল্ট সুন্দর টেক্সট লোগো দেখাবে)"
                value={settings.logoUrl || ''}
                onChange={(e) => setSettings({ ...settings, logoUrl: e.target.value })}
                className="w-full text-xs px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:border-[#02718f] focus:bg-white"
              />
              <p className="text-[11px] text-gray-400 mt-1">
                ইন্টারনেটে আপলোড করা যেকোনো ছবির ডিরেক্ট লিংক এখানে পেস্ট করতে পারেন। খালি রাখলে SHOPWORLD লোগো দেখাবে।
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Hero Slider */}
      {activeTab === 'slider' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-gray-900">হোমপেজ স্লাইডার ব্যানার</h2>
              <p className="text-xs text-gray-500">হোমপেজের মূল ক্যারোসেল ব্যানারের লেখা, ছবি ও লিংক পরিবর্তন করুন</p>
            </div>

            <button
              onClick={handleAddSlide}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-[#02718f] hover:bg-[#038cb2] text-white text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Add New Slide
            </button>
          </div>

          <div className="space-y-4">
            {settings.heroSlides.map((slide, idx) => (
              <div
                key={slide.id}
                className="bg-white p-5 rounded-2xl border border-gray-100 shadow-2xs space-y-4 relative"
              >
                <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                  <span className="text-xs font-black text-gray-800">Slide #{idx + 1}</span>
                  <button
                    onClick={() => handleDeleteSlide(idx)}
                    className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                    title="Delete Slide"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-700 mb-1">ব্যাজ ট্যাগ (Badge)</label>
                    <input
                      type="text"
                      value={slide.badge}
                      onChange={(e) => handleUpdateSlide(idx, 'badge', e.target.value)}
                      className="w-full text-xs px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-700 mb-1">হেডলাইন (Headline)</label>
                    <input
                      type="text"
                      value={slide.title}
                      onChange={(e) => handleUpdateSlide(idx, 'title', e.target.value)}
                      className="w-full text-xs px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-700 mb-1">বাটন লিংক (Target URL)</label>
                    <input
                      type="text"
                      value={slide.link}
                      onChange={(e) => handleUpdateSlide(idx, 'link', e.target.value)}
                      className="w-full text-xs px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-bold text-gray-700 mb-1">বিবরণ (Subtitle)</label>
                    <input
                      type="text"
                      value={slide.subtitle}
                      onChange={(e) => handleUpdateSlide(idx, 'subtitle', e.target.value)}
                      className="w-full text-xs px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-700 mb-1">ব্যানার ছবির লিংক (Image URL)</label>
                    <input
                      type="url"
                      value={slide.image}
                      onChange={(e) => handleUpdateSlide(idx, 'image', e.target.value)}
                      className="w-full text-xs px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Header & Hotline */}
      {activeTab === 'header' && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-2xs space-y-4">
            <h2 className="text-base font-bold text-gray-900 border-b border-gray-100 pb-3 flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#02718f]" /> হেডার ও হটলাইন তথ্য
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">হটলাইন নম্বর (Hotline Phone)</label>
                <input
                  type="text"
                  value={settings.hotline}
                  onChange={(e) => setSettings({ ...settings, hotline: e.target.value })}
                  className="w-full text-xs px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:border-[#02718f]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">হেডার নোটিশ (Top Announcement Bar)</label>
                <input
                  type="text"
                  value={settings.announcement}
                  onChange={(e) => setSettings({ ...settings, announcement: e.target.value })}
                  className="w-full text-xs px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:border-[#02718f]"
                />
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-2xs space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div>
                <h3 className="text-sm font-bold text-gray-900">হেডার মেনু লিংকসমূহ (Header Nav Links)</h3>
                <p className="text-[11px] text-gray-400">হেডারে যে ক্যাটাগরি বা পেজের লিংকগুলো দেখাবে</p>
              </div>

              <button
                onClick={handleAddNavLink}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold rounded-xl transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Menu Item
              </button>
            </div>

            <div className="space-y-2.5">
              {settings.headerLinks.map((link, idx) => (
                <div key={link.id} className="flex items-center gap-3 bg-gray-50 p-2.5 rounded-xl border border-gray-200/60">
                  <div className="flex-1">
                    <input
                      type="text"
                      placeholder="মেনুর নাম (যেমন: Smart Watches)"
                      value={link.title}
                      onChange={(e) => handleUpdateNavLink(idx, 'title', e.target.value)}
                      className="w-full text-xs px-3 py-1.5 bg-white border border-gray-200 rounded-lg"
                    />
                  </div>

                  <div className="flex-1">
                    <input
                      type="text"
                      placeholder="লিংক (যেমন: /shop অথবা /product-category/smart-watch)"
                      value={link.url}
                      onChange={(e) => handleUpdateNavLink(idx, 'url', e.target.value)}
                      className="w-full text-xs px-3 py-1.5 bg-white border border-gray-200 rounded-lg"
                    />
                  </div>

                  <button
                    onClick={() => handleDeleteNavLink(idx)}
                    className="p-1.5 text-red-400 hover:text-red-600 rounded-lg transition-colors cursor-pointer"
                    title="Remove Menu Item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Footer */}
      {activeTab === 'footer' && (
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-2xs space-y-4">
          <h2 className="text-base font-bold text-gray-900 border-b border-gray-100 pb-3 flex items-center gap-2">
            <Layout className="w-4 h-4 text-[#02718f]" /> ফুটার বিবরণ ও কন্টাক্ট ইনফো
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">ফুটার বিবরণ (About ShopWorld)</label>
              <textarea
                rows={3}
                value={settings.footerAbout}
                onChange={(e) => setSettings({ ...settings, footerAbout: e.target.value })}
                className="w-full text-xs px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:border-[#02718f]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">অফিস ঠিকানা (Address)</label>
                <input
                  type="text"
                  value={settings.address}
                  onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                  className="w-full text-xs px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:border-[#02718f]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">কাস্টমার সাপোর্ট ইমেইল (Email)</label>
                <input
                  type="email"
                  value={settings.email}
                  onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                  className="w-full text-xs px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:border-[#02718f]"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 5: Shipping Rates */}
      {activeTab === 'shipping' && (
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-2xs space-y-4">
          <h2 className="text-base font-bold text-gray-900 border-b border-gray-100 pb-3 flex items-center gap-2">
            <Truck className="w-4 h-4 text-[#02718f]" /> ডেলিভারি চার্জ নির্ধারণ (Shipping Fees)
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">ঢাকার ভিতরে ডেলিভারি চার্জ (টাকা)</label>
              <input
                type="number"
                value={settings.shippingInsideDhaka}
                onChange={(e) => setSettings({ ...settings, shippingInsideDhaka: Number(e.target.value) })}
                className="w-full text-xs px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:border-[#02718f]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">ঢাকার বাইরে ডেলিভারি চার্জ (টাকা)</label>
              <input
                type="number"
                value={settings.shippingOutsideDhaka}
                onChange={(e) => setSettings({ ...settings, shippingOutsideDhaka: Number(e.target.value) })}
                className="w-full text-xs px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:border-[#02718f]"
              />
            </div>
          </div>
        </div>
      )}

      {/* Tab 6: AliExpress Affiliate Integration */}
      {activeTab === 'affiliate' && (
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-2xs space-y-5">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
              <ExternalLink className="w-4 h-4 text-[#F26E1D]" /> AliExpress Affiliate অ্যাকাউন্ট কানেকশন
            </h2>
            <a
              href="https://portals.aliexpress.com"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-[#02718f] hover:underline font-bold flex items-center gap-1"
            >
              AliExpress Portals ওপেন করুন <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="p-4 bg-orange-50 border border-orange-200 rounded-2xl text-xs text-orange-950 space-y-1">
            <p className="font-bold text-sm">💡 কীভাবে কমিশন ট্র্যাকিং কাজ করবে?</p>
            <p>
              AliExpress Portals-এ লগইন করার পর <strong>Tracking ID</strong> (বা Sub-ID) পাবেন। সেই আইডিটি নিচে বসিয়ে <strong>Save All Changes</strong> বাটনে ক্লিক করলেই আপনার স্টোরের সকল &ldquo;BUY ON ALIEXPRESS&rdquo; বাটন স্বয়ংক্রিয়ভাবে আপনার অ্যাফিলিয়েট ট্র্যাকিং কোড বহন করবে।
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                AliExpress Affiliate Tracking ID (Sub-ID)
              </label>
              <input
                type="text"
                placeholder="যেমন: shopworld বা আপনার পোর্টাল ট্র্যাকিং আইডি"
                value={settings.aliexpressTrackingId || ''}
                onChange={(e) => setSettings({ ...settings, aliexpressTrackingId: e.target.value })}
                className="w-full text-xs px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:border-[#02718f] focus:bg-white"
              />
              <p className="text-[11px] text-gray-400 mt-1">
                এটি আপনার AliExpress Portals ড্যাশবোর্ডে পাবেন (Tools &gt; Tracking ID)।
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Custom Portals Link / Referral URL (Optional)
              </label>
              <input
                type="url"
                placeholder="https://s.click.aliexpress.com/..."
                value={settings.aliexpressPortalUrl || ''}
                onChange={(e) => setSettings({ ...settings, aliexpressPortalUrl: e.target.value })}
                className="w-full text-xs px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:border-[#02718f] focus:bg-white"
              />
              <p className="text-[11px] text-gray-400 mt-1">
                আপনার অ্যাফিলিয়েট মূল রেফারেল লিঙ্ক (যদি থাকে)।
              </p>
            </div>
          </div>

          <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 text-xs text-gray-600 space-y-2">
            <h4 className="font-bold text-gray-800">নির্দিষ্ট কোনো প্রোডাক্টের স্পেসিফিক ডিল লিংক দিতে চান?</h4>
            <p>
              যেকোনো নির্দিষ্ট পণ্যের জন্য AliExpress Portals থেকে <strong>Link Generator</strong> দিয়ে শর্ট লিংক (যেমন <code>s.click.aliexpress.com/e/_XXXXXX</code>) নিয়ে ওয়ার্ডপ্রেস বা আমাদের অ্যাডমিন প্যানেলে পণ্যের <strong>External URL</strong> ফিল্ডে বসিয়ে দিলেই সেই পণ্যের জন্য সরাসরি ঐ লিংক কাজ করবে।
            </p>
          </div>
        </div>
      )}

      {/* Bottom Save Bar */}
      <div className="flex justify-end pt-4">
        <button
          onClick={() => handleSave()}
          disabled={loading}
          className="flex items-center gap-2 bg-[#02718f] hover:bg-[#038cb2] text-white text-xs font-bold px-6 py-3 rounded-xl shadow-xs transition-colors cursor-pointer"
        >
          <Save className="w-4 h-4" />
          {loading ? 'সংরক্ষণ হচ্ছে...' : 'Save All Changes'}
        </button>
      </div>
    </div>
  );
}
