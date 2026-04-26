import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-for-dev';

export interface JWTPayload {
  id: string;
  email: string;
  role: 'admin' | 'user';
}

/**
 * Genera un token JWT para un usuario
 */
export function generateToken(payload: JWTPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

/**
 * Verifica un token JWT
 */
export function verifyToken(token: string): JWTPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JWTPayload;
  } catch (error) {
    return null;
  }
}

/**
 * Obtiene el usuario actual desde las cookies en Server Components
 */
export async function getServerSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get('auth-token')?.value;

  if (!token) return null;

  return verifyToken(token);
}

/**
 * Middleware para proteger rutas de admin (simulado para uso interno)
 */
export async function isAdmin() {
  const session = await getServerSession();
  return session?.role === 'admin';
}
