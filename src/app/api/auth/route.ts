import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import bcrypt from 'bcryptjs';
import { generateToken } from '@/lib/auth';
import { cookies } from 'next/headers';

export async function POST(req: Request) {
  try {
    await dbConnect();
    const { email, password, name, type } = await req.json();

    if (type === 'register') {
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return NextResponse.json({ error: 'El usuario ya existe' }, { status: 400 });
      }

      const hashedPassword = await bcrypt.hash(password, 12);
      const user = await User.create({
        name,
        email,
        password: hashedPassword,
      });

      const token = generateToken({ id: user._id, email: user.email, role: user.role });
      
      const cookieStore = await cookies();
      cookieStore.set('auth-token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7, // 1 semana
      });

      return NextResponse.json({ message: 'Usuario registrado exitosamente' });
    }

    if (type === 'login') {
      const user = await User.findOne({ email });
      if (!user) {
        return NextResponse.json({ error: 'Credenciales inválidas' }, { status: 400 });
      }

      const isValid = await bcrypt.compare(password, user.password);
      if (!isValid) {
        return NextResponse.json({ error: 'Credenciales inválidas' }, { status: 400 });
      }

      const token = generateToken({ id: user._id, email: user.email, role: user.role });
      
      const cookieStore = await cookies();
      cookieStore.set('auth-token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7,
      });

      return NextResponse.json({ 
        message: 'Sesión iniciada',
        user: { id: user._id, name: user.name, role: user.role } 
      });
    }

    return NextResponse.json({ error: 'Acción no válida' }, { status: 400 });
  } catch (error) {
    console.error('Auth Error:', error);
    return NextResponse.json({ error: 'Error en el servidor' }, { status: 500 });
  }
}

export async function DELETE() {
  const cookieStore = await cookies();
  cookieStore.delete('auth-token');
  return NextResponse.json({ message: 'Sesión cerrada' });
}
