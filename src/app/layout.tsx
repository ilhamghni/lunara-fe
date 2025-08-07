"use client";

// import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AppSidebar from "@/modules/ui/components/AppSidebar";
import { AuthProvider } from "@/modules/auth/context/AuthContext";
import {
  SidebarProvider,
  useSidebar,
} from "@/modules/ui/context/SidebarContext";
import { usePathname } from "next/navigation";

import { Toaster } from "@/components/ui/sonner";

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
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();

  const noSidebarPages = ["/", "/auth/login", "/auth/register"];

  const isProtectedRoute =
    !noSidebarPages.includes(pathname) && !pathname.startsWith("/auth");

  return (
    <html lang="en">
      <head>
        <title>Lunara - AI Financial Assistant untuk UMKM</title>
        <meta
          name="description"
          content="Platform keuangan cerdas berbasis AI untuk membantu UMKM mengelola keuangan, analisis data, dan pengambilan keputusan strategis."
        />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="alternate icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased text-white`}
      >
        <AuthProvider>
          <SidebarProvider>
            <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 relative overflow-x-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-800/10 via-transparent to-indigo-800/10 pointer-events-none"></div>
              <div className="absolute top-40 left-40 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>
              <div className="absolute bottom-20 right-20 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>
              {isProtectedRoute && <AppSidebar />}
              <MainContent isProtectedRoute={isProtectedRoute}>
                {children}
              </MainContent>
            </div>
          </SidebarProvider>
        </AuthProvider>
        <Toaster />
      </body>
    </html>
  );
}

function MainContent({
  children,
  isProtectedRoute,
}: {
  children: React.ReactNode;
  isProtectedRoute: boolean;
}) {
  const { isExpanded } = useSidebar();

  return (
    <main
      className={`flex-1 transition-all duration-300 ease-in-out ${
        isProtectedRoute
          ? `md:${isExpanded ? "ml-64" : "ml-16"} ml-0 pt-16 md:pl-12 md:pt-0`
          : "ml-0"
      }`}
    >
      {children}
    </main>
  );
}
