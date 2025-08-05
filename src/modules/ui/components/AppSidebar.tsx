"use client";
import React from "react";
import {
  Bot,
  TrendingUp,
  Wallet,
  BarChart3,
  BanknoteArrowUp,
  Package,
  Building2,
} from "lucide-react";
import Link from "next/link";
import { useSidebar } from "@/modules/ui/context/SidebarContext";
import Image from "next/image";
import logo from "@/modules/ui/assets/chrematos_logo.png";

import { useAuth } from "@/modules/auth/context/AuthContext";
import { LogOut, User } from "lucide-react";

const items = [
  {
    title: "Analytics",
    url: "/analytics",
    icon: BarChart3,
  },
  {
    title: "Strategic Finance",
    url: "/strategic-finance",
    icon: TrendingUp,
  },
  {
    title: "Financial Report",
    url: "/financial-report",
    icon: Wallet,
  },
  {
    title: "Product Management",
    url: "/product",
    icon: Package,
  },
  {
    title: "Transactions Input",
    url: "/transactions-input",
    icon: BanknoteArrowUp,
  },
  {
    title: "Financial Chatbot",
    url: "/ask-atos",
    icon: Bot,
  },
];

const AppSidebar = () => {
  const { isExpanded, setIsExpanded } = useSidebar();

  const { user, logout } = useAuth();

  return (
    <div
      className={`fixed left-0 top-0 h-full bg-gradient-to-b from-slate-900 to-slate-800 border-r border-slate-700/50 backdrop-blur-xl shadow-2xl transition-all duration-300 ease-in-out z-50 ${
        isExpanded ? "w-64" : "w-16"
      }`}
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
    >
      <div className="flex flex-col h-full">
        {/* Logo/Brand Section */}
        <div className="p-4 border-b border-slate-700/30">
          <Link href="/dashboard" className="block">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-sm">C</span>
              </div>
              <span
                className={`text-white font-bold text-xl transition-all duration-300 ${
                  isExpanded
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 -translate-x-4"
                }`}
              >
                <Image src={logo} alt="Logo" width={150} height={150} />
              </span>
            </div>
          </Link>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {items.map((item) => (
              <li key={item.title}>
                <Link href={item.url}>
                  <div className="group flex items-center space-x-3 p-3 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-all duration-200 cursor-pointer relative overflow-hidden">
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
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 -z-10"></div>
                  </div>
                </Link>
              </li>
            ))}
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
                Data Bisnisku
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-blue-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 -z-10"></div>
            </div>
          </Link>
        </div>

        {/* User Profile Section */}
        <div className="p-4 border-t border-slate-700/30 mt-auto">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
              <User className="text-white w-5 h-5" />
            </div>
            <span
              className={`text-white font-medium transition-all duration-300 ${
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
  );
};

export default AppSidebar;
