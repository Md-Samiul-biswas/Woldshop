'use client';

import React from 'react';
import { Star, ExternalLink, ShieldCheck, Truck, Check, Sparkles, Tag, ShoppingCart } from 'lucide-react';
import { Product } from '@/lib/types';
import { formatPrice, calculateDiscount } from '@/lib/utils';
import { getStoreSettings } from '@/lib/settings';

export default function ProductInfo({ product }: { product: Product }) {
  const discount = calculateDiscount(product.regular_price, product.price);
  const [trackingId, setTrackingId] = React.useState<string>('');

  React.useEffect(() => {
    const s = getStoreSettings();
    if (s.aliexpressTrackingId) {
      setTrackingId(s.aliexpressTrackingId);
    }
  }, []);

  // Generate AliExpress search / direct affiliate link with Tracking ID
  const trackingParam = trackingId ? `&tracking_id=${encodeURIComponent(trackingId)}` : '';
  const affiliateUrl =
    (product as any).external_url ||
    (product as any).affiliate_url ||
    `https://www.aliexpress.com/wholesale?SearchText=${encodeURIComponent(product.name)}${trackingParam}`;

  return (
    <div className="flex flex-col space-y-5">
      {/* 1. Category Tag & Stock Status */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          {product.categories?.[0] && (
            <span className="text-xs font-bold text-[#02718f] uppercase tracking-wider bg-cyan-50 border border-cyan-100 px-3 py-0.5 rounded-full">
              {product.categories[0].name}
            </span>
          )}
          <span className="text-xs text-emerald-600 font-bold flex items-center gap-1 bg-emerald-50 border border-emerald-100 px-2.5 py-0.5 rounded-full">
            <Check className="w-3.5 h-3.5" /> In Stock on AliExpress
          </span>
        </div>

        {/* Title */}
        <h1 className="text-xl sm:text-2xl md:text-3xl font-black text-gray-950 leading-tight">
          {product.name}
        </h1>

        {/* Rating, Orders & Social Proof */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-2.5 text-xs text-gray-500">
          <div className="flex items-center text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating || 5)
                    ? 'fill-amber-400 text-amber-400'
                    : 'text-gray-300'
                }`}
              />
            ))}
            <span className="ml-1.5 text-gray-900 font-bold">{product.rating || 4.9}</span>
            <span className="ml-1 text-gray-400">({product.rating_count || 120}+ reviews)</span>
          </div>
          <span>•</span>
          <span className="text-gray-700 font-bold bg-gray-100 px-2 py-0.5 rounded-md text-[11px]">
            {product.orders_count || '1,000+ sold'}
          </span>
          <span>•</span>
          <span className="text-emerald-700 font-semibold flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            {product.seller_name || product.brand || 'Verified Global Supplier'}
          </span>
        </div>
      </div>

      {/* 2. Price Box */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-orange-50/60 to-amber-50/40 rounded-2xl border border-orange-200/80 flex items-center justify-between">
        <div>
          <div className="text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-0.5">
            AliExpress Deal Price:
          </div>
          <div className="flex items-baseline gap-2.5">
            <span className="text-2xl sm:text-3xl font-black text-[#F26E1D]">
              {formatPrice(product.price)}
            </span>
            {product.regular_price > product.price && (
              <span className="text-sm sm:text-base text-gray-400 line-through font-semibold">
                {formatPrice(product.regular_price)}
              </span>
            )}
          </div>
        </div>

        {discount > 0 && (
          <span className="bg-[#F26E1D] text-white text-xs font-black px-3.5 py-1.5 rounded-full shadow-xs flex items-center gap-1 uppercase tracking-wide">
            <Tag className="w-3.5 h-3.5" /> Save {discount}%
          </span>
        )}
      </div>

      {/* 3. Short Description & Highlights */}
      {product.short_description && (
        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
          {product.short_description}
        </p>
      )}

      {product.highlights && product.highlights.length > 0 && (
        <div className="bg-gray-50/70 p-3.5 rounded-xl border border-gray-100 space-y-1.5">
          <div className="text-[11px] font-bold text-gray-700 uppercase tracking-wide">
            Key Features:
          </div>
          <ul className="text-xs text-gray-600 space-y-1 list-disc list-inside">
            {product.highlights.map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ul>
        </div>
      )}

      {/* 4. PRIMARY ALIEXPRESS AFFILIATE CTA BUTTON */}
      <div className="space-y-2 pt-2">
        <a
          href={affiliateUrl}
          target="_blank"
          rel="nofollow sponsored noopener noreferrer"
          className="w-full py-4 px-4 sm:px-8 bg-gradient-to-r from-[#F26E1D] to-[#ff4747] hover:from-[#d8580b] hover:to-[#e03535] text-white rounded-2xl font-black text-sm sm:text-lg flex items-center justify-center gap-2.5 shadow-xl shadow-orange-500/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0 active:scale-98 cursor-pointer group text-center"
        >
          <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform shrink-0" />
          <span className="tracking-wide">{product.button_text || 'BUY NOW ON ALIEXPRESS'}</span>
          <ExternalLink className="w-4 h-4 opacity-90 shrink-0" />
        </a>

        <div className="flex items-center justify-center gap-2 text-[11px] text-gray-500 font-medium pt-1 text-center">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
          <span>🔒 100% Secure Checkout on official AliExpress • Buyer Protection Included</span>
        </div>
      </div>

      {/* 5. AliExpress Buyer Protection & Shipping Highlights */}
      <div className="p-4 bg-gray-50/80 rounded-2xl border border-gray-200/70 text-xs text-gray-600 space-y-2.5">
        <div className="flex items-center gap-2.5 text-gray-800 font-semibold">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>AliExpress Official Buyer Protection (Money Back Guarantee)</span>
        </div>
        <div className="flex items-center gap-2.5">
          <Truck className="w-4 h-4 text-[#02718f] shrink-0" />
          <span>Global Tracked Shipping to USA, UK, Europe, Australia &amp; 150+ Countries</span>
        </div>
        <div className="flex items-center gap-2.5">
          <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
          <span>Direct Factory Wholesale Pricing with Coupon Discounts</span>
        </div>
      </div>

      {/* 6. FTC & Google SEO Affiliate Disclosure */}
      <div className="p-3 bg-amber-50/50 rounded-xl border border-amber-200/60 text-[10px] text-amber-900 leading-relaxed">
        <strong>Affiliate Disclosure:</strong> As an AliExpress affiliate partner, we may earn a small referral commission from qualifying purchases made through links on this site, at absolutely no additional cost to you. Prices and availability are subject to change on AliExpress.
      </div>

      {/* 7. Mobile Sticky Floating Action Bar (Fixed above bottom nav on phones) */}
      <div className="sm:hidden fixed bottom-[52px] left-0 right-0 z-30 bg-white/95 backdrop-blur-md p-2 px-3 border-t border-gray-200/90 shadow-2xl flex items-center justify-between gap-2.5">
        <div className="flex flex-col min-w-16">
          <span className="text-[9px] uppercase font-bold text-gray-400 leading-none">AliExpress</span>
          <span className="text-sm font-black text-[#F26E1D] leading-tight">
            {formatPrice(product.price)}
          </span>
        </div>

        <a
          href={affiliateUrl}
          target="_blank"
          rel="nofollow sponsored noopener noreferrer"
          className="flex-1 py-2.5 px-3 bg-gradient-to-r from-[#F26E1D] to-[#ff4747] text-white rounded-xl font-black text-xs flex items-center justify-center gap-1.5 shadow-md active:scale-95 text-center cursor-pointer"
        >
          <ShoppingCart className="w-4 h-4 shrink-0" />
          <span className="truncate">BUY ON ALIEXPRESS</span>
          <ExternalLink className="w-3 h-3 shrink-0" />
        </a>
      </div>
    </div>
  );
}
