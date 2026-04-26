'use client';

import { useCartStore } from '@/store/cart.store';
import Image from 'next/image';
import Link from 'next/link';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';

export default function CartPage() {
  const { items, updateQuantity, removeItem, getTotal } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-zinc-950 px-6">
        <div className="bg-zinc-100 dark:bg-zinc-900 w-24 h-24 rounded-full flex items-center justify-center mb-6">
          <ShoppingBag size={40} className="text-zinc-400" />
        </div>
        <h1 className="text-3xl font-black mb-4">Tu carrito está vacío</h1>
        <p className="text-zinc-500 mb-8 text-center max-w-md">Parece que aún no has añadido nada. ¡Explora nuestro catálogo y encuentra lo que buscas!</p>
        <Link href="/products" className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-indigo-500/20">
          Explorar Productos
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-4xl font-black mb-12">Tu Carrito</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6">
            {items.map((item) => (
              <div key={item.id} className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row gap-6 shadow-sm">
                <div className="relative w-full sm:w-32 h-32 rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-1">{item.name}</h3>
                    <p className="text-indigo-600 font-bold">${item.price.toFixed(2)}</p>
                  </div>
                  <div className="flex items-center justify-between mt-4 sm:mt-0">
                    <div className="flex items-center bg-zinc-100 dark:bg-zinc-800 rounded-xl p-1">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-2 hover:bg-white dark:hover:bg-zinc-700 rounded-lg transition-colors"
                      >
                        <Minus size={18} />
                      </button>
                      <span className="px-6 font-bold">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 hover:bg-white dark:hover:bg-zinc-700 rounded-lg transition-colors"
                      >
                        <Plus size={18} />
                      </button>
                    </div>
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="text-red-500 hover:text-red-600 p-2 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-colors"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xl sticky top-32">
              <h2 className="text-2xl font-bold mb-8">Resumen</h2>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-zinc-500">
                  <span>Subtotal</span>
                  <span>${getTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-zinc-500">
                  <span>Envío</span>
                  <span className="text-green-500 font-medium">Gratis</span>
                </div>
                <div className="border-t border-zinc-100 dark:border-zinc-800 pt-4 flex justify-between text-xl font-black">
                  <span>Total</span>
                  <span>${getTotal().toFixed(2)}</span>
                </div>
              </div>
              <Link 
                href="/checkout" 
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-5 rounded-2xl font-bold text-center flex items-center justify-center gap-3 transition-all shadow-xl shadow-indigo-500/20"
              >
                Ir a Checkout <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
