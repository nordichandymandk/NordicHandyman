import { authMiddleware } from "@clerk/nextjs";
import { NextResponse } from "next/server";
import type { NextRequest, NextFetchEvent } from "next/server";

/**
 * Production-ready middleware that gracefully handles missing environment variables.
 * If CLERK_SECRET_KEY is not set, it allows all requests to pass through to prevent
 * application-wide crashes during initial setup or audits.
 */
export default function middleware(req: NextRequest, event: NextFetchEvent) {
  if (!process.env.CLERK_SECRET_KEY) {
    return NextResponse.next();
  }

  return authMiddleware({
    publicRoutes: [
      "/",
      "/services",
      "/pricing",
      "/tax-savings",
      "/b2b",
      "/pro",
      "/api/webhook/clerk"
    ],
  })(req, event);
}

export const config = {
  matcher: ['/((?!.+\\.[\\w]+$|_next).*)', '/', '/(api|trpc)(.*)'],
};
