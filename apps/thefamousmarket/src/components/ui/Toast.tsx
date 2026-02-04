"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface Toast {
    id: string;
    title: string;
    description?: string;
    type: "success" | "error" | "warning" | "info";
    duration?: number;
}

interface ToastContextType {
    toasts: Toast[];
    addToast: (toast: Omit<Toast, "id">) => void;
    removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function useToast() {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error("useToast must be used within a ToastProvider");
    }
    return context;
}

export function ToastProvider({ children }: { children: ReactNode }) {
    const [toasts, setToasts] = useState<Toast[]>([]);

    const addToast = (toast: Omit<Toast, "id">) => {
        const id = Math.random().toString(36).substr(2, 9);
        const newToast = { ...toast, id };
        setToasts((prev) => [...prev, newToast]);

        // Auto remove after duration
        setTimeout(() => {
            removeToast(id);
        }, toast.duration || 5000);
    };

    const removeToast = (id: string) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    };

    return (
        <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
            {children}
            <ToastContainer toasts={toasts} onRemove={removeToast} />
        </ToastContext.Provider>
    );
}

const typeStyles = {
    success: {
        bg: "bg-green-500/10",
        border: "border-green-500/30",
        icon: "✓",
        iconBg: "bg-green-500",
    },
    error: {
        bg: "bg-red-500/10",
        border: "border-red-500/30",
        icon: "✕",
        iconBg: "bg-red-500",
    },
    warning: {
        bg: "bg-yellow-500/10",
        border: "border-yellow-500/30",
        icon: "!",
        iconBg: "bg-yellow-500",
    },
    info: {
        bg: "bg-blue-500/10",
        border: "border-blue-500/30",
        icon: "i",
        iconBg: "bg-blue-500",
    },
};

function ToastContainer({
    toasts,
    onRemove,
}: {
    toasts: Toast[];
    onRemove: (id: string) => void;
}) {
    if (toasts.length === 0) return null;

    return (
        <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
            {toasts.map((toast) => {
                const style = typeStyles[toast.type];
                return (
                    <div
                        key={toast.id}
                        className={`${style.bg} ${style.border} border rounded-lg p-4 backdrop-blur-xl shadow-2xl animate-fade-in-up min-w-72 max-w-md`}
                    >
                        <div className="flex items-start gap-3">
                            <div
                                className={`${style.iconBg} w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0`}
                            >
                                {style.icon}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-white font-medium text-sm">{toast.title}</p>
                                {toast.description && (
                                    <p className="text-white/60 text-xs mt-1">{toast.description}</p>
                                )}
                            </div>
                            <button
                                onClick={() => onRemove(toast.id)}
                                className="text-white/40 hover:text-white transition-colors"
                            >
                                ✕
                            </button>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
