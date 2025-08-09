"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

interface WithAuthOptions {
  redirectTo?: string;
  showLoader?: boolean;
}

export function withAuth<P extends object>(
  WrappedComponent: React.ComponentType<P>,
  options: WithAuthOptions = {}
) {
  const { redirectTo = "/auth/login", showLoader = true } = options;

  const AuthenticatedComponent = (props: P) => {
    const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(
      null
    );
    const router = useRouter();

    useEffect(() => {
      const checkAuth = () => {
        try {
          // Check for auth token
          const token = document.cookie
            .split("; ")
            .find((row) => row.startsWith("auth-token="))
            ?.split("=")[1];

          if (!token || token === "undefined" || token === "null") {
            // No token found, redirect
            const currentPath = window.location.pathname;
            toast.error("Autentikasi diperlukan", {
              description: "Silakan masuk untuk mengakses halaman ini.",
            });
            router.replace(`${redirectTo}?redirect=${currentPath}`);
            return;
          }

          // Validate token
          try {
            const parts = token.split(".");
            if (parts.length !== 3) {
              throw new Error("Format token tidak valid");
            }

            const payload = JSON.parse(atob(parts[1]));
            const now = Math.floor(Date.now() / 1000);

            if (payload.exp && payload.exp < now) {
              // Token expired
              document.cookie =
                "auth-token=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;";
              const currentPath = window.location.pathname;
              toast.error("Sesi telah berakhir", {
                description: "Silakan masuk kembali untuk melanjutkan.",
              });
              router.replace(
                `${redirectTo}?redirect=${currentPath}&message=Sesi berakhir`
              );
              return;
            }

            // Token is valid
            setIsAuthenticated(true);
          } catch (err) {
            console.error("Token validation error:", err);
            // Invalid token
            document.cookie =
              "auth-token=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;";
            const currentPath = window.location.pathname;
            toast.error("Sesi tidak valid", {
              description: "Silakan masuk kembali.",
            });
            router.replace(`${redirectTo}?redirect=${currentPath}`);
            return;
          }
        } catch (error) {
          console.error("Auth check error:", error);
          const currentPath = window.location.pathname;
          toast.error("Kesalahan autentikasi", {
            description: "Silakan coba masuk kembali.",
          });
          router.replace(`${redirectTo}?redirect=${currentPath}`);
        }
      };

      checkAuth();
    }, [router]);

    if (isAuthenticated === null) {
      if (!showLoader) return null;

      return (
        <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center">
          <div className="text-white text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <p>Memeriksa autentikasi...</p>
          </div>
        </div>
      );
    }

    if (!isAuthenticated) {
      return null;
    }

    return <WrappedComponent {...props} />;
  };

  AuthenticatedComponent.displayName = `withAuth(${
    WrappedComponent.displayName || WrappedComponent.name
  })`;

  return AuthenticatedComponent;
}
