"use client";

import { useAuth } from "@/modules/auth/context/AuthContext";
import { useBusinessCheck } from "@/hooks/business-check.hook";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { checkAuth } = useAuth();
  const { isChecking, hasBusinessData } = useBusinessCheck();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  // Check authentication first
  useEffect(() => {
    const validateAuth = () => {
      const isValid = checkAuth();

      if (!isValid) {
        const currentPath = window.location.pathname;
        router.replace(`/auth/login?redirect=${currentPath}`);
        return;
      }

      setIsAuthenticated(true);
    };

    validateAuth();
  }, [checkAuth, router]);

  // Show loading while checking auth or business info
  if (isAuthenticated === null || isChecking) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  // If not authenticated, return null (auth effect will redirect)
  if (!isAuthenticated) {
    return null;
  }

  // If on business-info page, always show it (allow user to complete setup)
  if (pathname === "/business-info") {
    return <>{children}</>;
  }

  // If business check completed but no business data, redirect will happen in the hook
  // Just show loading while redirect is happening
  if (!hasBusinessData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="text-white text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p>Mengecek informasi bisnis...</p>
        </div>
      </div>
    );
  }

  // All checks passed, show the content
  return <>{children}</>;
}
