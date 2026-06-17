import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { SESSION_COOKIE, SESSION_VALUE } from '@/lib/access';

export function middleware(req: NextRequest) {
  const session = req.cookies.get(SESSION_COOKIE)?.value;
  const hasAccess = session === SESSION_VALUE;

  const isProtectedRoute = req.nextUrl.pathname.startsWith('/humanizer');
  const isLoginRoute = req.nextUrl.pathname.startsWith('/login');

  if (isProtectedRoute && !hasAccess) {
    const redirectUrl = new URL('/login', req.url);
    return NextResponse.redirect(redirectUrl);
  }

  if (isLoginRoute && hasAccess) {
    return NextResponse.redirect(new URL('/humanizer', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/humanizer/:path*', '/login'],
};
