import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Order from '@/models/Order';
import { getServerSession, isAdmin } from '@/lib/auth';

export async function GET(req: Request) {
  try {
    const session = await getServerSession();
    if (!session) return NextResponse.json({ error: 'No autorizado' }, { status: 401 });

    await dbConnect();
    
    // Si es admin puede ver todas, si no solo las suyas
    const query = session.role === 'admin' ? {} : { user: session.id };
    const orders = await Order.find(query).populate('user', 'name email').sort({ createdAt: -1 });
    
    return NextResponse.json(orders);
  } catch (error) {
    return NextResponse.json({ error: 'Error al obtener órdenes' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession();
    if (!session) return NextResponse.json({ error: 'No autorizado' }, { status: 401 });

    await dbConnect();
    const body = await req.json();
    
    const order = await Order.create({
      ...body,
      user: session.id,
    });

    return NextResponse.json(order);
  } catch (error) {
    return NextResponse.json({ error: 'Error al crear la orden' }, { status: 500 });
  }
}
