import React from 'react';
import { cn } from '../utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
    variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'outline';
    size?: 'sm' | 'md';
}

const badgeVariants = {
    default: 'bg-white/10 text-white border-transparent',
    success: 'bg-green-500/10 text-green-400 border-green-500/30',
    warning: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30',
    error: 'bg-red-500/10 text-red-400 border-red-500/30',
    info: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
    outline: 'bg-transparent text-white/70 border-white/20',
};

const badgeSizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
};

export function Badge({
    className,
    variant = 'default',
    size = 'md',
    children,
    ...props
}: BadgeProps) {
    return (
        <span
            className={cn(
                'inline-flex items-center',
                'rounded-full border font-medium',
                badgeVariants[variant],
                badgeSizes[size],
                className
            )}
            {...props}
        >
            {children}
        </span>
    );
}

// Status dot variant
export interface StatusDotProps {
    status: 'online' | 'offline' | 'away' | 'busy';
    label?: string;
}

const statusColors = {
    online: 'bg-green-500',
    offline: 'bg-gray-500',
    away: 'bg-yellow-500',
    busy: 'bg-red-500',
};

export function StatusDot({ status, label }: StatusDotProps) {
    return (
        <span className="inline-flex items-center gap-2">
            <span
                className={cn(
                    'w-2 h-2 rounded-full',
                    statusColors[status]
                )}
            />
            {label && (
                <span className="text-sm text-white/70 capitalize">
                    {label || status}
                </span>
            )}
        </span>
    );
}
