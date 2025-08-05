"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { AuthFormData } from "../types";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { register } from "../api/auth.api";
import {
  Mail,
  Lock,
  User,
  Sparkles,
  Eye,
  EyeOff,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";
import { motion } from "framer-motion";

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
  const [showPassword, setShowPassword] = useState(false);
  const [redirect, setRedirect] = useState("");
  const [mounted, setMounted] = useState(false);

  // Get redirect from query params after component is mounted (client-side only)
  useEffect(() => {
    setMounted(true);
    const searchParams = new URLSearchParams(window.location.search);
    setRedirect(searchParams.get("redirect") || "");
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (mode === "login") {
        await login({
          email: form.email,
          password: form.password,
        });
        toast.success("Welcome back!", {
          description: "You have successfully signed in.",
        });
      } else {
        await register(form);
        toast.success("Account created successfully!", {
          description: "You can now sign in with your credentials.",
        });
        setForm({ email: "", password: "", name: "" });
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "An error occurred";
      setError(errorMessage);
      toast.error("Authentication failed", {
        description: errorMessage,
      });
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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-gradient-to-tr from-blue-800/10 via-transparent to-indigo-800/10 pointer-events-none"></div>
      <div className="absolute top-40 left-40 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md z-10"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="flex items-center justify-center mb-4"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              {mode === "login" ? "Welcome Back" : "Create Account"}
            </h1>
            <p className="text-white/60 text-lg">
              {mode === "login"
                ? "Sign in to access your financial dashboard"
                : "Join us and take control of your finances"}
            </p>
          </motion.div>
        </div>

        {/* Form Card */}
        <Card className="bg-black/20 backdrop-blur-2xl border-white/10 shadow-2xl">
          <CardHeader className="space-y-1 pb-6">
            <CardTitle className="text-2xl text-white text-center">
              {mode === "login" ? "Sign In" : "Create Account"}
            </CardTitle>
            <CardDescription className="text-white/60 text-center">
              {mode === "login"
                ? "Enter your credentials to continue"
                : "Fill in your information to get started"}
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Input */}
              <div className="space-y-2">
                <Label
                  htmlFor="email"
                  className="text-white/80 text-sm font-medium"
                >
                  Email Address
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50 w-4 h-4" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    required
                    disabled={isSubmitLoading}
                    className="pl-10 h-11 bg-black/30 border-white/20 text-white placeholder:text-white/40 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Name Input (Register only) */}
              {mode === "register" && (
                <div className="space-y-2">
                  <Label
                    htmlFor="name"
                    className="text-white/80 text-sm font-medium"
                  >
                    Full Name
                  </Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50 w-4 h-4" />
                    <Input
                      id="name"
                      type="text"
                      placeholder="Enter your full name"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      required
                      disabled={isSubmitLoading}
                      className="pl-10 h-11 bg-black/30 border-white/20 text-white placeholder:text-white/40 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                </div>
              )}

              {/* Password Input */}
              <div className="space-y-2">
                <Label
                  htmlFor="password"
                  className="text-white/80 text-sm font-medium"
                >
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50 w-4 h-4" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={(e) =>
                      setForm({ ...form, password: e.target.value })
                    }
                    required
                    disabled={isSubmitLoading}
                    className="pl-10 pr-10 h-11 bg-black/30 border-white/20 text-white placeholder:text-white/40 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={isSubmitLoading}
                    className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 p-0 text-white/50 hover:text-white/80 hover:bg-white/10"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </div>

              {/* Error Alert */}
              {error && (
                <Alert className="bg-red-500/10 border-red-500/20">
                  <AlertCircle className="h-4 w-4 text-red-400" />
                  <AlertDescription className="text-red-400">
                    {error}
                  </AlertDescription>
                </Alert>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isSubmitLoading}
                className="w-full h-11 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-400 hover:to-purple-500 text-white font-semibold transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50"
              >
                {isSubmitLoading ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Processing...</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <span>Get Started</span>
                    <Sparkles className="w-4 h-4" />
                  </div>
                )}
              </Button>

              {/* Additional Actions */}
              <div className="space-y-4">
                {mode === "login" && (
                  <div className="text-center">
                    <Button
                      type="button"
                      variant="link"
                      disabled={isSubmitLoading}
                      className="text-white/60 hover:text-white text-sm p-0 h-auto"
                    >
                      Forgot your password?
                    </Button>
                  </div>
                )}

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-white/10" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-black/20 px-2 text-white/40">
                      {mode === "login"
                        ? "New to our platform?"
                        : "Already have an account?"}
                    </span>
                  </div>
                </div>

                <div className="text-center">
                  <p className="text-white/60 text-sm">
                    {mode === "login" ? (
                      <>
                        Don&apos;t have an account?{" "}
                        <Link
                          href={getAuthLink("register")}
                          className="text-blue-400 hover:text-blue-300 font-medium underline"
                        >
                          Sign up here
                        </Link>
                      </>
                    ) : (
                      <>
                        Already have an account?{" "}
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
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-6">
          <p className="text-white/40 text-xs">
            By continuing, you agree to our{" "}
            <Button
              variant="link"
              className="text-white/60 hover:text-white p-0 h-auto text-xs underline"
            >
              Terms of Service
            </Button>{" "}
            and{" "}
            <Button
              variant="link"
              className="text-white/60 hover:text-white p-0 h-auto text-xs underline"
            >
              Privacy Policy
            </Button>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
