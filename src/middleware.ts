import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

// Simple in-memory rate limiter (for production, use Redis or similar)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT = 5; // requests per window
const WINDOW_MS = 15 * 60 * 1000; // 15 minutes

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const userLimit = rateLimitMap.get(ip);

  if (!userLimit || now > userLimit.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + WINDOW_MS });
    return false;
  }

  if (userLimit.count >= RATE_LIMIT) {
    return true;
  }

  userLimit.count++;
  return false;
}

export default withAuth(
  function middleware(req) {
    const { pathname } = req.nextUrl;

    // Rate limiting for auth endpoints
    if (pathname.startsWith('/api/auth')) {
      const ip = req.headers.get('x-forwarded-for') ||
                 req.headers.get('x-real-ip') ||
                 'unknown';

      if (isRateLimited(ip)) {
        return NextResponse.json(
          { error: 'Too many requests. Please try again later.' },
          { status: 429 }
        );
      }
    }

    // Add any additional middleware logic here
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const { pathname } = req.nextUrl;

        // Allow access to auth pages
        if (pathname.startsWith('/auth')) {
          return true;
        }

        // Require authentication for dashboard routes
        if (pathname.startsWith('/creator') || pathname.startsWith('/student')) {
          return !!token;
        }

        return true;
      },
    },
  }
);

export const config = {
  matcher: ['/creator/:path*', '/student/:path*', '/auth/:path*', '/api/auth/:path*'],
};