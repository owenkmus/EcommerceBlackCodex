import dbConnect from '@/lib/db';
import Product from '@/models/Product';
import ProductCard from '@/components/product-card';
import Link from 'next/link';
import { ArrowRight, ShoppingBag, Truck, ShieldCheck, Zap } from 'lucide-react';
import CartDrawer from '@/components/cart-drawer';

export default async function HomePage() {
  let featuredProducts = [];
  try {
    await dbConnect();
    featuredProducts = await Product.find({ isActive: true }).limit(4).lean();
  } catch (error) {
    console.warn('⚠️ No se pudo conectar a MongoDB. Mostrando datos de ejemplo.');
    featuredProducts = [
      { _id: '1', name: 'iPhone 15 Pro', price: 999.99, image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?w=800', category: 'Electronics' },
      { _id: '2', name: 'MacBook Air M3', price: 1299.99, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800', category: 'Electronics' },
      { _id: '3', name: 'Sony WH-1000XM5', price: 349.99, image: 'https://images.unsplash.com/photo-1618366712214-8c075189d0ad?w=800', category: 'Electronics' },
      { _id: '4', name: 'Nike Air Max 270', price: 150.00, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800', category: 'Clothing' },
    ];
  }

  return (
    <main className="min-h-screen bg-white dark:bg-zinc-950">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="text-2xl font-black tracking-tighter text-indigo-600 dark:text-indigo-400">
            BLACK CODEX
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <Link href="/products" className="hover:text-indigo-600 transition-colors">Productos</Link>
            <Link href="/dashboard" className="hover:text-indigo-600 transition-colors">Admin</Link>
            <Link href="/login" className="hover:text-indigo-600 transition-colors">Mi Cuenta</Link>
          </div>
          <div className="flex items-center gap-4">
            <CartDrawer />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-indigo-500/10 blur-[120px] rounded-full -z-10" />
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6 bg-gradient-to-r from-zinc-900 to-zinc-500 dark:from-white dark:to-zinc-500 bg-clip-text text-transparent">
            La Próxima Generación <br /> del E-commerce
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto mb-10">
            Descubre productos exclusivos con una experiencia de compra fluida, segura y diseñada para los más exigentes.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/products" className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-xl shadow-indigo-500/20 flex items-center justify-center gap-2">
              Explorar Catálogo <ArrowRight size={20} />
            </Link>
            <Link href="/register" className="w-full sm:w-auto bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-8 py-4 rounded-full font-bold text-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all">
              Crear Cuenta
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-zinc-50 dark:bg-zinc-900/50">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { icon: Truck, title: 'Envío Gratis', desc: 'En órdenes superiores a $100' },
            { icon: ShieldCheck, title: 'Pago Seguro', desc: 'Encriptación de nivel bancario' },
            { icon: Zap, title: 'Entrega Rápida', desc: 'Recibe tus productos en 24h' },
            { icon: ShoppingBag, title: 'Calidad Premium', desc: 'Productos seleccionados a mano' },
          ].map((f, i) => (
            <div key={i} className="flex flex-col items-center text-center p-6 bg-white dark:bg-zinc-950 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
              <div className="w-12 h-12 bg-indigo-600/10 text-indigo-600 rounded-full flex items-center justify-center mb-4">
                <f.icon size={24} />
              </div>
              <h3 className="font-bold mb-2">{f.title}</h3>
              <p className="text-sm text-zinc-500">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-black mb-2">Productos Destacados</h2>
              <p className="text-zinc-500">Nuestra selección más vendida de la semana</p>
            </div>
            <Link href="/products" className="text-indigo-600 font-bold flex items-center gap-2 hover:underline">
              Ver Todo <ArrowRight size={18} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product: any) => (
              <ProductCard key={product._id.toString()} product={{...product, _id: product._id.toString()}} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
