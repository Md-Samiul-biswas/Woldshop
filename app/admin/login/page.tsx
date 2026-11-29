'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, User, Store, ArrowRight, ShieldCheck } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // If already authenticated, redirect to /admin
    if (typeof window !== 'undefined' && localStorage.getItem('shopworld_admin_auth') === 'true') {
      router.push('/admin');
    }
  }, [router]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    setTimeout(() => {
      if (username.trim() === 'admin' && password === 'admin123') {
        localStorage.setItem('shopworld_admin_auth', 'true');
        router.push('/admin');
      } else {
        setError('ভুল ইউজারনেম বা পাসওয়ার্ড! অনুগ্রহ করে সঠিক তথ্য দিন।');
        setLoading(false);
      }
    }, 400);
  };

  return (
    <div className="min-h-screen bg-[#081621] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-[#112233] border border-gray-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-[#02718f] text-white flex items-center justify-center mx-auto shadow-lg shadow-teal-900/30">
            <Store className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight">
            SHOP<span className="text-[#F26E1D]">WORLD</span>
          </h1>
          <p className="text-xs text-gray-400 font-medium">
            অ্যাডমিন প্যানেলে প্রবেশ করতে লগইন করুন
          </p>
        </div>

        {error && (
          <div className="p-3 bg-red-500/10 border border-red-500/30 text-red-400 text-xs rounded-xl font-medium text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-300 mb-1.5">
              ইউজারনেম (Username)
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-gray-500 absolute left-3.5 top-3" />
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                className="w-full pl-10 pr-4 py-2.5 bg-[#081621] border border-gray-700 rounded-xl text-white text-xs sm:text-sm focus:outline-hidden focus:border-[#02718f] transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-300 mb-1.5">
              পাসওয়ার্ড (Password)
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-500 absolute left-3.5 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 bg-[#081621] border border-gray-700 rounded-xl text-white text-xs sm:text-sm focus:outline-hidden focus:border-[#02718f] transition-colors"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[#02718f] hover:bg-[#038cb2] text-white font-bold text-xs sm:text-sm rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-teal-900/30 transition-all active:scale-98 disabled:opacity-50"
          >
            {loading ? (
              'লগইন হচ্ছে...'
            ) : (
              <>
                অ্যাডমিন লগইন <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="pt-2 border-t border-gray-800/80 text-center flex items-center justify-center gap-1.5 text-[11px] text-gray-400">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>ShopWorld সিকিউর হেডলেস অ্যাডমিন ব্যাকএন্ড</span>
        </div>
      </div>
    </div>
  );
}
