'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Settings,
  PlusCircle,
  ExternalLink,
  Store,
  LogOut,
  ShieldAlert,
} from 'lucide-react';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    // If on the login page itself, don't protect
    if (pathname === '/admin/login') {
      setIsAuthenticated(true);
      return;
    }

    const auth = localStorage.getItem('shopworld_admin_auth');
    if (auth === 'true') {
      setIsAuthenticated(true);
    } else {
      setIsAuthenticated(false);
      router.push('/admin/login');
    }
  }, [pathname, router]);

  // If on login page, render login page directly without admin sidebar
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  // Loading state while checking auth
  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-[#081621] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#02718f] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // If not authenticated, render redirecting placeholder
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#081621] flex items-center justify-center text-white">
        <p className="text-sm">অ্যাডমিন লগইন পেজে রিডাইরেক্ট করা হচ্ছে...</p>
      </div>
    );
  }

  const handleLogout = () => {
    localStorage.removeItem('shopworld_admin_auth');
    router.push('/admin/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-[#081621] text-gray-300 flex flex-col shrink-0 border-r border-gray-800">
        <div className="p-5 border-b border-gray-800 flex items-center justify-between">
          <Link href="/admin" className="flex items-center gap-2">
            <div className="bg-[#02718f] text-white p-1.5 rounded-lg">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <span className="text-lg font-black tracking-tight text-white block leading-none">
                SHOP<span className="text-[#F26E1D]">WORLD</span>
              </span>
              <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">
                Admin Panel
              </span>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-1.5 flex-1">
          <Link
            href="/admin"
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold text-gray-200 hover:bg-gray-800 hover:text-white transition-colors"
          >
            <LayoutDashboard className="w-4 h-4 text-[#02718f]" />
            Dashboard Overview
          </Link>

          <Link
            href="/admin/orders"
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold text-gray-200 hover:bg-gray-800 hover:text-white transition-colors"
          >
            <ShoppingBag className="w-4 h-4 text-[#F26E1D]" />
            Orders Management
          </Link>

          <Link
            href="/admin/products"
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold text-gray-200 hover:bg-gray-800 hover:text-white transition-colors"
          >
            <Package className="w-4 h-4 text-emerald-500" />
            All Products
          </Link>

          <Link
            href="/admin/products/new"
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold text-gray-200 hover:bg-gray-800 hover:text-white transition-colors"
          >
            <PlusCircle className="w-4 h-4 text-amber-500" />
            Add New Product
          </Link>

          <Link
            href="/admin/settings"
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold text-gray-200 hover:bg-gray-800 hover:text-white transition-colors"
          >
            <Settings className="w-4 h-4 text-indigo-400" />
            Store &amp; Dropship Settings
          </Link>
        </nav>

        {/* Live Store Link & Logout */}
        <div className="p-4 border-t border-gray-800 space-y-2">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between px-3.5 py-2 bg-gray-800/80 hover:bg-gray-800 text-xs font-semibold text-gray-300 rounded-xl transition-colors"
          >
            <span className="flex items-center gap-2">
              <Store className="w-3.5 h-3.5 text-[#02718f]" />
              View Live Store
            </span>
            <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-xl transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            লগআউট (Logout)
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
