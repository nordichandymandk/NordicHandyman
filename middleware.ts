import { withClerkMiddleware, getAuth } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const publicRoutes = ['/', '/services', '/b2b', '/tax-savings', '/pricing', '/pro'];

export default withClerkMiddleware((request: NextRequest) => {
  // If it's a public route, allow access
  const path = request.nextUrl.pathname;
  const isPublic = publicRoutes.some((route) => path === route || path.startsWith(route + '/'));

  if (isPublic) {
    return NextResponse.next();
  }

  // For protected routes, check authentication
  const { userId } = getAuth(request);

  if (!userId) {
    const signInUrl = new URL('/sign-in', request.url);
    signInUrl.searchParams.set('redirect_url', request.url);
    return NextResponse.redirect(signInUrl);
  }

  return NextResponse.next();
});

export const config = {
  matcher: ['/((?!.*\\..*|_next).*)', '/', '/(api|trpc)(.*)'],
};
