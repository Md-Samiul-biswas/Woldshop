import React from 'react';
import { Truck, ShieldCheck, RefreshCw, Tag } from 'lucide-react';

export default function TrustBadges() {
  const badges = [
    {
      icon: ShieldCheck,
      title: 'Buyer Protection',
      desc: 'AliExpress Money Back Guarantee',
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
    },
    {
      icon: Truck,
      title: 'Global Delivery',
      desc: 'Tracked shipping to 150+ countries',
      color: 'text-[#02718f]',
      bg: 'bg-cyan-50',
    },
    {
      icon: Tag,
      title: 'Factory Deals',
      desc: 'Direct wholesale pricing & coupons',
      color: 'text-[#F26E1D]',
      bg: 'bg-orange-50',
    },
    {
      icon: RefreshCw,
      title: '15-Day Free Returns',
      desc: 'Hassle-free buyer guarantee',
      color: 'text-indigo-600',
      bg: 'bg-indigo-50',
    },
  ];

  return (
    <div className="w-full my-4 sm:my-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
        {badges.map((b, i) => {
          const Icon = b.icon;
          return (
            <div
              key={i}
              className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 flex items-center gap-2.5 sm:gap-3 shadow-2xs hover:shadow-xs transition-shadow"
            >
              <div className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl ${b.bg} flex items-center justify-center shrink-0`}>
                <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${b.color}`} />
              </div>
              <div className="min-w-0">
                <h4 className="text-[11px] sm:text-xs font-bold text-gray-900 truncate">
                  {b.title}
                </h4>
                <p className="text-[10px] sm:text-[11px] text-gray-500 truncate">
                  {b.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
