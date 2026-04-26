import dbConnect from '@/lib/db';
import Order from '@/models/Order';
import Product from '@/models/Product';
import User from '@/models/User';
import MetricsGrid from '@/components/admin/metrics-grid';
import SalesChart from '@/components/admin/sales-chart';
import OrdersTable from '@/components/admin/orders-table';
import Link from 'next/link';
import { Package, Plus } from 'lucide-react';
import { isAdmin } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default async function DashboardPage() {
  if (!(await isAdmin())) {
    redirect('/login');
  }

  await dbConnect();
  
  const [totalSalesData, totalOrders, totalProducts, totalUsers, latestOrders] = await Promise.all([
    Order.aggregate([{ $group: { _id: null, total: { $sum: '$total' } } }]),
    Order.countDocuments(),
    Product.countDocuments(),
    User.countDocuments(),
    Order.find().populate('user', 'name email').sort({ createdAt: -1 }).limit(5),
  ]);

  const metrics = {
    totalSales: totalSalesData[0]?.total || 0,
    totalOrders,
    totalProducts,
    totalUsers,
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 p-8">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div>
            <h1 className="text-3xl font-black text-zinc-900 dark:text-zinc-100">Panel de Control</h1>
            <p className="text-zinc-500">Bienvenido de nuevo, administrador.</p>
          </div>
          <div className="flex gap-4">
            <Link 
              href="/dashboard/products" 
              className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all"
            >
              <Package size={20} /> Gestionar Productos
            </Link>
            <Link 
              href="/dashboard/products" // Simplified, usually it would open a modal or new page
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-indigo-500/20"
            >
              <Plus size={20} /> Nuevo Producto
            </Link>
          </div>
        </header>

        <MetricsGrid metrics={metrics} />

        <div className="mt-12 bg-white dark:bg-zinc-900 p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
          <h3 className="font-bold mb-8">Tendencia de Ventas</h3>
          <SalesChart />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8">
          <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
              <h3 className="font-bold">Órdenes Recientes</h3>
              <Link href="/dashboard/orders" className="text-sm text-indigo-600 font-bold hover:underline">Ver todas</Link>
            </div>
            <OrdersTable orders={JSON.parse(JSON.stringify(latestOrders))} />
          </div>
        </div>
      </div>
    </div>
  );
}
