import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Extremely basic in-memory rate limiting — INTENTIONALLY LOOSE for dev
// BEFORE PROD DEPLOY: change WINDOW_MS to 60*60*1000 and LIMIT to 2
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  const path = request.nextUrl.pathname;

  // 1. Structural Security Headers
  response.headers.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');

  // 2. Waitlist API Rate Limiting — DEV: 100/15min | PROD: 2/hr
  if (path.startsWith('/api/waitlist') && request.method === 'POST') {
    const ip = request.ip || request.headers.get('x-forwarded-for') || 'unknown';

    if (ip !== 'unknown') {
      const now = Date.now();
      const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
      const LIMIT = 100; // 100 requests (loose for dev) — change to 2 for prod

      const record = rateLimitMap.get(ip);
      if (record && record.resetTime > now) {
        if (record.count >= LIMIT) {
          return new NextResponse(
            JSON.stringify({ success: false, error: { code: 'RATE_LIMIT_EXCEEDED', message: 'Too many requests, please try again later.' } }),
            { status: 429, headers: { 'Content-Type': 'application/json', 'Retry-After': String(Math.ceil((record.resetTime - now) / 1000)) } }
          );
        }
        record.count++;
      } else {
        rateLimitMap.set(ip, { count: 1, resetTime: now + WINDOW_MS });
      }
    }
  }

  return response;
}

export const config = {
  matcher: '/((?!_next/static|_next/image|favicon.ico).*)',
};
