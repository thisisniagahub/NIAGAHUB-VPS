import React from 'react';
import { Icons } from '@/components/ui/Icons';

interface LogoProps {
  className?: string;
  size?: "sm" | "default" | "lg" | "xl" | "2xl";
  variant?: "default" | "white" | "black" | "monochrome";
  iconOnly?: boolean;
}

export const Logo = ({ className = "", size = "default", variant = "default", iconOnly = false }: LogoProps) => {
  const sizeClasses = {
    sm: "h-6 text-lg",
    default: "h-9 text-xl",
    lg: "h-12 text-3xl",
    xl: "h-16 text-5xl",
    "2xl": "h-24 text-7xl",
  };

  const iconSizes = {
    sm: "w-4 h-4",
    default: "w-5 h-5",
    lg: "w-7 h-7",
    xl: "w-10 h-10",
    "2xl": "w-14 h-14",
  };

  // Variant Styles
  const getIconBg = () => {
    switch (variant) {
      case "white": return "bg-white text-orange-500";
      case "black": return "bg-black text-white";
      case "monochrome": return "bg-zinc-200 text-zinc-900";
      default: return "bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/20";
    }
  };

  const getTextColor = () => {
    switch (variant) {
      case "white": return "text-white";
      case "black": return "text-black";
      case "monochrome": return "text-zinc-900";
      default: return "bg-clip-text text-transparent bg-gradient-to-r from-white to-white/80";
    }
  };

  return (
    <div className={`flex items-center gap-2 group select-none ${className}`}>
      <div className={`${size === 'default' ? 'w-9 h-9' : size === 'sm' ? 'w-6 h-6' : size === 'lg' ? 'w-12 h-12' : size === 'xl' ? 'w-16 h-16' : 'w-24 h-24'} rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-105 ${getIconBg()}`}>
        <Icons.ChefHat className={`${iconSizes[size]}`} />
      </div>
      
      {!iconOnly && (
        <span className={`font-bold tracking-tight transition-all ${getTextColor()} ${sizeClasses[size]}`}>
          TheFamousMarket
        </span>
      )}
    </div>
  );
};