import { NextRequest, NextResponse } from 'next/server';
import { humanizeText } from '@/lib/anthropic';
import { SESSION_COOKIE, SESSION_VALUE } from '@/lib/access';
import { getKeyInfo } from '@/lib/keys';

export async function POST(req: NextRequest) {
  try {
    const session = req.cookies.get(SESSION_COOKIE)?.value;
    if (session !== SESSION_VALUE) {
      return NextResponse.json({ success: false, error: 'No autorizado' }, { status: 401 });
    }

    const activeKey = req.cookies.get('active_key')?.value;
    if (!activeKey) {
      return NextResponse.json({ success: false, error: 'Sesión inválida' }, { status: 401 });
    }

    const keyInfo = getKeyInfo(activeKey);
    if (!keyInfo) {
      return NextResponse.json({ success: false, error: 'Key inválida' }, { status: 401 });
    }

    const { text } = await req.json();
    if (!text || typeof text !== 'string' || !text.trim()) {
      return NextResponse.json({ success: false, error: 'El texto es requerido' }, { status: 400 });
    }

    const inputWordCount = text.trim().split(/\s+/).filter((w: string) => w.length > 0).length;

    // Verificar límite por análisis según plan
    if (inputWordCount > keyInfo.requestLimit) {
      return NextResponse.json({
        success: false,
        error: `Tu plan ${keyInfo.label} permite máximo ${keyInfo.requestLimit.toLocaleString()} palabras por análisis. Enviaste ${inputWordCount.toLocaleString()}.`,
      }, { status: 400 });
    }

    // Verificar límite total del plan
    if (keyInfo.wordLimit > 0) {
      const usedWords = parseInt(req.cookies.get(`words_${activeKey}`)?.value || '0', 10);
      if (usedWords + inputWordCount > keyInfo.wordLimit) {
        return NextResponse.json({
          success: false,
          error: `Límite de palabras alcanzado. Tu plan ${keyInfo.label} incluye ${keyInfo.wordLimit.toLocaleString()} palabras y ya usaste ${usedWords.toLocaleString()}.`,
          limitReached: true,
        }, { status: 403 });
      }
    }

    const result = await humanizeText(text);

    const prevUsed = parseInt(req.cookies.get(`words_${activeKey}`)?.value || '0', 10);
    const newUsed = prevUsed + inputWordCount;

    const response = NextResponse.json({
      success: true,
      data: {
        originalText: text,
        humanizedText: result.humanizedText,
        originalWordCount: result.originalWordCount,
        humanizedWordCount: result.humanizedWordCount,
        wordsUsed: newUsed,
        wordLimit: keyInfo.wordLimit,
        requestLimit: keyInfo.requestLimit,
        plan: keyInfo.plan,
      },
    });

    response.cookies.set(`words_${activeKey}`, String(newUsed), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 365,
    });

    return response;
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Error al procesar la solicitud' },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  const session = req.cookies.get(SESSION_COOKIE)?.value;
  if (session !== SESSION_VALUE) {
    return NextResponse.json({ success: false }, { status: 401 });
  }

  const activeKey = req.cookies.get('active_key')?.value;
  if (!activeKey) return NextResponse.json({ success: false }, { status: 401 });

  const keyInfo = getKeyInfo(activeKey);
  if (!keyInfo) return NextResponse.json({ success: false }, { status: 401 });

  const usedWords = parseInt(req.cookies.get(`words_${activeKey}`)?.value || '0', 10);

  return NextResponse.json({
    success: true,
    plan: keyInfo.plan,
    wordLimit: keyInfo.wordLimit,
    requestLimit: keyInfo.requestLimit,
    wordsUsed: usedWords,
    label: keyInfo.label,
  });
}
