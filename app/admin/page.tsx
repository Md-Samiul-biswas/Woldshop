'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ShoppingBag,
  DollarSign,
  Clock,
  Package,
  TrendingUp,
  CheckCircle2,
  PhoneCall,
  ArrowRight,
  RefreshCw,
} from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { StoredOrder } from '@/lib/db';
import { getClientProducts } from '@/lib/productsStorage';

export default function AdminDashboardPage() {
  const [orders, setOrders] = useState<StoredOrder[]>([]);
  const [productsCount, setProductsCount] = useState(() => getClientProducts().length);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [ordersRes, prodsRes] = await Promise.all([
        fetch('/api/orders'),
        fetch('/api/products'),
      ]);
      const ordersData = await ordersRes.json();
      const prodsData = await prodsRes.json();

      if (ordersData.orders) setOrders(ordersData.orders);
      if (prodsData.products) setProductsCount(prodsData.products.length);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleStatusChange = async (orderId: string, newStatus: StoredOrder['status']) => {
    try {
      const res = await fetch('/api/orders', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId, status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setOrders((prev) =>
          prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
        );
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Metrics
  const totalRevenue = orders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.total, 0);

  const pendingOrders = orders.filter((o) => o.status === 'Pending');
  const confirmedOrders = orders.filter((o) => o.status === 'Confirmed');

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">
            ShopWorld Admin Dashboard
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Real-time overview of sales, orders, and customer deliveries
          </p>
        </div>

        <button
          onClick={fetchData}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-gray-200 hover:border-gray-300 rounded-xl text-xs font-semibold text-gray-700 shadow-2xs transition-all cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          Refresh Data
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Sales */}
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
              Total Revenue
            </span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-gray-900">
            {formatPrice(totalRevenue)}
          </div>
          <p className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> Direct Cash on Delivery
          </p>
        </div>

        {/* Total Orders */}
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
              Total Orders
            </span>
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#02718f] flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-gray-900">
            {orders.length}
          </div>
          <p className="text-[11px] text-gray-500">
            {confirmedOrders.length} Confirmed / In Transit
          </p>
        </div>

        {/* Pending Orders (Call Needed) */}
        <div className="bg-white p-5 rounded-2xl border border-orange-100 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F26E1D]">
              Pending (কল বাকি)
            </span>
            <div className="w-8 h-8 rounded-lg bg-[#fff2ea] text-[#F26E1D] flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-[#F26E1D]">
            {pendingOrders.length}
          </div>
          <p className="text-[11px] text-orange-600 font-semibold">
            Needs verification call
          </p>
        </div>

        {/* Total Products */}
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
              Active Products
            </span>
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-gray-900">
            {productsCount}
          </div>
          <Link href="/admin/products" className="text-[11px] text-[#02718f] font-semibold hover:underline block">
            Manage Catalog &rarr;
          </Link>
        </div>
      </div>

      {/* Recent Orders Section */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-2xs overflow-hidden">
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-gray-900">Recent Customer Orders</h2>
            <p className="text-xs text-gray-400">Manage orders, verify customer address, and dispatch parcels</p>
          </div>
          <Link
            href="/admin/orders"
            className="text-xs font-bold text-[#02718f] hover:underline flex items-center gap-1"
          >
            View All Orders <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 text-gray-500 font-bold uppercase tracking-wider border-b border-gray-100">
              <tr>
                <th className="py-3 px-4">Order ID &amp; Date</th>
                <th className="py-3 px-4">Customer Details</th>
                <th className="py-3 px-4">Phone (Call)</th>
                <th className="py-3 px-4">Area &amp; Delivery</th>
                <th className="py-3 px-4">Items Ordered</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Quick Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {orders.slice(0, 10).map((order) => (
                <tr key={order.id} className="hover:bg-gray-50/70 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-gray-900">
                    <div>#{order.id}</div>
                    <div className="text-[10px] text-gray-400 font-normal">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </div>
                  </td>

                  <td className="py-3 px-4">
                    <div className="font-bold text-gray-800">{order.customer.fullName}</div>
                    <div className="text-[11px] text-gray-500 line-clamp-1 max-w-xs" title={order.customer.address}>
                      {order.customer.address}
                    </div>
                  </td>

                  <td className="py-3 px-4">
                    <a
                      href={`tel:${order.customer.phoneNumber}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#02718f] hover:underline bg-blue-50 px-2.5 py-1 rounded-lg"
                    >
                      <PhoneCall className="w-3 h-3 text-[#F26E1D]" />
                      {order.customer.phoneNumber}
                    </a>
                  </td>

                  <td className="py-3 px-4">
                    <span className="text-[11px] font-semibold block">
                      {order.customer.deliveryArea === 'inside_dhaka' ? 'ঢাকার ভিতরে' : 'ঢাকার বাইরে'}
                    </span>
                    <span className="text-[10px] text-gray-400">Charge: ৳{order.shipping}</span>
                  </td>

                  <td className="py-3 px-4 max-w-xs">
                    {order.items.map((i: any, idx: number) => (
                      <div key={idx} className="truncate text-[11px]">
                        • {i.name} (×{i.quantity})
                      </div>
                    ))}
                  </td>

                  <td className="py-3 px-4 font-black text-gray-900 text-sm">
                    {formatPrice(order.total)}
                  </td>

                  <td className="py-3 px-4">
                    <span
                      className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        order.status === 'Pending'
                          ? 'bg-amber-100 text-amber-800'
                          : order.status === 'Confirmed'
                          ? 'bg-blue-100 text-blue-800'
                          : order.status === 'Shipped'
                          ? 'bg-purple-100 text-purple-800'
                          : order.status === 'Delivered'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>

                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      {order.status === 'Pending' && (
                        <button
                          onClick={() => handleStatusChange(order.id, 'Confirmed')}
                          className="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-[10px] font-bold transition-colors cursor-pointer"
                        >
                          Confirm
                        </button>
                      )}
                      {order.status === 'Confirmed' && (
                        <button
                          onClick={() => handleStatusChange(order.id, 'Shipped')}
                          className="px-2.5 py-1 bg-purple-600 hover:bg-purple-700 text-white rounded-md text-[10px] font-bold transition-colors cursor-pointer"
                        >
                          Ship
                        </button>
                      )}
                      {order.status === 'Shipped' && (
                        <button
                          onClick={() => handleStatusChange(order.id, 'Delivered')}
                          className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md text-[10px] font-bold transition-colors cursor-pointer"
                        >
                          Deliver
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
