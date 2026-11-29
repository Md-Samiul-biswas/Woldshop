import React from 'react';
import { Truck, ShieldCheck, RefreshCw, Banknote } from 'lucide-react';

export default function TrustBadges() {
  const badges = [
    {
      icon: Banknote,
      title: 'Cash on Delivery',
      desc: 'Pay when you receive the parcel',
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
    },
    {
      icon: Truck,
      title: 'Fast Nationwide Delivery',
      desc: 'Dhaka 24-48h, Nationwide 3-5 days',
      color: 'text-[#02718f]',
      bg: 'bg-blue-50',
    },
    {
      icon: ShieldCheck,
      title: '100% Authentic Quality',
      desc: 'Tested & checked by quality team',
      color: 'text-[#F26E1D]',
      bg: 'bg-orange-50',
    },
    {
      icon: RefreshCw,
      title: '7-Day Return Policy',
      desc: 'Easy replacement for defects',
      color: 'text-indigo-600',
      bg: 'bg-indigo-50',
    },
  ];

  return (
    <div className="w-full my-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
        {badges.map((b, i) => {
          const Icon = b.icon;
          return (
            <div
              key={i}
              className="bg-white p-3.5 sm:p-4 rounded-xl border border-gray-100 flex items-center gap-3 shadow-2xs hover:shadow-xs transition-shadow"
            >
              <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-lg ${b.bg} flex items-center justify-center shrink-0`}>
                <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${b.color}`} />
              </div>
              <div className="min-w-0">
                <h4 className="text-xs sm:text-sm font-bold text-gray-800 truncate">
                  {b.title}
                </h4>
                <p className="text-[11px] text-gray-500 truncate hidden sm:block">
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
