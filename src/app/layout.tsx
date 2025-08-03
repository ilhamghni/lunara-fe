"use client";

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AppSidebar from "@/modules/ui/components/AppSidebar";
import { AuthProvider } from "@/modules/auth/context/AuthContext";
import { SidebarProvider } from "@/modules/ui/context/SidebarContext";
import { usePathname } from "next/navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAuthPage = pathname?.startsWith("/auth");
  const isLandingPage = pathname === "/";

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 min-h-screen`}
      >
        <AuthProvider>
          <SidebarProvider>
            {!isAuthPage && !isLandingPage && <AppSidebar />}
            <main
              className={
                !isAuthPage && !isLandingPage
                  ? "transition-all duration-300 ease-in-out"
                  : ""
              }
            >
              {children}
            </main>
          </SidebarProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
