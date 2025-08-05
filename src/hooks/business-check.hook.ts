"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { hasBusinessInfo } from "@/modules/business-info/utils";
import { getAccessToken, isTokenValid } from "@/modules/auth/utils";

export function useBusinessCheck() {
  const [isChecking, setIsChecking] = useState(true);
  const [hasBusinessData, setHasBusinessData] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const publicPaths = ["/", "/auth/login", "/auth/register"];
    const isPublicRoute =
      publicPaths.includes(pathname) || pathname.startsWith("/auth");

    if (isPublicRoute) {
      setIsChecking(false);
      setHasBusinessData(false);
      return;
    }

    const checkBusinessInfo = async () => {
      try {
        setIsChecking(true);
        console.log("Checking business info for protected route:", pathname);

        const token = getAccessToken();
        if (!token || !isTokenValid(token)) {
          console.log("Invalid or missing token, redirecting to auth");
          router.replace("/auth/login");
          return;
        }

        const hasBusiness = await hasBusinessInfo();
        console.log("Has business info:", hasBusiness);

        setHasBusinessData(hasBusiness);

        if (!hasBusiness && pathname !== "/business-info") {
          console.log("No business info found, redirecting to business-info");
          router.replace("/business-info");
        }
      } catch (error) {
        console.error("Error checking business info:", error);

        if (error instanceof Error && error.message.includes("token")) {
          console.log("Token error detected, redirecting to auth");
          router.replace("/auth/login");
          return;
        }

        setHasBusinessData(false);
        if (pathname !== "/business-info") {
          router.replace("/business-info");
        }
      } finally {
        setIsChecking(false);
      }
    };

    checkBusinessInfo();
  }, [pathname, router]);

  return { isChecking, hasBusinessData };
}
