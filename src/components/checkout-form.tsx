'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { checkoutSchema, type CheckoutInput } from '@/lib/validations';
import { useCartStore } from '@/store/cart.store';
import { useState } from 'react';
import axios from 'axios';
import { Loader2 } from 'lucide-react';

export default function CheckoutForm() {
  const [loading, setLoading] = useState(false);
  const items = useCartStore((state) => state.items);
  const total = useCartStore((state) => state.getTotal());

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutInput>({
    resolver: zodResolver(checkoutSchema),
  });

  const onSubmit = async (data: CheckoutInput) => {
    setLoading(true);
    try {
      // Creamos la sesión de pago en el servidor
      const response = await axios.post('/api/payments', {
        items,
        shippingAddress: data,
      });

      // Redirigimos a Stripe Checkout
      if (response.data.url) {
        window.location.href = response.data.url;
      }
    } catch (error) {
      console.error('Error en el checkout:', error);
      alert('Hubo un error al procesar el pago. Inténtalo de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-2">Dirección de Envío</label>
          <input
            {...register('address')}
            className={`w-full p-3 rounded-lg bg-zinc-100 dark:bg-zinc-800 border ${errors.address ? 'border-red-500' : 'border-zinc-200 dark:border-zinc-700'}`}
            placeholder="Calle y número"
          />
          {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Ciudad</label>
          <input
            {...register('city')}
            className={`w-full p-3 rounded-lg bg-zinc-100 dark:bg-zinc-800 border ${errors.city ? 'border-red-500' : 'border-zinc-200 dark:border-zinc-700'}`}
            placeholder="Ciudad"
          />
          {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Código Postal</label>
          <input
            {...register('zipCode')}
            className={`w-full p-3 rounded-lg bg-zinc-100 dark:bg-zinc-800 border ${errors.zipCode ? 'border-red-500' : 'border-zinc-200 dark:border-zinc-700'}`}
            placeholder="C.P."
          />
          {errors.zipCode && <p className="text-red-500 text-xs mt-1">{errors.zipCode.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">País</label>
          <input
            {...register('country')}
            className={`w-full p-3 rounded-lg bg-zinc-100 dark:bg-zinc-800 border ${errors.country ? 'border-red-500' : 'border-zinc-200 dark:border-zinc-700'}`}
            placeholder="País"
          />
          {errors.country && <p className="text-red-500 text-xs mt-1">{errors.country.message}</p>}
        </div>
      </div>

      <div className="mt-8 p-6 bg-zinc-50 dark:bg-zinc-900 rounded-xl">
        <h3 className="text-lg font-bold mb-4">Resumen del pedido</h3>
        <div className="flex justify-between items-center text-xl font-bold">
          <span>Total a pagar:</span>
          <span className="text-indigo-600">${total.toFixed(2)}</span>
        </div>
        <button
          type="submit"
          disabled={loading || items.length === 0}
          className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all disabled:opacity-50"
        >
          {loading && <Loader2 className="animate-spin" />}
          {loading ? 'Procesando...' : 'Pagar con Stripe'}
        </button>
      </div>
    </form>
  );
}
