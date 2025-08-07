"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ReactNode } from "react";

interface BusinessStepCardProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  children: ReactNode;
  onNext?: () => void;
  onBack?: () => void;
  nextDisabled?: boolean;
  nextLabel?: string;
  backLabel?: string;
  showButtons?: boolean;
  className?: string;
}

export default function BusinessStepCard({
  title,
  description,
  icon,
  children,
  onNext,
  onBack,
  nextDisabled = false,
  nextLabel = "Lanjut",
  backLabel = "Kembali",
  showButtons = true,
  className = "",
}: BusinessStepCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex items-center justify-center px-4 py-8"
    >
      <Card
        className={`w-full max-w-4xl bg-black/20 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl ${className}`}
      >
        <CardHeader className="text-center pb-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {icon && (
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-4">
                {icon}
              </div>
            )}
            <CardTitle className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3">
              {title}
            </CardTitle>
            {description && (
              <p className="text-gray-300 text-base md:text-lg">
                {description}
              </p>
            )}
          </motion.div>
        </CardHeader>

        <CardContent className="space-y-6 px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {children}
          </motion.div>

          {showButtons && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row justify-between gap-4 pt-6"
            >
              {onBack && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={onBack}
                  className="flex items-center justify-center gap-2 border-white/20 text-white hover:bg-white/10 bg-transparent rounded-xl px-6 py-3 order-2 sm:order-1"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {backLabel}
                </Button>
              )}

              {onNext && (
                <Button
                  onClick={onNext}
                  disabled={nextDisabled}
                  className={`flex items-center justify-center gap-2 text-white transition-all duration-300 rounded-xl px-6 py-3 order-1 sm:order-2 ${
                    !nextDisabled
                      ? "bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                      : "bg-gray-600 opacity-50 cursor-not-allowed"
                  }`}
                >
                  {nextLabel}
                  <ArrowRight className="w-4 h-4" />
                </Button>
              )}
            </motion.div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
