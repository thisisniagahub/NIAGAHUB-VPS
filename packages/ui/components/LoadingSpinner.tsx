import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../utils';

export interface LoadingSpinnerProps {
    size?: 'sm' | 'md' | 'lg';
    color?: 'orange' | 'white' | 'blue';
    className?: string;
}

const spinnerSizes = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
};

const spinnerColors = {
    orange: 'text-orange-500',
    white: 'text-white',
    blue: 'text-blue-500',
};

export function LoadingSpinner({
    size = 'md',
    color = 'orange',
    className
}: LoadingSpinnerProps) {
    return (
        <motion.div
            className={cn(
                'inline-block',
                spinnerSizes[size],
                spinnerColors[color],
                className
            )}
            animate={{ rotate: 360 }}
            transition={{
                duration: 1,
                repeat: Infinity,
                ease: 'linear'
            }}
        >
            <svg
                className="w-full h-full"
                fill="none"
                viewBox="0 0 24 24"
            >
                <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                />
                <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
            </svg>
        </motion.div>
    );
}

// Full page loading overlay
export function LoadingOverlay({ message = 'Loading...' }: { message?: string }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="text-center">
                <LoadingSpinner size="lg" />
                <p className="mt-4 text-white/70">{message}</p>
            </div>
        </div>
    );
}

// Skeleton loading component
export function Skeleton({
    className,
    ...props
}: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={cn(
                'animate-pulse rounded-lg bg-white/10',
                className
            )}
            {...props}
        />
    );
}
