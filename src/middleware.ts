import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const publicPaths = ['/', '/login', '/signup'];
  const isPublicPath = publicPaths.some(path => pathname === path);
  
  // This is a placeholder token check. In a real app, you'd verify a real session token.
  // For this project, we assume if a cookie named 'auth-token' exists, the user is logged in.
  const hasAuthToken = request.cookies.has('auth-token');

  if (!isPublicPath && !hasAuthToken) {
    // Not logged in and trying to access a protected route
    return NextResponse.redirect(new URL('/login', request.url));
  }
  
  if (isPublicPath && hasAuthToken && (pathname === '/login' || pathname === '/signup')) {
      // Logged in user trying to access login/signup page
      return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  // Match all routes except for static files and API routes
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
