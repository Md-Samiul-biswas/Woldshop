'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Save, Plus } from 'lucide-react';

export default function NewProductPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    regular_price: '',
    categoryName: 'Smart Watches',
    categorySlug: 'smart-watch',
    brand: '',
    sku: '',
    image: '',
    short_description: '',
    description: '',
    featured: false,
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.price) {
      alert('Product Name and Price are required.');
      return;
    }

    try {
      setLoading(true);
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        router.push('/admin/products');
      } else {
        alert(data.error || 'Failed to save product');
      }
    } catch (e) {
      console.error(e);
      alert('Error creating product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/admin/products"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-gray-900"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Products
        </Link>
        <h1 className="text-xl font-black text-gray-900">Add New Product</h1>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-2xs space-y-6">
        {/* Name */}
        <div>
          <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
            Product Title *
          </label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="e.g. Ultra HD 4K Action Camera with Waterproof Case"
            className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f] focus:bg-white"
          />
        </div>

        {/* Pricing & Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
              Sale Price (৳) *
            </label>
            <input
              type="number"
              required
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              placeholder="e.g. 1950"
              className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f] focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
              Regular Price (৳)
            </label>
            <input
              type="number"
              value={formData.regular_price}
              onChange={(e) => setFormData({ ...formData, regular_price: e.target.value })}
              placeholder="e.g. 2950"
              className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f] focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
              Category
            </label>
            <select
              value={formData.categorySlug}
              onChange={handleCategoryChange}
              className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f] focus:bg-white"
            >
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Brand, SKU & Image */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
              Brand Name
            </label>
            <input
              type="text"
              value={formData.brand}
              onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
              placeholder="e.g. Sony, Anker, Baseus"
              className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f] focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
              SKU (Product Code)
            </label>
            <input
              type="text"
              value={formData.sku}
              onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
              placeholder="e.g. SW-CAM-01"
              className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f] focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
              Image URL
            </label>
            <input
              type="url"
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              placeholder="https://images.unsplash.com/..."
              className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f] focus:bg-white"
            />
          </div>
        </div>

        {/* Short Description */}
        <div>
          <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
            Short Highlight / Bullets
          </label>
          <input
            type="text"
            value={formData.short_description}
            onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
            placeholder="e.g. 4K 60fps video, 30M waterproof case, dual screen with remote"
            className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f] focus:bg-white"
          />
        </div>

        {/* Full Description */}
        <div>
          <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
            Detailed Product Description
          </label>
          <textarea
            rows={4}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Write full product specifications, features, warranty details..."
            className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#02718f] focus:bg-white"
          />
        </div>

        {/* Featured switch */}
        <div className="flex items-center gap-2 pt-1">
          <input
            type="checkbox"
            id="featured-checkbox"
            checked={formData.featured}
            onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
            className="rounded text-[#02718f] focus:ring-[#02718f] w-4 h-4 cursor-pointer"
          />
          <label htmlFor="featured-checkbox" className="text-xs font-bold text-gray-700 cursor-pointer">
            Feature this product on Homepage &amp; Flash Deals
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full sm:w-auto px-8 py-3 bg-[#02718f] hover:bg-[#015870] text-white font-bold rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md cursor-pointer disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          {loading ? 'Saving...' : 'Publish Product'}
        </button>
      </form>
    </div>
  );
}
