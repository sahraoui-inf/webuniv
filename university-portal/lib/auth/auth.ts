import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import pool from '../db/mysql';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

export interface AdminUser {
  id: number;
  email: string;
  nom: string;
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function authenticateUser(email: string, password: string): Promise<{ user: AdminUser; token: string } | null> {
  try {
    const [rows] = await pool.execute('SELECT * FROM admins WHERE email = ?', [email]);
    const adminRows = rows as any[];
    
    if (adminRows.length === 0) {
      return null;
    }

    const admin = adminRows[0];
    const isValid = await verifyPassword(password, admin.password_hash);

    if (!isValid) {
      return null;
    }

    const token = jwt.sign(
      { id: admin.id, email: admin.email },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    return {
      user: { id: admin.id, email: admin.email, nom: admin.nom },
      token
    };
  } catch (error) {
    console.error('Authentication error:', error);
    return null;
  }
}

export function verifyToken(token: string): AdminUser | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as AdminUser;
    return decoded;
  } catch (error) {
    return null;
  }
}

export function getTokenFromHeader(authHeader: string | undefined): string | null {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  return authHeader.substring(7);
}
