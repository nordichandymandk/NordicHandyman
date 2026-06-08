import { authMiddleware } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';

// This protects all routes including api/trpc routes
// Please edit this to allow other routes to be public as needed.
// See https://clerk.com/docs/references/nextjs/auth-middleware for more information about configuring your Middleware
export default authMiddleware({
  publicRoutes: ['/', '/services', '/b2b', '/tax-savings', '/pricing', '/pro'],
  beforeAuth: (req) => {
    // If CLERK_SECRET_KEY is missing, we allow the request to proceed
    // This prevents the middleware from crashing during builds or in environments where keys aren't set
    if (!process.env.CLERK_SECRET_KEY) {
      return NextResponse.next();
    }
    return undefined; // Let authMiddleware handle it
  },
});

export const config = {
  matcher: ['/((?!.+\\.[\\w]+$|_next).*)', '/', '/(api|trpc)(.*)'],
};
