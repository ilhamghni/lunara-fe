"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { AuthFormData } from "../types";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { register } from "../api/auth.api";
import { Mail, Lock, User, Sparkles, Eye, EyeOff } from "lucide-react";
import Link from "next/link";

type AuthMode = "login" | "register";

export default function AuthForm({ mode }: { mode: AuthMode }) {
  const { login, isLoading: authLoading } = useAuth();
  const [form, setForm] = useState<AuthFormData>({
    email: "",
    password: "",
    name: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [redirect, setRedirect] = useState(""); // State untuk redirect
  const [mounted, setMounted] = useState(false); // State untuk cek apakah component sudah mounted

  // Ambil redirect dari query hanya setelah component mounted (client-side only)
  useEffect(() => {
    setMounted(true);
    const searchParams = new URLSearchParams(window.location.search);
    setRedirect(searchParams.get("redirect") || "");
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      if (mode === "login") {
        await login({
          email: form.email,
          password: form.password,
        });
      } else {
        await register(form);
        setSuccess("Registration successful! Please login.");
        setForm({ email: "", password: "", name: "" });
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "An error occurred";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const isSubmitLoading = loading || authLoading;

  const getAuthLink = (targetMode: "login" | "register") => {
    if (!mounted) {
      return `/auth/${targetMode}`;
    }

    return redirect
      ? `/auth/${targetMode}?redirect=${encodeURIComponent(redirect)}`
      : `/auth/${targetMode}`;
  };

  return (
    <div className="relative">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-white mb-2">
          {mode === "login" ? "Welcome Back" : "Create Account"}
        </h1>
        <p className="text-white/60 text-lg">
          {mode === "login"
            ? "Sign in to access your financial dashboard"
            : "Join us and take control of your finances"}
        </p>
      </div>

      {/* Form Container */}
      <div className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email Input */}
          <div className="space-y-2">
            <label className="text-white/80 text-sm font-medium">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 w-5 h-5" />
              <Input
                type="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                disabled={isSubmitLoading}
                className="pl-12 h-12 bg-black/30 border-white/20 text-white placeholder:text-white/40 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all duration-200"
              />
            </div>
          </div>

          {/* Name Input (Register only) */}
          {mode === "register" && (
            <div className="space-y-2">
              <label className="text-white/80 text-sm font-medium">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  disabled={isSubmitLoading}
                  className="pl-12 h-12 bg-black/30 border-white/20 text-white placeholder:text-white/40 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all duration-200"
                />
              </div>
            </div>
          )}

          {/* Password Input */}
          <div className="space-y-2">
            <label className="text-white/80 text-sm font-medium">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 w-5 h-5" />
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
                disabled={isSubmitLoading}
                className="pl-12 pr-12 h-12 bg-black/30 border-white/20 text-white placeholder:text-white/40 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all duration-200"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white/80 transition-colors"
                disabled={isSubmitLoading}
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            </div>
          )}

          {/* Success Message */}
          {success && (
            <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <p className="text-green-400 text-sm">{success}</p>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isSubmitLoading}
            className="w-full h-12 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-400 hover:to-purple-500 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitLoading ? (
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Processing...</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <span>{mode === "login" ? "Sign In" : "Create Account"}</span>
                <Sparkles className="w-4 h-4" />
              </div>
            )}
          </Button>

          {/* Additional Actions */}
          <div className="text-center space-y-4">
            {mode === "login" && (
              <button
                type="button"
                className="text-white/60 hover:text-white text-sm transition-colors underline"
                disabled={isSubmitLoading}
              >
                Forgot your password?
              </button>
            )}

            <div className="flex items-center space-x-2">
              <div className="flex-1 h-px bg-white/10"></div>
              <span className="text-white/40 text-sm">
                {mode === "login"
                  ? "New to our platform?"
                  : "Already have an account?"}
              </span>
              <div className="flex-1 h-px bg-white/10"></div>
            </div>

            <p className="text-white/60 text-sm">
              {mode === "login" ? (
                <>
                  <Link
                    href={getAuthLink("register")}
                    className="text-blue-400 hover:text-blue-300 font-medium underline"
                  >
                    Sign up here
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    href={getAuthLink("login")}
                    className="text-blue-400 hover:text-blue-300 font-medium underline"
                  >
                    Sign in here
                  </Link>
                </>
              )}
            </p>
          </div>
        </form>
      </div>

      {/* Footer */}
      <div className="text-center mt-8">
        <p className="text-white/40 text-sm">
          By continuing, you agree to our{" "}
          <span className="text-white/60 hover:text-white cursor-pointer underline">
            Terms of Service
          </span>{" "}
          and{" "}
          <span className="text-white/60 hover:text-white cursor-pointer underline">
            Privacy Policy
          </span>
        </p>
      </div>
    </div>
  );
}
