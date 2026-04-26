import { DollarSign, Package, ShoppingBag, Users } from 'lucide-react';

interface Metric {
  label: string;
  value: string | number;
  icon: any;
  trend: string;
  color: string;
}

export default function MetricsGrid({ metrics }: { metrics: any }) {
  const stats: Metric[] = [
    { 
      label: 'Ventas Totales', 
      value: `$${metrics?.totalSales?.toFixed(2) || '0.00'}`, 
      icon: DollarSign, 
      trend: '+12.5%', 
      color: 'bg-green-500/10 text-green-500' 
    },
    { 
      label: 'Órdenes', 
      value: metrics?.totalOrders || 0, 
      icon: ShoppingBag, 
      trend: '+5.2%', 
      color: 'bg-blue-500/10 text-blue-500' 
    },
    { 
      label: 'Productos Activos', 
      value: metrics?.totalProducts || 0, 
      icon: Package, 
      trend: 'Estable', 
      color: 'bg-purple-500/10 text-purple-500' 
    },
    { 
      label: 'Clientes', 
      value: metrics?.totalUsers || 0, 
      icon: Users, 
      trend: '+2.4%', 
      color: 'bg-orange-500/10 text-orange-500' 
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, i) => (
        <div key={i} className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-xl ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <span className="text-xs font-medium text-zinc-500">{stat.trend}</span>
          </div>
          <div>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium">{stat.label}</p>
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mt-1">{stat.value}</h3>
          </div>
        </div>
      ))}
    </div>
  );
}
