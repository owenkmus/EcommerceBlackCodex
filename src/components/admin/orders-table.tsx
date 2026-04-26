'use client';

import { format } from 'date-fns';
import { Eye, MoreVertical } from 'lucide-react';

interface Order {
  _id: string;
  user: { name: string; email: string };
  total: number;
  status: string;
  createdAt: string;
}

export default function OrdersTable({ orders }: { orders: Order[] }) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'bg-green-500/10 text-green-500';
      case 'shipped': return 'bg-blue-500/10 text-blue-500';
      case 'pending': return 'bg-yellow-500/10 text-yellow-500';
      case 'cancelled': return 'bg-red-500/10 text-red-500';
      default: return 'bg-zinc-500/10 text-zinc-500';
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-zinc-200 dark:border-zinc-800">
            <th className="px-6 py-4 text-sm font-semibold text-zinc-500">ID Orden</th>
            <th className="px-6 py-4 text-sm font-semibold text-zinc-500">Cliente</th>
            <th className="px-6 py-4 text-sm font-semibold text-zinc-500">Fecha</th>
            <th className="px-6 py-4 text-sm font-semibold text-zinc-500">Total</th>
            <th className="px-6 py-4 text-sm font-semibold text-zinc-500">Estado</th>
            <th className="px-6 py-4 text-sm font-semibold text-zinc-500">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
          {orders.map((order) => (
            <tr key={order._id} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors">
              <td className="px-6 py-4 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                #{order._id.slice(-6).toUpperCase()}
              </td>
              <td className="px-6 py-4">
                <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{order.user?.name}</div>
                <div className="text-xs text-zinc-500">{order.user?.email}</div>
              </td>
              <td className="px-6 py-4 text-sm text-zinc-500">
                {format(new Date(order.createdAt), 'dd MMM, yyyy')}
              </td>
              <td className="px-6 py-4 text-sm font-bold text-zinc-900 dark:text-zinc-100">
                ${order.total.toFixed(2)}
              </td>
              <td className="px-6 py-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                  {order.status}
                </span>
              </td>
              <td className="px-6 py-4">
                <button className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors">
                  <Eye size={18} className="text-zinc-500" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
