import { NextRequest } from "next/server";
import { AuthGuard } from "@/modules/auth/guards/auth.guard";

export function middleware(request: NextRequest) {
  return AuthGuard.checkAuth(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
