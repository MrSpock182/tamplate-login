import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();

  if (url.pathname.startsWith('/dashboard')) {
    const sessionStart = request.cookies.get('sessionStart')?.value;

    if (!sessionStart) {
      url.pathname = '/';
      return NextResponse.redirect(url);
    }

    const diff = Date.now() - parseInt(sessionStart, 10);
    if (diff >= 60 * 1000) {
      url.pathname = '/';
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*'],
};