import { NextRequest, NextResponse } from 'next/server';
import { buildSecurityHeaders, validateCsrfOrigin } from '@/lib/security/headers.mjs';

function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isApi = pathname.startsWith('/api/');
  const isAuth = pathname.startsWith('/auth/') || pathname.startsWith('/api/auth/');
  if (isApi) {
    const csrf = validateCsrfOrigin({
      method: request.method,
      originHeader: request.headers.get('origin'),
      hostHeader: request.headers.get('host'),
      allowedOrigins: process.env.APP_ORIGIN ? [process.env.APP_ORIGIN] : [],
    });
    if (!csrf.valid) return NextResponse.json({ error: 'CSRF origin validation failed.' }, { status: 403 });
  }
  const nonceBytes = new Uint8Array(16);
  crypto.getRandomValues(nonceBytes);
  const nonce = bytesToBase64(nonceBytes);
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-csp-nonce', nonce);
  requestHeaders.set('x-request-id', crypto.randomUUID());
  const response = NextResponse.next({ request: { headers: requestHeaders } });
  const secHeaders = buildSecurityHeaders({ nonce, isAuthOrApi: isApi || isAuth });
  for (const [key, value] of Object.entries(secHeaders)) response.headers.set(key, value);
  return response;
}

export const config = { matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'] };
