import dbConnect from '@/lib/db';
import Product from '@/models/Product';
import ProductCard from '@/components/product-card';
import CartDrawer from '@/components/cart-drawer';
import Link from 'next/link';

export default async function ProductsPage({ searchParams }: { searchParams: any }) {
  const resolvedSearchParams = await searchParams;
  const category = resolvedSearchParams.category;
  const search = resolvedSearchParams.search;

  let products = [];
  try {
    await dbConnect();
    let query: any = { isActive: true };
    if (category) query.category = category;
    if (search) query.name = { $regex: search, $options: 'i' };
    products = await Product.find(query).sort({ createdAt: -1 });
  } catch (error) {
    console.warn('⚠️ Error de DB en Productos. Mostrando mock data.');
    products = [
      { _id: '1', name: 'iPhone 15 Pro', price: 999.99, image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?w=800', category: 'Electronics' },
      { _id: '2', name: 'MacBook Air M3', price: 1299.99, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800', category: 'Electronics' },
      { _id: '3', name: 'Sony WH-1000XM5', price: 349.99, image: 'https://images.unsplash.com/photo-1618366712214-8c075189d0ad?w=800', category: 'Electronics' },
      { _id: '4', name: 'Nike Air Max 270', price: 150.00, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800', category: 'Clothing' },
    ];
  }
  const categories = ['Electronics', 'Clothing', 'Home', 'Sports'];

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
        <div className="flex flex-col md:flex-row gap-12">
          {/* Sidebar Filters */}
          <aside className="w-full md:w-64 space-y-8">
            <div>
              <h3 className="font-bold mb-4 uppercase text-xs tracking-widest text-zinc-400">Categorías</h3>
              <div className="space-y-2">
                <Link 
                  href="/products" 
                  className={`block px-4 py-2 rounded-lg transition-colors ${!category ? 'bg-indigo-600 text-white' : 'hover:bg-zinc-100 dark:hover:bg-zinc-900'}`}
                >
                  Todas
                </Link>
                {categories.map((cat) => (
                  <Link 
                    key={cat}
                    href={`/products?category=${cat}`}
                    className={`block px-4 py-2 rounded-lg transition-colors ${category === cat ? 'bg-indigo-600 text-white' : 'hover:bg-zinc-100 dark:hover:bg-zinc-900'}`}
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-bold mb-4 uppercase text-xs tracking-widest text-zinc-400">Búsqueda</h3>
              <form action="/products" method="GET" className="relative">
                <input 
                  type="text" 
                  name="search"
                  placeholder="Buscar..."
                  className="w-full p-3 bg-zinc-100 dark:bg-zinc-900 rounded-xl border-none focus:ring-2 focus:ring-indigo-600"
                  defaultValue={search || ''}
                />
              </form>
            </div>
          </aside>

          {/* Product Grid */}
          <main className="flex-1">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold">
                {category || 'Todos los Productos'}
                <span className="ml-2 text-sm font-normal text-zinc-500">({products.length})</span>
              </h2>
            </div>

            {products.length === 0 ? (
              <div className="text-center py-24 bg-zinc-50 dark:bg-zinc-900 rounded-3xl">
                <p className="text-zinc-500 text-lg">No encontramos productos que coincidan con tu búsqueda.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.map((product) => (
                  <ProductCard key={product._id.toString()} product={JSON.parse(JSON.stringify(product))} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
