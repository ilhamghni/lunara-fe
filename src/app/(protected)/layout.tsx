"use client";

import { useAuth } from "@/modules/auth/context/AuthContext";
import { useBusinessCheck } from "@/hooks/business-check.hook";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getAccessToken, isTokenValid } from "@/modules/auth/utils";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { checkAuth, logout, isAuthenticated } = useAuth();
  const { isChecking, hasBusinessData } = useBusinessCheck();
  const [isAuthChecked, setIsAuthChecked] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  // Check authentication once
  useEffect(() => {
    const validateAuth = async () => {
      try {
        const token = getAccessToken();
        if (!token) {
          router.replace("/auth/login");
          return;
        }

        if (!isTokenValid(token)) {
          logout();
          router.replace("/auth/login");
          return;
        }

        // Check auth using the context method
        const isValid = checkAuth();
        if (!isValid) {
          router.replace("/auth/login");
          return;
        }

        setIsAuthChecked(true);
      } catch (error) {
        console.error("Auth validation error:", error);
        logout();
        router.replace("/auth/login");
      }
    };

    validateAuth();
  }, [checkAuth, logout, router]);

  // Show loading while checking auth or business data
  if (!isAuthChecked || !isAuthenticated || (isAuthenticated && isChecking)) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center">
        <div className="text-white text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4 "></div>
          <p className="font-bold">
            {!isAuthChecked || !isAuthenticated
              ? "Memvalidasi Otentikasi..."
              : "Memeriksa Usaha..."}
          </p>
        </div>
      </div>
    );
  }

  // Allow access to business-info page regardless of business data
  if (pathname === "/business-info") {
    return <>{children}</>;
  }

  // Redirect to business-info if no business data
  if (!hasBusinessData) {
    router.replace("/business-info");
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="text-white text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p>Setting up your business profile...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
