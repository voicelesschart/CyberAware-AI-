
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getAuth } from 'firebase-admin/auth';
import { getFirebaseAdminApp } from '@/firebase/admin';

export const runtime = 'nodejs';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Lazily initialize Firebase Admin SDK within the middleware
  const adminApp = getFirebaseAdminApp();
  const adminAuth = getAuth(adminApp);

  const sessionCookie = request.cookies.get('__session')?.value;

  const isAuthPage = pathname === '/login' || pathname === '/signup';

  if (!sessionCookie) {
    if (isAuthPage || pathname === '/') { // Allow access to auth pages and the root redirector
      return NextResponse.next();
    }
    return NextResponse.redirect(new URL('/login', request.url));
  }

  try {
    // Verify the session cookie.
    await adminAuth.verifySessionCookie(sessionCookie, true);

    if (isAuthPage) {
      // Redirect authenticated users from login/signup pages to the dashboard.
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
    
    return NextResponse.next();

  } catch (error) {
    // Session cookie is invalid.
    const response = NextResponse.redirect(new URL('/login', request.url));
    // Clear the invalid cookie
    response.cookies.delete('__session');
    return response;
  }
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public assets
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)',
  ],
};
