import { cn } from "@/lib/utils";
import React from "react";

interface GradientTextProps extends React.HTMLAttributes<HTMLSpanElement> {
    children: React.ReactNode;
    className?: string;
    from?: string;
    to?: string;
}

export function GradientText({ children, className, from = "from-orange-400", to = "to-amber-200", ...props }: GradientTextProps) {
    return (
        <span
            className={cn(
                "bg-clip-text text-transparent bg-gradient-to-r font-bold",
                from,
                to,
                className
            )}
            {...props}
        >
            {children}
        </span>
    );
}
