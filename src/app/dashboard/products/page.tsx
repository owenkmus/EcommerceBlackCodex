import dbConnect from '@/lib/db';
import Product from '@/models/Product';
import ProductForm from '@/components/admin/product-form';
import { isAdmin } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { Package, Trash2, Edit } from 'lucide-react';
import Image from 'next/image';

export default async function AdminProductsPage() {
  if (!(await isAdmin())) {
    redirect('/login');
  }

  await dbConnect();
  const products = await Product.find().sort({ createdAt: -1 });

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12">
          <h1 className="text-3xl font-black">Gestión de Productos</h1>
          <p className="text-zinc-500">Crea, edita o elimina productos de tu catálogo.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 sticky top-8">
              <h2 className="text-xl font-bold mb-6">Añadir Nuevo</h2>
              <ProductForm />
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800">
                    <th className="px-6 py-4 text-sm font-semibold text-zinc-500">Producto</th>
                    <th className="px-6 py-4 text-sm font-semibold text-zinc-500">Categoría</th>
                    <th className="px-6 py-4 text-sm font-semibold text-zinc-500">Precio</th>
                    <th className="px-6 py-4 text-sm font-semibold text-zinc-500">Stock</th>
                    <th className="px-6 py-4 text-sm font-semibold text-zinc-500">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                  {products.map((p) => (
                    <tr key={p._id.toString()}>
                      <td className="px-6 py-4 flex items-center gap-3">
                        <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-zinc-100">
                          <Image src={p.image} alt={p.name} fill className="object-cover" />
                        </div>
                        <span className="font-medium">{p.name}</span>
                      </td>
                      <td className="px-6 py-4 text-sm text-zinc-500">{p.category}</td>
                      <td className="px-6 py-4 font-bold">${p.price.toFixed(2)}</td>
                      <td className="px-6 py-4 text-sm">{p.stock}</td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors">
                            <Edit size={16} className="text-blue-500" />
                          </button>
                          <button className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors">
                            <Trash2 size={16} className="text-red-500" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
