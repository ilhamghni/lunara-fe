"use client";

import { useAuth } from "@/modules/auth/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { checkAuth } = useAuth();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const router = useRouter();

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

  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}
