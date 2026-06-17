import { NextRequest, NextResponse } from 'next/server';
import { SESSION_COOKIE, SESSION_VALUE } from '@/lib/access';
import { getKeyInfo } from '@/lib/keys';

export async function POST(req: NextRequest) {
  try {
    const { key } = await req.json();

    const keyInfo = getKeyInfo(key || '');
    if (!keyInfo) {
      return NextResponse.json(
        { success: false, error: 'Clave incorrecta' },
        { status: 401 }
      );
    }

    const response = NextResponse.json({
      success: true,
      plan: keyInfo.plan,
      wordLimit: keyInfo.wordLimit,
    });

    // Cookie de sesión con la key embebida (para tracking)
    response.cookies.set(SESSION_COOKIE, SESSION_VALUE, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 30,
    });

    // Guardar la key activa en cookie
    response.cookies.set('active_key', key.trim(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 30,
    });

    // Guardar palabras usadas (inicializar si no existe)
    const existingUsed = req.cookies.get(`words_${key.trim()}`)?.value;
    if (!existingUsed) {
      response.cookies.set(`words_${key.trim()}`, '0', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 365, // 1 año
      });
    }

    return response;
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Solicitud inválida' },
      { status: 400 }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true });
  response.cookies.delete(SESSION_COOKIE);
  response.cookies.delete('active_key');
  return response;
}
