"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Twitter,
  Linkedin,
  Instagram,
  Github,
  ArrowRight,
  Heart,
} from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

import logoIconOnly from "@/modules/ui/assets/svg/lunara_icon_color.svg";

import Image from "next/image";

const FooterSection: React.FC = () => {
  const isMobile = useIsMobile();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const,
      },
    },
  };

  const linkSections = [
    {
      title: "Produk",
      links: [
        { name: "Fitur", href: "#features" },
        { name: "Harga", href: "#pricing" },
        { name: "Analitik", href: "/analytics" },
        { name: "Dashboard", href: "/dashboard" },
        { name: "API", href: "/api" },
      ],
    },
    {
      title: "Perusahaan",
      links: [
        { name: "Tentang Kami", href: "#about" },
        { name: "Karier", href: "/careers" },
        { name: "Blog", href: "/blog" },
        { name: "Pers", href: "/press" },
        { name: "Mitra", href: "/partners" },
      ],
    },
    {
      title: "Dukungan",
      links: [
        { name: "Pusat Bantuan", href: "/help" },
        { name: "Dokumentasi", href: "/docs" },
        { name: "Hubungi Dukungan", href: "/support" },
        { name: "Status Sistem", href: "/status" },
        { name: "Keamanan", href: "/security" },
      ],
    },
    {
      title: "Legal",
      links: [
        { name: "Kebijakan Privasi", href: "/privacy" },
        { name: "Syarat Layanan", href: "/terms" },
        { name: "Kebijakan Cookie", href: "/cookies" },
        { name: "GDPR", href: "/gdpr" },
        { name: "Kepatuhan", href: "/compliance" },
      ],
    },
  ];

  const socialLinks = [
    {
      icon: <Twitter className="w-5 h-5" />,
      href: "https://twitter.com",
      label: "Twitter",
    },
    {
      icon: <Linkedin className="w-5 h-5" />,
      href: "https://linkedin.com",
      label: "LinkedIn",
    },
    {
      icon: <Instagram className="w-5 h-5" />,
      href: "https://instagram.com",
      label: "Instagram",
    },
    {
      icon: <Github className="w-5 h-5" />,
      href: "https://github.com",
      label: "GitHub",
    },
  ];

  return (
    <footer
      id="kontak"
      className="relative bg-gradient-to-b from-[#1E003E] via-[#08010D] to-[#000000] overflow-x-hidden"
    >
      {/* Background Decorative Elements - reduced animations on mobile */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={
            isMobile
              ? {}
              : {
                  x: [0, 100, 0],
                  y: [0, -50, 0],
                }
          }
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-20 right-10 w-96 h-96 bg-gradient-to-r from-[#2E4A9E]/5 to-[#FF4FD8]/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={
            isMobile
              ? {}
              : {
                  x: [0, -80, 0],
                  y: [0, 60, 0],
                }
          }
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-20 left-10 w-80 h-80 bg-gradient-to-r from-[#FF4FD8]/5 to-[#1E003E]/5 rounded-full blur-3xl"
        />

        {/* Floating financial elements in footer - reduced count on mobile */}
        {[...Array(isMobile ? 3 : 8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#FF4FD8]/40 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
              scale: [0.5, 1.2, 0.5],
            }}
            transition={{
              duration: isMobile
                ? Math.random() * 3 + 4
                : Math.random() * 4 + 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Newsletter Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="pt-16 pb-12 border-b border-[#FF4FD8]/10"
        >
          <motion.div variants={itemVariants} className="text-center space-y-8">
            <div className="space-y-4">
              <h3 className="text-3xl sm:text-4xl font-bold text-[#EDEDF5]">
                Tetap Update dengan{" "}
                <span className="bg-gradient-to-r from-[#FF4FD8] to-[#2E4A9E] bg-clip-text text-transparent">
                  Lunara
                </span>
              </h3>
              <p className="text-[#EDEDF5]/70 text-lg max-w-2xl mx-auto">
                Dapatkan pembaruan terbaru tentang fitur keuangan bertenaga AI,
                wawasan pasar Indonesia, dan tips pertumbuhan usaha.
              </p>
            </div>

            <div className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-[#EDEDF5]/50 w-5 h-5" />
                  <input
                    type="email"
                    placeholder="Masukkan email Anda"
                    className="w-full pl-12 pr-4 py-3 bg-[#1E003E]/30 backdrop-blur-xl border border-[#FF4FD8]/30 rounded-xl text-[#EDEDF5] placeholder:text-[#EDEDF5]/50 focus:border-[#FF4FD8]/60 focus:ring-2 focus:ring-[#FF4FD8]/20 focus:outline-none transition-all duration-300"
                  />
                </div>
                <button className="px-6 py-3 bg-gradient-to-r from-[#FF4FD8] to-[#2E4A9E] hover:from-[#2E4A9E] hover:to-[#FF4FD8] text-[#EDEDF5] font-semibold rounded-xl transition-all duration-300 hover:scale-105 shadow-lg shadow-[#FF4FD8]/25 flex items-center justify-center">
                  <span className="mr-2">Daftar</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Main Footer Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="py-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-6 gap-12">
            {/* Company Info */}
            <motion.div
              variants={itemVariants}
              className="lg:col-span-2 space-y-6"
            >
              {/* Logo */}
              <Link href="/" className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg shadow-[#FF4FD8]/25">
                  <Image src={logoIconOnly} alt="Logo" className="w-8 h-8" />
                </div>
                <span className="text-[#EDEDF5] font-bold text-3xl tracking-tight">
                  LUNARA
                </span>
              </Link>

              <p className="text-[#EDEDF5]/70 text-lg leading-relaxed">
                Revolutionizing Indonesian small business finance with
                AI-powered automation, intelligent analytics, and cutting-edge
                financial insights.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-[#EDEDF5]/60">
                  <Mail className="w-5 h-5 text-[#FF4FD8]" />
                  <span>hello@lunara.ai</span>
                </div>
                <div className="flex items-center space-x-3 text-[#EDEDF5]/60">
                  <Phone className="w-5 h-5 text-[#FF4FD8]" />
                  <span>+62 21 1234 5678</span>
                </div>
                <div className="flex items-center space-x-3 text-[#EDEDF5]/60">
                  <MapPin className="w-5 h-5 text-[#FF4FD8]" />
                  <span>Jakarta, Indonesia</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-[#1E003E]/50 backdrop-blur-xl border border-[#FF4FD8]/30 rounded-lg flex items-center justify-center text-[#EDEDF5]/70 hover:text-[#FF4FD8] hover:border-[#FF4FD8]/60 transition-all duration-300 hover:scale-110"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={social.label}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Link Sections */}
            {linkSections.map((section, sectionIndex) => (
              <motion.div
                key={sectionIndex}
                variants={itemVariants}
                className="space-y-6"
              >
                <h4 className="text-[#EDEDF5] font-semibold text-lg">
                  {section.title}
                </h4>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link
                        href={link.href}
                        className="text-[#EDEDF5]/60 hover:text-[#FF4FD8] transition-colors duration-300 flex items-center group"
                      >
                        <span>{link.name}</span>
                        <ArrowRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transform translate-x-0 group-hover:translate-x-1 transition-all duration-300" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="py-8 border-t border-[#FF4FD8]/10"
        >
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0"
          >
            <div className="flex items-center space-x-2 text-[#EDEDF5]/60">
              <span>© 2025 Lunara. Dibuat dengan</span>
              <Heart className="w-4 h-4 text-[#FF4FD8] fill-current" />
              <span>di Indonesia</span>
            </div>

            <div className="flex items-center space-x-6 text-[#EDEDF5]/60 text-sm">
              <Link
                href="/sitemap"
                className="hover:text-[#FF4FD8] transition-colors duration-300"
              >
                Peta Situs
              </Link>
              <Link
                href="/accessibility"
                className="hover:text-[#FF4FD8] transition-colors duration-300"
              >
                Aksesibilitas
              </Link>
              <span>Versi 2.1.0</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
};

export default FooterSection;
