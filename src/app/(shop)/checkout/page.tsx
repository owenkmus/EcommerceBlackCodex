import CheckoutForm from '@/components/checkout-form';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <Link href="/products" className="inline-flex items-center gap-2 text-zinc-500 hover:text-indigo-600 transition-colors mb-8">
          <ArrowLeft size={20} />
          Volver a la tienda
        </Link>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="md:col-span-2">
            <h1 className="text-4xl font-black mb-2">Finalizar Pago</h1>
            <p className="text-zinc-500 mb-10">Completa tus datos de envío para procesar la orden.</p>
            <CheckoutForm />
          </div>

          <div className="space-y-6">
            <div className="bg-zinc-50 dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800">
              <h3 className="font-bold mb-4">Información de Seguridad</h3>
              <p className="text-sm text-zinc-500 leading-relaxed">
                Tus pagos son procesados de forma segura a través de Stripe. No almacenamos los datos de tu tarjeta de crédito en nuestros servidores.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
