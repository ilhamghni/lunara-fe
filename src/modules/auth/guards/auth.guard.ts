import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_ROUTES = ["/", "/auth/login", "/auth/register"];

const PROTECTED_ROUTES = [
  "/dashboard",
  "/analytics",
  "/strategic-finance",
  "/financial-report",
  "/transactions-input",
  "/ask-nara",
];

const STATIC_FILES = [
  "/_next",
  "/favicon.ico",
  "/api",
  "/images",
  "/icons",
  "/.well-known",
  "/file.svg",
  "/globe.svg",
  "/next.svg",
  "/vercel.svg",
  "/window.svg",
];

export class AuthGuard {
  static isPublicRoute(pathname: string): boolean {
    return PUBLIC_ROUTES.includes(pathname);
  }

  static isProtectedRoute(pathname: string): boolean {
    return PROTECTED_ROUTES.some((route) => pathname.startsWith(route));
  }

  static isStaticFile(pathname: string): boolean {
    return STATIC_FILES.some((path) => pathname.startsWith(path));
  }

  static validateToken(token: string): boolean {
    try {
      if (!token || token === "undefined" || token === "null") {
        return false;
      }

      const parts = token.split(".");
      if (parts.length !== 3) {
        return false;
      }

      const payload = JSON.parse(atob(parts[1]));
      const now = Math.floor(Date.now() / 1000);

      if (payload.exp && payload.exp < now) {
        return false; // Token expired
      }

      return true;
    } catch (error) {
      console.error("Token validation failed:", error);
      return false; // Invalid token format
    }
  }

  static handleAuthRedirect(
    request: NextRequest,
    message?: string
  ): NextResponse {
    const loginUrl = new URL("/auth/login", request.url);
    loginUrl.searchParams.set("redirect", request.nextUrl.pathname);

    if (message) {
      loginUrl.searchParams.set("message", message);
    }

    const response = NextResponse.redirect(loginUrl);

    // Clear invalid cookies
    response.cookies.set("auth-token", "", {
      expires: new Date(0),
      path: "/",
    });
    response.cookies.set("session-id", "", {
      expires: new Date(0),
      path: "/",
    });

    return response;
  }

  static addSecurityHeaders(response: NextResponse): NextResponse {
    response.headers.set("X-Frame-Options", "DENY");
    response.headers.set("X-Content-Type-Options", "nosniff");
    response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    response.headers.set("X-XSS-Protection", "1; mode=block");
    return response;
  }

  static checkAuth(request: NextRequest): NextResponse {
    const { pathname } = request.nextUrl;

    if (this.isStaticFile(pathname)) {
      return NextResponse.next();
    }

    if (this.isPublicRoute(pathname)) {
      return NextResponse.next();
    }

    if (this.isProtectedRoute(pathname)) {
      const token = request.cookies.get("auth-token")?.value;
      const sessionId = request.cookies.get("session-id")?.value;

      if (!token && !sessionId) {
        return this.handleAuthRedirect(request);
      }

      if (token && !this.validateToken(token)) {
        return this.handleAuthRedirect(request, "Sesi telah berakhir");
      }

      if (sessionId && !token) {
        return this.handleAuthRedirect(request, "Silakan masuk kembali");
      }
    }

    const response = NextResponse.next();
    return this.addSecurityHeaders(response);
  }
}
