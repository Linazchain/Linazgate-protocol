import { NextRequest, NextResponse } from 'next/server';

// Middleware disabled during development
// Re-enable in production once Privy auth keys are configured
export function middleware(req: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|icons|crypto-icons|ramp-logos).*)'],
};
