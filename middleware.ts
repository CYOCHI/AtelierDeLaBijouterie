import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  // Security Headers - Renforcés
  const securityHeaders = {
    // Protection contre le MIME type sniffing
    "X-Content-Type-Options": "nosniff",
    
    // Protection contre le clickjacking
    "X-Frame-Options": "DENY",
    
    // Protection XSS (legacy mais toujours utile)
    "X-XSS-Protection": "1; mode=block",
    
    // Politique de référent
    "Referrer-Policy": "strict-origin-when-cross-origin",
    
    // Permissions Policy (anciennement Feature-Policy)
    "Permissions-Policy": "camera=(), microphone=(), geolocation=(), interest-cohort=()",
    
    // HSTS - Force HTTPS
    "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload",
    
    // Content Security Policy - Renforcée (temporairement assouplie pour le développement)
    "Content-Security-Policy": process.env.NODE_ENV === "production" ? [
      "default-src 'self'",
      "script-src 'self' 'unsafe-eval' 'unsafe-inline' https://fonts.googleapis.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://fonts.gstatic.com",
      "font-src 'self' https://fonts.gstatic.com data:",
      "img-src 'self' data: blob: https:",
      "connect-src 'self'",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "upgrade-insecure-requests",
    ].join("; ") : undefined,
    
    // Cross-Origin Embedder Policy
    "Cross-Origin-Embedder-Policy": "require-corp",
    
    // Cross-Origin Opener Policy
    "Cross-Origin-Opener-Policy": "same-origin",
    
    // Cross-Origin Resource Policy
    "Cross-Origin-Resource-Policy": "same-origin",
    
    // X-DNS-Prefetch-Control
    "X-DNS-Prefetch-Control": "on",
  };

  // Apply security headers (skip undefined values)
  Object.entries(securityHeaders).forEach(([key, value]) => {
    if (value !== undefined) {
      response.headers.set(key, value);
    }
  });

  // Protection contre les attaques de timing
  if (request.nextUrl.pathname.startsWith("/api")) {
    response.headers.set("Cache-Control", "no-store, max-age=0");
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};

