"use client";
import React, { useState, useEffect } from "react";
import {
  Bot,
  Wallet,
  BarChart3,
  Package,
  Building2,
  Menu,
  X,
} from "lucide-react";
import Link from "next/link";
import { useSidebar } from "@/modules/ui/context/SidebarContext";
import Image from "next/image";
import logoTextOnly from "@/modules/ui/assets/svg/lunara_text_white.svg";
import logoIconOnly from "@/modules/ui/assets/svg/lunara_icon_color.svg";
import logoWideWhite from "@/modules/ui/assets/svg/lunara_wide_white.svg";

import { useAuth } from "@/modules/auth/context/AuthContext";
import { LogOut, User } from "lucide-react";
import { usePathname } from "next/navigation";

const items = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: Building2,
  },
  {
    title: "Analisis Usaha",
    url: "/analytics",
    icon: BarChart3,
  },
  // {
  //   title: "Strategi Finansial",
  //   url: "/strategic-finance",
  //   icon: TrendingUp,
  // },
  {
    title: "Laporan Keuangan",
    url: "/financial-report",
    icon: Wallet,
  },
  {
    title: "Manajemen Produk",
    url: "/product",
    icon: Package,
  },
  {
    title: "Tanya Nara",
    url: "/ask-nara",
    icon: Bot,
  },
];

