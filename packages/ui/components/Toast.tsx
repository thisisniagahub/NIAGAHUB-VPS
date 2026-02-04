import React, { createContext, useContext, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';
import { cn } from '../utils';

export interface ToastProps {
    id: string;
    title?: string;
    message: string;
    variant?: 'success' | 'error' | 'warning' | 'info';
    duration?: number;
    onClose?: () => void;
}

const toastVariants = {
    success: {
        bg: 'bg-green-500/10 border-green-500/30',
        icon: CheckCircle,
        iconColor: 'text-green-500',
    },
    error: {
        bg: 'bg-red-500/10 border-red-500/30',
        icon: AlertCircle,
        iconColor: 'text-red-500',
    },
    warning: {
        bg: 'bg-yellow-500/10 border-yellow-500/30',
        icon: AlertTriangle,
        iconColor: 'text-yellow-500',
    },
    info: {
        bg: 'bg-blue-500/10 border-blue-500/30',
        icon: Info,
        iconColor: 'text-blue-500',
    },
};

export function Toast({
    id,
    title,
    message,
    variant = 'info',
    onClose
}: ToastProps) {
    const config = toastVariants[variant];
    const Icon = config.icon;

    return (
        <motion.div
            layout
            initial={{ opacity: 0, x: 100, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className={cn(
                'w-80 p-4 rounded-xl',
                'border backdrop-blur-xl',
                'shadow-2xl',
                config.bg
            )}
            role="alert"
        >
            <div className="flex gap-3">
                <Icon className={cn('w-5 h-5 flex-shrink-0 mt-0.5', config.iconColor)} />

                <div className="flex-1 min-w-0">
                    {title && (
                        <h4 className="text-sm font-semibold text-white mb-1">
                            {title}
                        </h4>
                    )}
                    <p className="text-sm text-white/70">{message}</p>
                </div>

                <button
                    onClick={onClose}
                    className="flex-shrink-0 text-white/40 hover:text-white/60 transition-colors"
                    aria-label="Close toast"
                >
                    <X className="w-4 h-4" />
                </button>
            </div>
        </motion.div>
    );
}

// Toast Context and Provider
interface ToastContextValue {
    toasts: ToastProps[];
    showToast: (toast: Omit<ToastProps, 'id'>) => void;
    dismissToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
    const [toasts, setToasts] = useState<ToastProps[]>([]);

    const showToast = useCallback((toast: Omit<ToastProps, 'id'>) => {
        const id = Math.random().toString(36).slice(2, 9);
        const newToast = { ...toast, id };

        setToasts((prev) => [...prev, newToast]);

        // Auto dismiss
        if (toast.duration !== 0) {
            setTimeout(() => {
                setToasts((prev) => prev.filter((t) => t.id !== id));
            }, toast.duration || 5000);
        }
    }, []);

    const dismissToast = useCallback((id: string) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    }, []);

    return (
        <ToastContext.Provider value={{ toasts, showToast, dismissToast }}>
            {children}

            {/* Toast container */}
            <div
                className="fixed bottom-4 right-4 z-50 flex flex-col gap-2"
                aria-live="polite"
            >
                <AnimatePresence mode="popLayout">
                    {toasts.map((toast) => (
                        <Toast
                            key={toast.id}
                            {...toast}
                            onClose={() => dismissToast(toast.id)}
                        />
                    ))}
                </AnimatePresence>
            </div>
        </ToastContext.Provider>
    );
}

export function useToast() {
    const context = useContext(ToastContext);

    if (!context) {
        throw new Error('useToast must be used within a ToastProvider');
    }

    return {
        showToast: context.showToast,
        dismissToast: context.dismissToast,
        success: (message: string, title?: string) =>
            context.showToast({ message, title, variant: 'success' }),
        error: (message: string, title?: string) =>
            context.showToast({ message, title, variant: 'error' }),
        warning: (message: string, title?: string) =>
            context.showToast({ message, title, variant: 'warning' }),
        info: (message: string, title?: string) =>
            context.showToast({ message, title, variant: 'info' }),
    };
}
