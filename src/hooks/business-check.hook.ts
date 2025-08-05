"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { hasBusinessInfo } from "@/modules/business-info/utils";

export function useBusinessCheck() {
  const [isChecking, setIsChecking] = useState(true);
  const [hasBusinessData, setHasBusinessData] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const checkBusinessInfo = async () => {
      try {
        setIsChecking(true);
        console.log("Checking business info...");

        const hasBusiness = await hasBusinessInfo();
        console.log("Has business info:", hasBusiness);

        setHasBusinessData(hasBusiness);

        if (!hasBusiness && pathname !== "/business-info") {
          console.log("No business info found, redirecting to business-info");
          router.replace("/business-info");
        }
      } catch (error) {
        console.error("Error checking business info:", error);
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
