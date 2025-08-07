"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface CosmicScrollbarProps {
  children: React.ReactNode;
  className?: string;
  variant?:
    | "default"
    | "enhanced"
    | "minimal"
    | "transparent"
    | "hidden"
    | "glow";
  height?: string | number;
  maxHeight?: string | number;
}

const CosmicScrollbar: React.FC<CosmicScrollbarProps> = ({
  children,
  className,
  variant = "default",
  height,
  maxHeight,
}) => {
  const getScrollbarClass = () => {
    switch (variant) {
      case "enhanced":
        return "cosmic-scrollbar";
      case "minimal":
        return "scrollbar-minimal";
      case "transparent":
        return "scrollbar-transparent";
      case "hidden":
        return "scrollbar-hidden";
      case "glow":
        return "scrollbar-glow";
      default:
        return "";
    }
  };

  const style: React.CSSProperties = {};
  if (height) {
    style.height = typeof height === "number" ? `${height}px` : height;
  }
  if (maxHeight) {
    style.maxHeight =
      typeof maxHeight === "number" ? `${maxHeight}px` : maxHeight;
  }

  return (
    <div
      className={cn("overflow-auto", getScrollbarClass(), className)}
      style={style}
    >
      {children}
    </div>
  );
};

export default CosmicScrollbar;
