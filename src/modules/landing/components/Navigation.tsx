"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useAuth } from "@/modules/auth/context/AuthContext";
import { User, LogOut, LayoutDashboard, Menu, X } from "lucide-react";
import Image from "next/image";

import logoFull from "@/modules/ui/assets/svg/lunara_wide_white.svg";


const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 w-full z-1000 transition-all duration-500 ${
        isScrolled
          ? "bg-[#08010D]/80 backdrop-blur-xl border-b border-[#FF4FD8]/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <motion.div
              className="relative flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Image
                src={logoFull}
                alt="Lunara Logo"
                width={120}
                height={40}
                className="h-8 w-auto"
              />
            </motion.div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#tentang"
              className="text-[#EDEDF5]/80 hover:text-[#FF4FD8] transition-colors duration-300 font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Tentang
            </a>
            <a
              href="#solusi"
              className="text-[#EDEDF5]/80 hover:text-[#FF4FD8] transition-colors duration-300 font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Solusi
            </a>
            <a
              href="#target-audiens"
              className="text-[#EDEDF5]/80 hover:text-[#FF4FD8] transition-colors duration-300 font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Pelanggan Kami
            </a>
            <a
              href="#kontak"
              className="text-[#EDEDF5]/80 hover:text-[#FF4FD8] transition-colors duration-300 font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Kontak
            </a>
            {user ? (
              <>
                <Link
                  href="/dashboard"
                  className="group relative flex items-center px-6 py-3 rounded-xl bg-gradient-to-r from-[#2E4A9E] to-[#FF4FD8] text-[#EDEDF5] font-medium shadow-lg shadow-[#2E4A9E]/25 overflow-hidden transition-all duration-500 ease-out hover:scale-105 hover:shadow-xl hover:shadow-[#FF4FD8]/30"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-[#FF4FD8] to-[#2E4A9E] opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out"></div>
                  <LayoutDashboard className="w-4 h-4 mr-2 relative z-10 transition-transform duration-300 group-hover:rotate-12" />
                  <span className="relative z-10">Dashboard</span>
                </Link>
                <div className="flex items-center space-x-3 text-[#EDEDF5]/80 px-3">
                  <User className="w-5 h-5" />
                  <span className="hidden sm:inline font-medium">
                    {user.email}
                  </span>
                </div>
                <button
                  onClick={logout}
                  className="group flex items-center px-4 py-2 rounded-xl bg-[#1E003E]/50 hover:bg-[#1E003E]/80 border border-[#FF4FD8]/30 hover:border-[#FF4FD8]/50 text-[#EDEDF5] transition-all duration-300"
                >
                  <LogOut className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:rotate-12" />
                  Keluar
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/auth/login"
                  className="text-[#EDEDF5]/80 hover:text-[#FF4FD8] transition-colors duration-300 font-medium"
                >
                  Masuk
                </Link>
                <Link
                  href="/auth/register"
                  className="group relative px-6 py-3 rounded-xl bg-gradient-to-r from-[#FF4FD8] to-[#2E4A9E] text-[#EDEDF5] font-medium shadow-lg shadow-[#FF4FD8]/25 overflow-hidden transition-all duration-500 ease-out hover:scale-105 hover:shadow-xl hover:shadow-[#2E4A9E]/30"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-[#2E4A9E] to-[#FF4FD8] opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out"></div>
                  <span className="relative z-10">Daftar Sekarang</span>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-[#EDEDF5] p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-[#08010D]/95 backdrop-blur-xl border-t border-[#FF4FD8]/20 py-6"
          >
            <div className="flex flex-col space-y-4 px-4">
              <a
                href="#tentang"
                className="text-[#EDEDF5]/80 hover:text-[#FF4FD8] transition-colors duration-300 font-medium py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Tentang
              </a>
              <a
                href="#solusi"
                className="text-[#EDEDF5]/80 hover:text-[#FF4FD8] transition-colors duration-300 font-medium py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Solusi
              </a>
              <a
                href="#target-audiens"
                className="text-[#EDEDF5]/80 hover:text-[#FF4FD8] transition-colors duration-300 font-medium py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Pelanggan Kami
              </a>
              <a
                href="#kontak"
                className="text-[#EDEDF5]/80 hover:text-[#FF4FD8] transition-colors duration-300 font-medium py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Kontak
              </a>
              {user ? (
                <>
                  <Link
                    href="/dashboard"
                    className="group relative flex items-center px-6 py-3 rounded-xl bg-gradient-to-r from-[#2E4A9E] to-[#FF4FD8] text-[#EDEDF5] font-medium overflow-hidden transition-all duration-500 ease-out"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-[#FF4FD8] to-[#2E4A9E] opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out"></div>
                    <LayoutDashboard className="w-4 h-4 mr-2 relative z-10 transition-transform duration-300 group-hover:rotate-12" />
                    <span className="relative z-10">Dashboard</span>
                  </Link>
                  <div className="flex items-center space-x-3 text-[#EDEDF5]/80 px-3 py-2">
                    <User className="w-5 h-5" />
                    <span className="font-medium">{user.email}</span>
                  </div>
                  <button
                    onClick={logout}
                    className="group flex items-center px-4 py-3 rounded-xl bg-[#1E003E]/50 hover:bg-[#1E003E]/80 border border-[#FF4FD8]/30 hover:border-[#FF4FD8]/50 text-[#EDEDF5] transition-all duration-300"
                  >
                    <LogOut className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:rotate-12" />
                    Keluar
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/auth/login"
                    className="text-[#EDEDF5]/80 hover:text-[#FF4FD8] transition-colors duration-300 font-medium py-2"
                  >
                    Masuk
                  </Link>
                  <Link
                    href="/auth/register"
                    className="group relative px-6 py-3 rounded-xl bg-gradient-to-r from-[#FF4FD8] to-[#2E4A9E] text-[#EDEDF5] font-medium text-center overflow-hidden transition-all duration-500 ease-out"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-[#2E4A9E] to-[#FF4FD8] opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out"></div>
                    <span className="relative z-10">Daftar Sekarang</span>
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navigation;
