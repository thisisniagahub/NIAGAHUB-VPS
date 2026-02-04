import { cn } from "@/lib/utils";
import React from "react";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    className?: string;
    hoverEffect?: boolean;
}

export function GlassCard({ children, className, hoverEffect = true, ...props }: GlassCardProps) {
    return (
        <div
            className={cn(
                "glass-card border border-white/5 bg-white/[0.02] backdrop-blur-xl rounded-2xl",
                hoverEffect && "hover:bg-white/[0.05] hover:border-white/10 hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-300",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}
