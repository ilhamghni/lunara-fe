"use client";

import { useTheme } from "next-themes";
import { Toaster as Sonner, ToasterProps } from "sonner";

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      position="top-right"
      expand={true}
      richColors={false}
      closeButton={true}
      offset={20}
      gap={12}
      duration={5000}
      toastOptions={{
        duration: 5000,
      }}
      {...props}
    />
  );
};

export { Toaster };