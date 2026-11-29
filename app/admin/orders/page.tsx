'use client';

import React, { useEffect, useState, useMemo } from 'react';
import {
  ShoppingBag,
  Search,
  PhoneCall,
  MapPin,
  RefreshCw,
  FileText,
  X,
} from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { StoredOrder } from '@/lib/db';

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<StoredOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedInvoice, setSelectedInvoice] = useState<StoredOrder | null>(null);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/orders');
      const data = await res.json();
      if (data.orders) setOrders(data.orders);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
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

  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      const matchesStatus = statusFilter === 'All' || o.status === statusFilter;
      const q = searchQuery.toLowerCase();
      const matchesQuery =
        !q ||
        o.id.toLowerCase().includes(q) ||
        o.customer.fullName.toLowerCase().includes(q) ||
        o.customer.phoneNumber.includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [orders, statusFilter, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">
            Customer Orders Management
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            View, verify customer call status, and update shipment tracking
          </p>
        </div>

        <button
          onClick={fetchOrders}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-gray-200 hover:border-gray-300 rounded-xl text-xs font-semibold text-gray-700 shadow-2xs transition-all cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Status Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto scrollbar-none pb-1 md:pb-0">
          {['All', 'Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer ${
                statusFilter === status
                  ? 'bg-[#02718f] text-white shadow-2xs'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {status}
              {status !== 'All' && (
                <span className="ml-1.5 opacity-70">
                  ({orders.filter((o) => o.status === status).length})
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, phone or ID..."
            className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:outline-hidden focus:border-[#02718f] focus:bg-white"
          />
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 text-gray-500 font-bold uppercase tracking-wider border-b border-gray-100">
              <tr>
                <th className="py-3 px-4">Order ID &amp; Time</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Phone</th>
                <th className="py-3 px-4">Address</th>
                <th className="py-3 px-4">Area</th>
                <th className="py-3 px-4">Items</th>
                <th className="py-3 px-4">Total</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-12 text-center text-gray-400 text-sm">
                    No orders found matching your criteria.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-gray-900">
                      <div>#{order.id}</div>
                      <div className="text-[10px] text-gray-400 font-normal">
                        {new Date(order.createdAt).toLocaleString()}
                      </div>
                    </td>

                    <td className="py-3 px-4 font-bold text-gray-800">
                      {order.customer.fullName}
                    </td>

                    <td className="py-3 px-4">
                      <a
                        href={`tel:${order.customer.phoneNumber}`}
                        className="inline-flex items-center gap-1.5 font-bold text-[#02718f] hover:underline bg-blue-50 px-2 py-0.5 rounded"
                      >
                        <PhoneCall className="w-3 h-3 text-[#F26E1D]" />
                        {order.customer.phoneNumber}
                      </a>
                    </td>

                    <td className="py-3 px-4 max-w-xs truncate" title={order.customer.address}>
                      {order.customer.address}
                    </td>

                    <td className="py-3 px-4">
                      <span className="text-[10px] font-semibold bg-gray-100 px-2 py-0.5 rounded">
                        {order.customer.deliveryArea === 'inside_dhaka' ? 'Inside Dhaka' : 'Outside Dhaka'}
                      </span>
                    </td>

                    <td className="py-3 px-4">
                      {order.items.map((i: any, idx: number) => (
                        <div key={idx} className="text-[11px] truncate max-w-xs">
                          {i.name} (×{i.quantity})
                        </div>
                      ))}
                    </td>

                    <td className="py-3 px-4 font-black text-[#F26E1D] text-sm">
                      {formatPrice(order.total)}
                    </td>

                    <td className="py-3 px-4">
                      <select
                        value={order.status}
                        onChange={(e) =>
                          handleStatusChange(order.id, e.target.value as StoredOrder['status'])
                        }
                        className="text-xs bg-gray-50 border border-gray-200 rounded-lg px-2 py-1 font-bold text-gray-800 focus:outline-hidden focus:border-[#02718f]"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>

                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => setSelectedInvoice(order)}
                        className="p-1.5 bg-gray-100 hover:bg-[#02718f] hover:text-white rounded-lg text-gray-600 transition-colors cursor-pointer"
                        title="View Invoice Receipt"
                      >
                        <FileText className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invoice Modal */}
      {selectedInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div>
                <h3 className="font-black text-lg text-gray-900">Invoice #{selectedInvoice.id}</h3>
                <p className="text-xs text-gray-400">Date: {new Date(selectedInvoice.createdAt).toLocaleString()}</p>
              </div>
              <button
                onClick={() => setSelectedInvoice(null)}
                className="p-1.5 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-xs space-y-1 text-gray-700 bg-gray-50 p-3.5 rounded-xl border border-gray-100">
              <p><strong>Customer:</strong> {selectedInvoice.customer.fullName}</p>
              <p><strong>Phone:</strong> {selectedInvoice.customer.phoneNumber}</p>
              <p><strong>Address:</strong> {selectedInvoice.customer.address}</p>
              <p><strong>Area:</strong> {selectedInvoice.customer.deliveryArea === 'inside_dhaka' ? 'Inside Dhaka (৳60)' : 'Outside Dhaka (৳100)'}</p>
              {selectedInvoice.customer.notes && (
                <p className="text-orange-600"><strong>Note:</strong> {selectedInvoice.customer.notes}</p>
              )}
            </div>

            {/* Items */}
            <div className="space-y-2 border-t border-gray-100 pt-3">
              <h4 className="text-xs font-bold text-gray-800 uppercase">Items:</h4>
              {selectedInvoice.items.map((i: any, idx: number) => (
                <div key={idx} className="flex justify-between text-xs text-gray-700">
                  <span>{i.name} × {i.quantity}</span>
                  <span className="font-bold">{formatPrice(i.price * i.quantity)}</span>
                </div>
              ))}
            </div>

            {/* Calculation */}
            <div className="border-t border-gray-200 pt-3 text-xs space-y-1">
              <div className="flex justify-between text-gray-500">
                <span>Subtotal:</span>
                <span>{formatPrice(selectedInvoice.subtotal)}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>Delivery:</span>
                <span>{formatPrice(selectedInvoice.shipping)}</span>
              </div>
              <div className="flex justify-between text-sm font-black text-gray-900 pt-1 border-t border-gray-100">
                <span>Total:</span>
                <span className="text-[#F26E1D] text-lg">{formatPrice(selectedInvoice.total)}</span>
              </div>
            </div>

            <button
              onClick={() => setSelectedInvoice(null)}
              className="w-full py-2.5 bg-[#02718f] text-white rounded-xl text-xs font-bold hover:bg-[#015870]"
            >
              Close Invoice
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
