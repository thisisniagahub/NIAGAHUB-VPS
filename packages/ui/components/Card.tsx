import React, { forwardRef } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '../utils';

export interface CardProps extends Omit<HTMLMotionProps<'div'>, 'ref'> {
    variant?: 'glass' | 'solid' | 'outline';
    padding?: 'none' | 'sm' | 'md' | 'lg';
    hoverable?: boolean;
}

const cardVariants = {
    glass: 'glass-card backdrop-blur-xl bg-white/[0.03]',
    solid: 'bg-[#1a1a2e] border border-white/10',
    outline: 'border border-white/10 bg-transparent',
};

const cardPaddings = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
};

export const Card = forwardRef<HTMLDivElement, CardProps>(
    ({
        className,
        variant = 'glass',
        padding = 'md',
        hoverable = false,
        children,
        ...props
    }, ref) => {
        return (
            <motion.div
                ref={ref as React.RefObject<HTMLDivElement>}
                initial={hoverable ? { scale: 1 } : undefined}
                whileHover={hoverable ? {
                    scale: 1.01,
                    boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
                } : undefined}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                className={cn(
                    'rounded-xl border border-white/5',
                    'transition-all duration-300',
                    cardVariants[variant],
                    cardPaddings[padding],
                    hoverable && 'cursor-pointer hover:border-orange-500/30',
                    className
                )}
                {...props}
            >
                {children}
            </motion.div>
        );
    }
);

Card.displayName = 'Card';

// Subcomponents for Card composition
export const CardHeader = forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
    <div
        ref={ref}
        className={cn('border-b border-white/5 pb-4 mb-4', className)}
        {...props}
    />
));
CardHeader.displayName = 'CardHeader';

export const CardTitle = forwardRef<
    HTMLHeadingElement,
    React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
    <h3
        ref={ref}
        className={cn('text-lg font-bold text-white', className)}
        {...props}
    />
));
CardTitle.displayName = 'CardTitle';

export const CardContent = forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
    <div ref={ref} className={cn('', className)} {...props} />
));
CardContent.displayName = 'CardContent';

export const CardFooter = forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
    <div
        ref={ref}
        className={cn('border-t border-white/5 pt-4 mt-4', className)}
        {...props}
    />
));
CardFooter.displayName = 'CardFooter';
