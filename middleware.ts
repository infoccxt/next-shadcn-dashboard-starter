import { NextRequest, NextResponse } from 'next/server';
import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { verifySession } from '@/lib/auth/session';
import {
  getDefaultLoginPath,
  isPasswordAuthEnabled,
  isClerkAuthEnabled
} from '@/lib/auth/config';

const isProtectedRoute = createRouteMatcher(['/dashboard(.*)']);
const isAuthRoute = createRouteMatcher(['/login', '/auth/(.*)']);

export default async function middleware(request: NextRequest) {
  if (isAuthRoute(request)) {
    return NextResponse.next();
  }

  if (!isProtectedRoute(request)) {
    return NextResponse.next();
  }

  if (isPasswordAuthEnabled()) {
    const passwordToken = request.cookies.get('auth_session')?.value;
    if (passwordToken && (await verifySession(passwordToken))) {
      return NextResponse.next();
    }
  }

  if (isClerkAuthEnabled()) {
    try {
      return await clerkMiddleware(async (auth) => {
        if (isProtectedRoute(request)) {
          await auth.protect();
        }
      })(request, {} as any);
    } catch {
      const loginUrl = new URL(getDefaultLoginPath(), request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  const loginUrl = new URL(getDefaultLoginPath(), request.url);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)'
  ]
};
