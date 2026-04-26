import dbConnect from '@/lib/db';
import Product from '@/models/Product';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Truck, ShieldCheck, CreditCard, ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import CartDrawer from '@/components/cart-drawer';

export default async function ProductDetailPage({ params }: { params: any }) {
  const { id } = await params;
  let product;
  
  try {
    await dbConnect();
    product = await Product.findById(id);
  } catch (error) {
    console.warn('⚠️ Error de DB en Detalle. Usando mock data.');
    product = {
      name: 'Producto de Ejemplo',
      price: 999.99,
      image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?w=800',
      description: 'Este es un producto de ejemplo porque la base de datos no está conectada. Una vez conectada, verás los datos reales.',
      category: 'Electronics',
      stock: 10
    };
  }

  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 pt-24">
      <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="text-2xl font-black tracking-tighter text-indigo-600 dark:text-indigo-400">
            BLACK CODEX
          </Link>
          <CartDrawer />
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Image Gallery */}
          <div className="relative aspect-square rounded-3xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
            <Image 
              src={product.image} 
              alt={product.name} 
              fill 
              className="object-cover"
              priority
            />
          </div>

          {/* Info */}
          <div className="flex flex-col">
            <div className="mb-8">
              <span className="inline-block px-3 py-1 bg-indigo-600/10 text-indigo-600 text-xs font-bold rounded-full mb-4">
                {product.category}
              </span>
              <h1 className="text-4xl md:text-5xl font-black text-zinc-900 dark:text-zinc-100 mb-4 tracking-tight">
                {product.name}
              </h1>
              <p className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
                ${product.price.toFixed(2)}
              </p>
            </div>

            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-10 text-lg">
              {product.description}
            </p>

            <div className="space-y-6 mb-10">
              <div className="flex items-center gap-4 text-sm font-medium">
                <Truck className="text-indigo-600" size={20} />
                <span>Envío gratuito a todo el país</span>
              </div>
              <div className="flex items-center gap-4 text-sm font-medium">
                <ShieldCheck className="text-indigo-600" size={20} />
                <span>Garantía oficial de 12 meses</span>
              </div>
              <div className="flex items-center gap-4 text-sm font-medium">
                <CreditCard className="text-indigo-600" size={20} />
                <span>Paga en hasta 12 cuotas sin interés</span>
              </div>
            </div>

            <div className="mt-auto">
              <div className="flex items-center gap-4 mb-4">
                <span className={`text-sm font-bold ${product.stock > 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {product.stock > 0 ? `Stock disponible: ${product.stock} unidades` : 'Agotado'}
                </span>
              </div>
              
              <button 
                disabled={product.stock === 0}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all shadow-xl shadow-indigo-500/20 disabled:opacity-50"
              >
                <ShoppingCart size={24} />
                Añadir al Carrito
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
