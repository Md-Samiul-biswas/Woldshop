'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  Save,
  Link2,
  DollarSign,
  Star,
  ShieldCheck,
  Truck,
  Image as ImageIcon,
  Plus,
  Trash2,
  Tag,
  Sparkles,
  Info,
  CheckCircle,
} from 'lucide-react';
import { addClientProduct } from '@/lib/productsStorage';

export default function NewProductPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState(false);

  // Form State with ALL AliExpress Product Details
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    categoryName: 'Smart Watches',
    categorySlug: 'smart-watch',
    brand: '',
    seller_name: '',
    store_badge: 'AliExpress Top Brand',
    sku: '',
    
    // Affiliate Link & CTA
    affiliate_url: '',
    button_text: 'BUY NOW ON ALIEXPRESS',

    // Pricing (USD $)
    price: '',
    regular_price: '',

    // Social Proof & Trust Metrics
    rating: '4.9',
    rating_count: '150',
    orders_count: '1,200+ sold',

    // Shipping & Guarantee
    shipping_info: 'Free Global Tracked Shipping',
    delivery_time: '7-12 Days Delivery',
    buyer_protection: 'AliExpress 75-Day Buyer Protection Guarantee',

    // Images
    main_image: '',
    gallery_images: ['', ''],

    // Descriptions & Highlights
    short_description: '',
    highlights: ['', '', ''],
    description: '',

    // Flags
    featured: true,
    is_flash_deal: false,
  });

  const categories = [
    { name: 'Smart Watches', slug: 'smart-watch' },
    { name: 'Headphones & Audio', slug: 'headphone' },
    { name: 'Kitchen & Blenders', slug: 'blender' },
    { name: 'Phones & Accessories', slug: 'mobiles' },
    { name: 'Cameras & Gadgets', slug: 'dslr-camera' },
    { name: 'Home Appliances', slug: 'home-appliances' },
  ];

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = categories.find((c) => c.slug === e.target.value);
    if (selected) {
      setFormData({
        ...formData,
        categoryName: selected.name,
        categorySlug: selected.slug,
      });
    }
  };

  // Auto-generate slug when name changes if slug is untouched
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    const generatedSlug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    setFormData((prev) => ({
      ...prev,
      name,
      slug: prev.slug === '' || prev.slug === prev.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
        ? generatedSlug
        : prev.slug,
    }));
  };

  // Highlights management
  const handleHighlightChange = (index: number, val: string) => {
    const updated = [...formData.highlights];
    updated[index] = val;
    setFormData({ ...formData, highlights: updated });
  };

  const addHighlightField = () => {
    setFormData({ ...formData, highlights: [...formData.highlights, ''] });
  };

  const removeHighlightField = (index: number) => {
    const updated = formData.highlights.filter((_, i) => i !== index);
    setFormData({ ...formData, highlights: updated });
  };

  // Gallery images management
  const handleGalleryChange = (index: number, val: string) => {
    const updated = [...formData.gallery_images];
    updated[index] = val;
    setFormData({ ...formData, gallery_images: updated });
  };

  const addGalleryField = () => {
    setFormData({ ...formData, gallery_images: [...formData.gallery_images, ''] });
  };

  const removeGalleryField = (index: number) => {
    const updated = formData.gallery_images.filter((_, i) => i !== index);
    setFormData({ ...formData, gallery_images: updated });
  };

  // Calculate live discount percentage
  const numPrice = parseFloat(formData.price) || 0;
  const numReg = parseFloat(formData.regular_price) || 0;
  const discountPercent = numReg > numPrice && numReg > 0 ? Math.round(((numReg - numPrice) / numReg) * 100) : 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.price) {
      alert('Product Title and Deal Price ($) are required.');
      return;
    }

    try {
      setLoading(true);

      // Clean gallery images & highlights
      const cleanImages = [
        formData.main_image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
        ...formData.gallery_images.filter((url) => url.trim().length > 0),
      ].map((url, i) => ({ id: i + 1, src: url, alt: formData.name }));

      const cleanHighlights = formData.highlights.filter((h) => h.trim().length > 0);

      const productPayload = {
        id: Date.now(),
        name: formData.name,
        slug: formData.slug || formData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
        price: numPrice,
        regular_price: numReg || numPrice,
        sale_price: numPrice,
        on_sale: discountPercent > 0,
        featured: formData.featured,
        is_flash_deal: formData.is_flash_deal,
        brand: formData.brand || 'AliExpress Official',
        seller_name: formData.seller_name || formData.brand || 'Verified Global Supplier',
        store_badge: formData.store_badge,
        sku: formData.sku || `ALI-${Math.floor(1000 + Math.random() * 9000)}`,
        stock_status: 'instock',
        in_stock: true,
        rating: parseFloat(formData.rating) || 4.9,
        rating_count: parseInt(formData.rating_count) || 100,
        orders_count: formData.orders_count || '1,000+ sold',
        shipping_info: formData.shipping_info,
        delivery_time: formData.delivery_time,
        buyer_protection: formData.buyer_protection,
        button_text: formData.button_text || 'BUY NOW ON ALIEXPRESS',
        affiliate_url: formData.affiliate_url,
        external_url: formData.affiliate_url,
        short_description: formData.short_description,
        description: formData.description || formData.short_description || formData.name,
        highlights: cleanHighlights,
        images: cleanImages,
        categories: [
          {
            id: 1,
            name: formData.categoryName,
            slug: formData.categorySlug,
          },
        ],
      };

      // 1. Save to client storage (instant client fallback)
      addClientProduct(productPayload as any);

      // 2. Also send to API endpoint
      try {
        await fetch('/api/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(productPayload),
        });
      } catch (err) {
        console.warn('API sync completed with client storage');
      }

      setSuccessMsg(true);
      setTimeout(() => {
        router.push('/admin/products');
      }, 1200);
    } catch (e: any) {
      console.error(e);
      alert('Error creating product: ' + e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <Link
          href="/admin/products"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Product List
        </Link>
        <span className="text-xs font-bold text-[#F26E1D] bg-orange-50 border border-orange-200 px-3 py-1 rounded-full">
          AliExpress Affiliate Product Uploader
        </span>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200/80 shadow-xs p-6 sm:p-8">
        <div className="mb-6 border-b border-gray-100 pb-4">
          <h1 className="text-2xl font-black text-gray-900">Upload AliExpress Product</h1>
          <p className="text-xs text-gray-500 mt-1">
            Fill in the AliExpress product details, pricing, direct affiliate link, reviews, and images.
          </p>
        </div>

        {successMsg && (
          <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-2.5 text-xs font-bold text-emerald-800 animate-pulse">
            <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>প্রোডাক্ট সফলভাবে যুক্ত করা হয়েছে! প্রোডাক্ট তালিকায় নিয়ে যাওয়া হচ্ছে...</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Section 1: Crucial AliExpress Affiliate Link */}
          <div className="p-4 sm:p-5 bg-gradient-to-r from-orange-50/70 to-amber-50/50 rounded-2xl border-2 border-orange-300 space-y-3">
            <div className="flex items-center gap-2">
              <Link2 className="w-5 h-5 text-[#F26E1D]" />
              <label className="text-sm font-black text-gray-900 uppercase tracking-wide">
                1. AliExpress Affiliate Tracking Link (Deep Link) *
              </label>
            </div>
            <p className="text-[11px] text-gray-600 leading-relaxed">
              AliExpress Portals থেকে জেনারেট করা আপনার অ্যাফিলিয়েট ট্র্যাকিং লিংক (যেমন: <code>https://s.click.aliexpress.com/e/_...</code>) অথবা প্রোডাক্টের মূল লিংক এখানে দিন। কাস্টমার "Buy Now on AliExpress" বাটনে ক্লিক করলে এই লিংকে রিডাইরেক্ট হবে।
            </p>
            <input
              type="url"
              required
              value={formData.affiliate_url}
              onChange={(e) => setFormData({ ...formData, affiliate_url: e.target.value })}
              placeholder="https://s.click.aliexpress.com/e/_Dk..."
              className="w-full text-xs sm:text-sm px-4 py-3 bg-white border border-orange-300 rounded-xl focus:outline-hidden focus:border-[#F26E1D] font-mono text-gray-800 shadow-2xs"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div>
                <label className="block text-[11px] font-bold text-gray-700 uppercase mb-1">
                  Button Text (CTA)
                </label>
                <input
                  type="text"
                  value={formData.button_text}
                  onChange={(e) => setFormData({ ...formData, button_text: e.target.value })}
                  placeholder="BUY NOW ON ALIEXPRESS"
                  className="w-full text-xs px-3.5 py-2 bg-white border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#F26E1D]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-700 uppercase mb-1">
                  Store / Supplier Badge
                </label>
                <input
                  type="text"
                  value={formData.store_badge}
                  onChange={(e) => setFormData({ ...formData, store_badge: e.target.value })}
                  placeholder="AliExpress Top Brand / Verified Supplier"
                  className="w-full text-xs px-3.5 py-2 bg-white border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#F26E1D]"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Product Title & Slug */}
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-800 uppercase mb-1">
                Product Title (AliExpress Full Title) *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={handleNameChange}
                placeholder="e.g. Haylou Solar Pro Smartwatch 1.43'' AMOLED Display Bluetooth Phone Call"
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f] focus:bg-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  URL Slug (Auto-generated)
                </label>
                <input
                  type="text"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  placeholder="haylou-solar-pro-smartwatch"
                  className="w-full text-xs px-3.5 py-2 bg-gray-50 border border-gray-200 rounded-xl font-mono text-gray-700 focus:outline-hidden focus:border-[#02718f] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  Category
                </label>
                <select
                  value={formData.categorySlug}
                  onChange={handleCategoryChange}
                  className="w-full text-xs px-3.5 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f] focus:bg-white cursor-pointer"
                >
                  {categories.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Section 3: Pricing in USD ($) */}
          <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-gray-900 uppercase flex items-center gap-1.5">
                <DollarSign className="w-4 h-4 text-emerald-600" /> AliExpress Pricing (USD $) *
              </span>
              {discountPercent > 0 && (
                <span className="text-xs font-black text-white bg-[#F26E1D] px-2.5 py-0.5 rounded-full flex items-center gap-1">
                  <Tag className="w-3 h-3" /> Save {discountPercent}% OFF
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[11px] font-bold text-gray-700 uppercase mb-1">
                  AliExpress Deal Price ($) *
                </label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  placeholder="e.g. 29.99"
                  className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-white border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f] font-bold text-gray-900"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-700 uppercase mb-1">
                  Original Regular Price ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.regular_price}
                  onChange={(e) => setFormData({ ...formData, regular_price: e.target.value })}
                  placeholder="e.g. 59.99"
                  className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-white border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f] text-gray-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-700 uppercase mb-1">
                  Brand / Manufacturer
                </label>
                <input
                  type="text"
                  value={formData.brand}
                  onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                  placeholder="e.g. Haylou, Anker, Baseus"
                  className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-white border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f]"
                />
              </div>
            </div>
          </div>

          {/* Section 4: AliExpress Reviews & Social Proof */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1 flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" /> AliExpress Rating (1.0 - 5.0)
              </label>
              <input
                type="number"
                step="0.1"
                min="1"
                max="5"
                value={formData.rating}
                onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
                placeholder="4.9"
                className="w-full text-xs sm:text-sm px-3.5 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                Reviews Count
              </label>
              <input
                type="number"
                value={formData.rating_count}
                onChange={(e) => setFormData({ ...formData, rating_count: e.target.value })}
                placeholder="e.g. 1420"
                className="w-full text-xs sm:text-sm px-3.5 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                Orders / Sold Count
              </label>
              <input
                type="text"
                value={formData.orders_count}
                onChange={(e) => setFormData({ ...formData, orders_count: e.target.value })}
                placeholder="e.g. 5,000+ sold"
                className="w-full text-xs sm:text-sm px-3.5 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f] focus:bg-white"
              />
            </div>
          </div>

          {/* Section 5: Shipping & Guarantees */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1 flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 text-[#02718f]" /> Shipping Tagline
              </label>
              <input
                type="text"
                value={formData.shipping_info}
                onChange={(e) => setFormData({ ...formData, shipping_info: e.target.value })}
                placeholder="Free Global Tracked Shipping"
                className="w-full text-xs px-3.5 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Buyer Protection Guarantee
              </label>
              <input
                type="text"
                value={formData.buyer_protection}
                onChange={(e) => setFormData({ ...formData, buyer_protection: e.target.value })}
                placeholder="AliExpress 75-Day Buyer Protection"
                className="w-full text-xs px-3.5 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f] focus:bg-white"
              />
            </div>
          </div>

          {/* Section 6: Image URLs */}
          <div className="space-y-3 p-4 bg-gray-50 rounded-2xl border border-gray-200">
            <div className="flex items-center gap-2">
              <ImageIcon className="w-4 h-4 text-[#02718f]" />
              <span className="text-xs font-bold text-gray-900 uppercase">Product Image URLs</span>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-700 uppercase mb-1">
                Primary Featured Image URL *
              </label>
              <input
                type="url"
                required
                value={formData.main_image}
                onChange={(e) => setFormData({ ...formData, main_image: e.target.value })}
                placeholder="https://images.unsplash.com/... or AliExpress Image URL"
                className="w-full text-xs px-3.5 py-2 bg-white border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f]"
              />
              {formData.main_image && (
                <div className="mt-2 relative w-20 h-20 rounded-lg overflow-hidden border border-gray-200 bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={formData.main_image} alt="Preview" className="w-full h-full object-cover" />
                </div>
              )}
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-700 uppercase mb-1">
                Additional Gallery Images (Optional)
              </label>
              <div className="space-y-2">
                {formData.gallery_images.map((imgUrl, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="url"
                      value={imgUrl}
                      onChange={(e) => handleGalleryChange(idx, e.target.value)}
                      placeholder={`Gallery Image #${idx + 2} URL`}
                      className="flex-1 text-xs px-3.5 py-2 bg-white border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f]"
                    />
                    <button
                      type="button"
                      onClick={() => removeGalleryField(idx)}
                      className="p-2 text-gray-400 hover:text-red-500 rounded-lg"
                      title="Remove"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={addGalleryField}
                className="mt-2 text-xs font-bold text-[#02718f] hover:underline flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Add Another Gallery Image
              </button>
            </div>
          </div>

          {/* Section 7: Key Features / Bullet Highlights */}
          <div className="space-y-2 p-4 bg-gray-50 rounded-2xl border border-gray-200">
            <span className="text-xs font-bold text-gray-900 uppercase flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-500" /> Key Features &amp; Bullet Highlights
            </span>
            <p className="text-[11px] text-gray-500">
              AliExpress ডেসক্রিপশন থেকে মূল আকর্ষণীয় বৈশিষ্ট্যগুলো এখানে পয়েন্ট আকারে দিন।
            </p>

            <div className="space-y-2 pt-1">
              {formData.highlights.map((hl, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="text-xs font-bold text-gray-400 w-5 text-right">{idx + 1}.</span>
                  <input
                    type="text"
                    value={hl}
                    onChange={(e) => handleHighlightChange(idx, e.target.value)}
                    placeholder={`e.g. 1.43" AMOLED Display with Always-On Mode`}
                    className="flex-1 text-xs px-3.5 py-2 bg-white border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f]"
                  />
                  <button
                    type="button"
                    onClick={() => removeHighlightField(idx)}
                    className="p-2 text-gray-400 hover:text-red-500 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={addHighlightField}
              className="mt-2 text-xs font-bold text-[#02718f] hover:underline flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Add Another Bullet Point
            </button>
          </div>

          {/* Section 8: Descriptions */}
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                Short Highlight Summary
              </label>
              <input
                type="text"
                value={formData.short_description}
                onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
                placeholder="e.g. 1.43-inch HD AMOLED anti-glare display, Bluetooth phone calls, 100+ workout modes."
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                Full Technical Specifications &amp; Overview
              </label>
              <textarea
                rows={5}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Write full product specifications, features, packaging list, battery specs..."
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f] focus:bg-white"
              />
            </div>
          </div>

          {/* Section 9: Featured Switches */}
          <div className="flex flex-wrap items-center gap-6 pt-2 border-t border-gray-100">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                className="w-4 h-4 rounded text-[#02718f] focus:ring-[#02718f]"
              />
              <span className="text-xs font-bold text-gray-700">Feature on Homepage / Top Picks</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.is_flash_deal}
                onChange={(e) => setFormData({ ...formData, is_flash_deal: e.target.checked })}
                className="w-4 h-4 rounded text-[#F26E1D] focus:ring-[#F26E1D]"
              />
              <span className="text-xs font-bold text-gray-700">Mark as Flash Deal / Hot Promo</span>
            </label>
          </div>

          {/* Submit CTA */}
          <div className="pt-4 border-t border-gray-100 flex items-center justify-end gap-3">
            <Link
              href="/admin/products"
              className="px-5 py-2.5 rounded-xl border border-gray-200 text-xs font-bold text-gray-600 hover:bg-gray-50"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={loading}
              className="px-8 py-3 bg-gradient-to-r from-[#F26E1D] to-[#ff4747] hover:from-[#d8580b] hover:to-[#e03535] text-white font-black rounded-xl text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-orange-500/20 active:scale-95 cursor-pointer disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {loading ? 'Publishing...' : 'Publish AliExpress Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