const AppSidebar = () => {
  const pathname = usePathname();
  const { isExpanded, setIsExpanded } = useSidebar();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const { user, logout } = useAuth();

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (isMobile && isMobileMenuOpen) {
        const sidebar = document.getElementById("mobile-sidebar");
        if (sidebar && !sidebar.contains(event.target as Node)) {
          setIsMobileMenuOpen(false);
        }
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [isMobile, isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Mobile Header */}
      <div className="fixed top-0 left-0 right-0 h-16 bg-gradient-to-r from-[#280155] to-[#2f085b] border-b border-slate-700/50 backdrop-blur-xl shadow-lg z-50 flex items-center justify-between px-4 md:hidden">
        <Link href="/dashboard" className="flex items-center space-x-2">
          <Image
            src={logoWideWhite}
            alt="Logo"
            width={48}
            height={48}
            className="w-full h-8 object-contain pl-2"
          />
        </Link>

        <button
          onClick={toggleMobileMenu}
          className="text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
        >
          {isMobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={closeMobileMenu}
        />
      )}

      {/* Mobile Sidebar */}
      <div
        id="mobile-sidebar"
        className={`fixed left-0 top-0 h-full w-80 bg-gradient-to-b from-[#280155] to-[#2f085b] border-r border-slate-700/50 backdrop-blur-xl shadow-2xl transform transition-transform duration-300 ease-in-out z-50 md:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Mobile Header */}
          <div className="p-4 border-b border-white/30 flex items-center justify-between">
            <Link
              href="/dashboard"
              className="flex items-center space-x-3"
              onClick={closeMobileMenu}
            >
              <Image src={logoWideWhite} alt="Logo" width={130} height={130} />
            </Link>
          </div>

          {/* Mobile Navigation */}
          <nav className="flex-1 p-4">
            <ul className="space-y-2">
              {items.map((item) => {
                const isActive = pathname.startsWith(item.url);
                return (
                  <li key={item.title}>
                    <Link
                      href={item.url}
                      onClick={isMobile ? closeMobileMenu : undefined}
                    >
                      <div
                        className={`group flex items-center space-x-3 p-3 rounded-xl transition-all duration-200 cursor-pointer relative overflow-hidden
                        ${
                          isActive
                            ? "bg-white/20 text-white"
                            : "text-white/70 hover:text-white hover:bg-white/10"
                        }`}
                      >
                        <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center">
                          <item.icon className="w-5 h-5" />
                        </div>
                        <span
                          className={`font-medium transition-all duration-300 whitespace-nowrap ${
                            isExpanded
                              ? "opacity-100 translate-x-0"
                              : "opacity-0 -translate-x-4"
                          }`}
                        >
                          {item.title}
                        </span>
                        {isActive && (
                          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl -z-10" />
                        )}
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Mobile Business Info Section */}
          <div className="p-4 border-t border-slate-700/30">
            <Link href="/business-info" onClick={closeMobileMenu}>
              <div className="group flex items-center space-x-3 p-3 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-all duration-200 cursor-pointer relative overflow-hidden">
                <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center">
                  <Building2 className="w-5 h-5" />
                </div>
                <span className="font-medium whitespace-nowrap">
                  Data Usahaku
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-blue-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 -z-10"></div>
              </div>
            </Link>
          </div>

          {/* Mobile User Profile Section */}
          <div className="p-4 border-t border-slate-700/30 mt-auto">
            <div className="flex items-center space-x-3 min-w-0">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                <User className="text-white w-5 h-5" />
              </div>
              <span className="text-white font-medium truncate flex-1">
                {user?.email ?? "Guest"}
              </span>
              <button
                onClick={logout}
                title="Logout"
                className="p-2 rounded hover:bg-red-500/20 transition"
              >
                <LogOut className="w-5 h-5 text-red-400" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop sidebar */}
      {!isMobile && (
        <div
          className={`fixed left-0 top-0 h-full bg-gradient-to-b from-[#280155] to-[#3f085b] border-r border-slate-700/50 backdrop-blur-xl shadow-2xl transition-all duration-300 ease-in-out z-30 ${
            isExpanded ? "w-64" : "w-20"
          }`}
          onMouseEnter={() => setIsExpanded(true)}
          onMouseLeave={() => setIsExpanded(false)}
        >
          <div className="flex flex-col h-full">
            {/* Logo/Brand Section */}
            <div className="p-4 mt-4 border-b border-white/30">
              <Link href="/dashboard" className="block">
                <div className="flex items-center space-x-3">
                  <div
                    className={`flex-shrink-0 transition-all duration-300 ${
                      isExpanded ? "w-10 h-10" : "w-10 h-10 mx-auto"
                    }`}
                  >
                    <Image
                      src={logoIconOnly}
                      alt="Logo"
                      width={48}
                      height={48}
                      className="w-full h-8 object-contain pl-2"
                    />
                  </div>
                  <div
                    className={`transition-all duration-300 ${
                      isExpanded
                        ? "opacity-100 translate-x-0"
                        : "opacity-0 -translate-x-4"
                    }`}
                  >
                    <Image
                      src={logoTextOnly}
                      alt="Logo Text"
                      width={100}
                      height={32}
                      className="h-6 w-auto object-contain ml-[-0.5rem]"
                    />
                  </div>
                </div>
              </Link>
            </div>

            {/* Navigation Menu */}
            <nav className="flex-1 p-4">
              <ul className="space-y-2">
                {items.map((item) => {
                  const isActive = pathname.startsWith(item.url);
                  return (
                    <li key={item.title}>
                      <Link
                        href={item.url}
                        onClick={isMobile ? closeMobileMenu : undefined}
                      >
                        <div
                          className={`group flex items-center space-x-3 p-3 rounded-xl transition-all duration-200 cursor-pointer relative overflow-hidden
                        ${
                          isActive
                            ? "bg-white/20 text-white"
                            : "text-white/70 hover:text-white hover:bg-white/10"
                        }`}
                        >
                          <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center">
                            <item.icon className="w-5 h-5" />
                          </div>
                          <span
                            className={`font-medium transition-all duration-300 whitespace-nowrap ${
                              isExpanded
                                ? "opacity-100 translate-x-0"
                                : "opacity-0 -translate-x-4"
                            }`}
                          >
                            {item.title}
                          </span>
                          {isActive && (
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl -z-10" />
                          )}
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Business Info Section */}
            <div className="p-4 border-t border-slate-700/30">
              <Link href="/business-info">
                <div className="group flex items-center space-x-3 p-3 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-all duration-200 cursor-pointer relative overflow-hidden">
                  <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <span
                    className={`font-medium transition-all duration-300 whitespace-nowrap ${
                      isExpanded
                        ? "opacity-100 translate-x-0"
                        : "opacity-0 -translate-x-4"
                    }`}
                  >
                    Data Usahaku
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-blue-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 -z-10"></div>
                </div>
              </Link>
            </div>

            {/* User Profile Section */}
            <div className="p-4 border-t border-slate-700/30 mt-auto">
              <div className="flex items-center space-x-3 min-w-0">
                <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="text-white w-5 h-5" />
                </div>
                <span
                  className={`text-white font-medium flex-1 truncate transition-all duration-300 ${
                    isExpanded
                      ? "opacity-100 translate-x-0"
                      : "opacity-0 -translate-x-4"
                  }`}
                >
                  {user?.email ?? "Guest"}
                </span>
                <button
                  onClick={logout}
                  title="Logout"
                  className={`ml-auto p-1 rounded hover:bg-red-500/20 transition ${
                    isExpanded ? "opacity-100" : "opacity-0 pointer-events-none"
                  }`}
                >
                  <LogOut className="w-5 h-5 text-red-400" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AppSidebar;
