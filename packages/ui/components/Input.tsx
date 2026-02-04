import React, { forwardRef, useState } from 'react';
import { cn } from '../utils';
import { Eye, EyeOff } from 'lucide-react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    hint?: string;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
    ({
        className,
        type = 'text',
        label,
        error,
        hint,
        leftIcon,
        rightIcon,
        id,
        ...props
    }, ref) => {
        const [showPassword, setShowPassword] = useState(false);
        const inputId = id || `input-${Math.random().toString(36).slice(2, 9)}`;
        const isPasswordType = type === 'password';

        return (
            <div className="w-full">
                {label && (
                    <label
                        htmlFor={inputId}
                        className="block text-sm font-medium text-white/70 mb-2"
                    >
                        {label}
                    </label>
                )}

                <div className="relative">
                    {leftIcon && (
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40">
                            {leftIcon}
                        </div>
                    )}

                    <input
                        ref={ref}
                        id={inputId}
                        type={isPasswordType && showPassword ? 'text' : type}
                        className={cn(
                            'w-full h-11 px-4',
                            'rounded-lg',
                            'bg-white/[0.05] border border-white/10',
                            'text-white placeholder:text-white/30',
                            'transition-all duration-200',
                            'focus:outline-none focus:ring-2 focus:ring-orange-500/50',
                            'focus:border-orange-500/50',
                            'disabled:opacity-50 disabled:cursor-not-allowed',
                            error && 'border-red-500/50 focus:ring-red-500/50',
                            leftIcon && 'pl-10',
                            (rightIcon || isPasswordType) && 'pr-10',
                            className
                        )}
                        aria-invalid={error ? 'true' : 'false'}
                        aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
                        {...props}
                    />

                    {isPasswordType && (
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/60 transition-colors"
                            tabIndex={-1}
                        >
                            {showPassword ? (
                                <EyeOff className="w-4 h-4" />
                            ) : (
                                <Eye className="w-4 h-4" />
                            )}
                        </button>
                    )}

                    {!isPasswordType && rightIcon && (
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40">
                            {rightIcon}
                        </div>
                    )}
                </div>

                {error && (
                    <p
                        id={`${inputId}-error`}
                        className="mt-2 text-sm text-red-400"
                        role="alert"
                    >
                        {error}
                    </p>
                )}

                {!error && hint && (
                    <p
                        id={`${inputId}-hint`}
                        className="mt-2 text-sm text-white/40"
                    >
                        {hint}
                    </p>
                )}
            </div>
        );
    }
);

Input.displayName = 'Input';

// Textarea variant
export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: string;
    hint?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
    ({ className, label, error, hint, id, ...props }, ref) => {
        const inputId = id || `textarea-${Math.random().toString(36).slice(2, 9)}`;

        return (
            <div className="w-full">
                {label && (
                    <label
                        htmlFor={inputId}
                        className="block text-sm font-medium text-white/70 mb-2"
                    >
                        {label}
                    </label>
                )}

                <textarea
                    ref={ref}
                    id={inputId}
                    className={cn(
                        'w-full min-h-[120px] px-4 py-3',
                        'rounded-lg resize-y',
                        'bg-white/[0.05] border border-white/10',
                        'text-white placeholder:text-white/30',
                        'transition-all duration-200',
                        'focus:outline-none focus:ring-2 focus:ring-orange-500/50',
                        'focus:border-orange-500/50',
                        'disabled:opacity-50 disabled:cursor-not-allowed',
                        error && 'border-red-500/50 focus:ring-red-500/50',
                        className
                    )}
                    aria-invalid={error ? 'true' : 'false'}
                    {...props}
                />

                {error && (
                    <p className="mt-2 text-sm text-red-400" role="alert">
                        {error}
                    </p>
                )}

                {!error && hint && (
                    <p className="mt-2 text-sm text-white/40">{hint}</p>
                )}
            </div>
        );
    }
);

Textarea.displayName = 'Textarea';
