"use client";

import React from "react";

interface AnimatedIconProps {
  children: React.ReactNode;
  className?: string;
  animationType?: "bounce" | "spin" | "pulse" | "wiggle";
}

export function AnimatedIcon({ children, className, animationType = "bounce" }: AnimatedIconProps) {
  const getAnimationClass = () => {
    switch (animationType) {
      case "spin":
        return "group-hover:animate-spin";
      case "pulse":
        return "group-hover:animate-pulse";
      case "wiggle":
        return "group-hover:animate-wiggle";
      case "bounce":
      default:
        return "group-hover:animate-bounce";
    }
  };

  return (
    <span
      className={`inline-flex items-center justify-center transition-transform duration-200 group-active:scale-90 ${getAnimationClass()} ${className || ""}`}
    >
      {children}
    </span>
  );
}
