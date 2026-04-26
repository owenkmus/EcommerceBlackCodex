import dbConnect from '@/lib/db';
import Order from '@/models/Order';
import OrdersTable from '@/components/admin/orders-table';
import { isAdmin } from '@/lib/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default async function AdminOrdersPage() {
  if (!(await isAdmin())) {
    redirect('/login');
  }

  await dbConnect();
  const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 });

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12">
          <Link href="/dashboard" className="inline-flex items-center gap-2 text-zinc-500 hover:text-indigo-600 transition-colors mb-4">
            <ArrowLeft size={18} /> Volver al panel
          </Link>
          <h1 className="text-3xl font-black">Gestión de Órdenes</h1>
          <p className="text-zinc-500">Visualiza y actualiza el estado de los pedidos.</p>
        </header>

        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold">Todas</button>
              <button className="px-4 py-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg text-sm font-medium">Pendientes</button>
              <button className="px-4 py-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg text-sm font-medium">Entregadas</button>
            </div>
          </div>
          <OrdersTable orders={JSON.parse(JSON.stringify(orders))} />
        </div>
      </div>
    </div>
  );
}
