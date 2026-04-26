import mongoose from 'mongoose';
import dbConnect from '../lib/db';
import Product from '../models/Product';
import User from '../models/User';
import Order from '../models/Order';
import bcrypt from 'bcryptjs';

const products = [
  {
    name: 'iPhone 15 Pro',
    description: 'El iPhone más potente con chip A17 Pro y cámara de 48MP.',
    price: 999.99,
    category: 'Electronics',
    stock: 50,
    image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?auto=format&fit=crop&q=80&w=800',
  },
  {
    name: 'MacBook Air M3',
    description: 'Superligera, superpotente y con batería para todo el día.',
    price: 1299.99,
    category: 'Electronics',
    stock: 30,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800',
  },
  {
    name: 'Sony WH-1000XM5',
    description: 'Los mejores auriculares con cancelación de ruido del mercado.',
    price: 349.99,
    category: 'Electronics',
    stock: 100,
    image: 'https://images.unsplash.com/photo-1618366712214-8c075189d0ad?auto=format&fit=crop&q=80&w=800',
  },
  {
    name: 'Nike Air Max 270',
    description: 'Comodidad y estilo legendario para tu día a día.',
    price: 150.00,
    category: 'Clothing',
    stock: 200,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800',
  },
  // Agregando más para llegar a 20...
  ...Array.from({ length: 16 }).map((_, i) => ({
    name: `Producto Premium ${i + 5}`,
    description: `Descripción detallada para el producto premium número ${i + 5} con características exclusivas.`,
    price: Math.floor(Math.random() * 500) + 50,
    category: ['Electronics', 'Clothing', 'Home', 'Sports'][Math.floor(Math.random() * 4)],
    stock: Math.floor(Math.random() * 100),
    image: `https://images.unsplash.com/photo-${1500000000000 + i * 100000}?auto=format&fit=crop&q=80&w=800`,
  }))
];

async function seed() {
  try {
    // Definimos la URI si no está en el env para el script directo
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce';
    await mongoose.connect(uri);
    console.log('🌱 Conectado a MongoDB para seeding...');

    // Limpiar base de datos
    await Product.deleteMany({});
    await User.deleteMany({});
    await Order.deleteMany({});
    console.log('🧹 Base de datos limpia');

    // Crear usuarios
    const hashedPassword = await bcrypt.hash('admin123', 12);
    const admin = await User.create({
      name: 'Admin Black Codex',
      email: 'admin@example.com',
      password: hashedPassword,
      role: 'admin',
    });

    const user = await User.create({
      name: 'John Doe',
      email: 'user@example.com',
      password: hashedPassword,
      role: 'user',
    });

    console.log('👥 Usuarios creados (admin@example.com / user@example.com)');

    // Crear productos
    const createdProducts = await Product.insertMany(products);
    console.log(`📦 ${createdProducts.length} productos creados`);

    // Crear algunas órdenes de prueba
    await Order.create([
      {
        user: user._id,
        items: [
          { product: createdProducts[0]._id, name: createdProducts[0].name, quantity: 1, price: createdProducts[0].price }
        ],
        total: createdProducts[0].price,
        status: 'delivered',
        address: 'Calle Falsa 123, Ciudad de México',
      },
      {
        user: user._id,
        items: [
          { product: createdProducts[1]._id, name: createdProducts[1].name, quantity: 1, price: createdProducts[1].price }
        ],
        total: createdProducts[1].price,
        status: 'pending',
        address: 'Av. Siempre Viva 742, Springfield',
      }
    ]);

    console.log('🛒 Órdenes de prueba creadas');
    console.log('✅ Seeding completado con éxito');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error en el seeding:', error);
    process.exit(1);
  }
}

seed();
