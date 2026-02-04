"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icons } from "./Icons";

interface Notification {
    id: string;
    type: "sale" | "content" | "system" | "alert";
    title: string;
    message: string;
    time: string;
    read: boolean;
}

const mockNotifications: Notification[] = [
    {
        id: "1",
        type: "sale",
        title: "New Sale!",
        message: "Sambal Nyet affiliate link converted - RM 45.00",
        time: "2 min ago",
        read: false,
    },
    {
        id: "2",
        type: "content",
        title: "Post Published",
        message: "Your TikTok video is now live",
        time: "15 min ago",
        read: false,
    },
    {
        id: "3",
        type: "system",
        title: "Weekly Report Ready",
        message: "Your performance report for this week is ready",
        time: "1 hour ago",
        read: true,
    },
    {
        id: "4",
        type: "alert",
        title: "Trending Content",
        message: "Air Fryer Ayam Goreng is going viral! 🔥",
        time: "3 hours ago",
        read: true,
    },
];

const typeConfig = {
    sale: {
        icon: "DollarSign" as keyof typeof Icons,
        bg: "bg-green-500/20",
        iconColor: "text-green-400",
    },
    content: {
        icon: "Content" as keyof typeof Icons,
        bg: "bg-blue-500/20",
        iconColor: "text-blue-400",
    },
    system: {
        icon: "Settings" as keyof typeof Icons,
        bg: "bg-purple-500/20",
        iconColor: "text-purple-400",
    },
    alert: {
        icon: "Zap" as keyof typeof Icons,
        bg: "bg-orange-500/20",
        iconColor: "text-orange-400",
    },
};

export function NotificationCenter() {
    const [isOpen, setIsOpen] = useState(false);
    const [notifications, setNotifications] = useState(mockNotifications);
    const ref = useRef<HTMLDivElement>(null);

    const unreadCount = notifications.filter((n) => !n.read).length;

    // Close on outside click
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const markAsRead = (id: string) => {
        setNotifications((prev) =>
            prev.map((n) => (n.id === id ? { ...n, read: true } : n))
        );
    };

    const markAllAsRead = () => {
        setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    };

    return (
        <div ref={ref} className="relative">
            {/* Trigger Button */}
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center hover:bg-white/10 transition relative"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                title="Notifications"
            >
                <Icons.Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                    <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-1 -right-1 w-5 h-5 bg-orange-500 rounded-full text-xs flex items-center justify-center font-medium"
                    >
                        {unreadCount}
                    </motion.span>
                )}
            </motion.button>

            {/* Dropdown */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute right-0 top-12 w-80 glass-card border border-white/10 shadow-2xl z-50 overflow-hidden"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
                            <h3 className="font-semibold">Notifications</h3>
                            {unreadCount > 0 && (
                                <button
                                    onClick={markAllAsRead}
                                    className="text-xs text-orange-400 hover:text-orange-300 transition"
                                >
                                    Mark all as read
                                </button>
                            )}
                        </div>

                        {/* Notifications List */}
                        <div className="max-h-80 overflow-y-auto">
                            {notifications.map((notification, idx) => {
                                const config = typeConfig[notification.type];
                                const Icon = Icons[config.icon] as React.ElementType;

                                return (
                                    <motion.div
                                        key={notification.id}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.05 }}
                                        onClick={() => markAsRead(notification.id)}
                                        className={`flex items-start gap-3 px-4 py-3 cursor-pointer transition ${notification.read
                                                ? "opacity-60 hover:opacity-80"
                                                : "hover:bg-white/5"
                                            }`}
                                    >
                                        <div className={`w-8 h-8 rounded-lg ${config.bg} flex items-center justify-center shrink-0`}>
                                            {Icon && <Icon className={`w-4 h-4 ${config.iconColor}`} />}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2">
                                                <span className="font-medium text-sm">{notification.title}</span>
                                                {!notification.read && (
                                                    <span className="w-2 h-2 rounded-full bg-orange-500" />
                                                )}
                                            </div>
                                            <p className="text-sm text-white/50 truncate">
                                                {notification.message}
                                            </p>
                                            <span className="text-xs text-white/30">{notification.time}</span>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>

                        {/* Footer */}
                        <div className="px-4 py-2 border-t border-white/5">
                            <button className="w-full text-center text-sm text-orange-400 hover:text-orange-300 transition py-1">
                                View all notifications
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
