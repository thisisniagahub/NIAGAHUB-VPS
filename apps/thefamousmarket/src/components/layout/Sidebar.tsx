'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Icons } from '@/components/ui/Icons';
import { NotificationCenter } from '@/components/ui/NotificationCenter';

const sidebarItems = [
    { icon: Icons.Dashboard, label: "Dashboard", href: "/dashboard" },
    { icon: Icons.Content, label: "Content", href: "/content" },
    { icon: Icons.Affiliate, label: "Affiliates", href: "/affiliates" },
    { icon: Icons.Calendar, label: "Calendar", href: "/calendar" },
    { icon: Icons.Research, label: "Research", href: "/research" },
    { icon: Icons.Users, label: "Audience", href: "/audience" },
    { icon: Icons.ShoppingBag, label: "Stores", href: "/settings/stores" },
    { icon: Icons.FileText, label: "Company Intel", href: "/admin/company" },
    { icon: Icons.Settings, label: "Settings", href: "/settings" },
];

export function Sidebar() {
    const pathname = usePathname();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <aside className={`sidebar w-64 fixed inset-y-0 left-0 z-40 flex flex-col ${sidebarOpen ? 'open' : ''}`}>
            {/* Logo */}
            <div className="p-6">
                <Link href="/" className="flex items-center gap-3 group">
                    <motion.div
                        className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/20"
                        whileHover={{ scale: 1.05, rotate: 5 }}
                        transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    >
                        <Icons.Logo className="w-5 h-5 text-white" />
                    </motion.div>
                    <div className="flex flex-col">
                        <span className="font-bold text-lg tracking-tight">TheFMSMKT</span>
                        <span className="text-[10px] text-white/40 uppercase tracking-widest">F&B Creator Hub</span>
                    </div>
                </Link>
            </div>

            {/* Commands hint */}
            <div className="px-4 mb-4">
                <motion.button
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-white/5 border border-white/5 text-sm text-white/40 hover:bg-white/10 hover:text-white/60 transition"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                >
                    <div className="flex items-center gap-2">
                        <Icons.Search className="w-4 h-4" />
                        <span>Search...</span>
                    </div>
                    <kbd className="px-1.5 py-0.5 text-xs bg-white/5 rounded border border-white/10">⌘K</kbd>
                </motion.button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 space-y-1">
                {sidebarItems.map((item, idx) => {
                    const isActive = pathname === item.href;
                    return (
                        <motion.div
                            key={item.label}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.05 }}
                        >
                            <Link
                                href={item.href}
                                className={`nav-item group relative ${isActive ? 'active' : ''}`}
                            >
                                <motion.span
                                    whileHover={{ scale: 1.1 }}
                                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                                >
                                    <item.icon className="w-5 h-5" />
                                </motion.span>
                                <span>{item.label}</span>
                                {isActive && (
                                    <motion.div
                                        layoutId="activeIndicator"
                                        className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-orange-500 rounded-r-full"
                                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                                    />
                                )}
                            </Link>
                        </motion.div>
                    );
                })}
            </nav>

            {/* Notification Center */}
            <div className="px-4 py-3 border-t border-white/5">
                <div className="flex items-center justify-between">
                    <span className="text-xs text-white/40">Notifications</span>
                    <NotificationCenter />
                </div>
            </div>

            {/* Upgrade CTA */}
            <div className="p-4">
                <motion.div
                    className="glass-card p-4 text-center relative overflow-hidden group"
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                    {/* Animated background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />

                    <div className="relative">
                        <motion.div
                            className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-500/20 to-orange-600/20 flex items-center justify-center mx-auto mb-3"
                            animate={{ rotate: [0, 5, -5, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <Icons.Zap className="w-6 h-6 text-orange-500" />
                        </motion.div>
                        <div className="text-sm font-semibold mb-1">Upgrade to Pro</div>
                        <div className="text-xs text-white/50 mb-3">Unlock AI Research Agent</div>
                        <button className="btn-shimmer text-xs w-full py-2.5 font-medium">
                            Upgrade Now
                        </button>
                    </div>
                </motion.div>
            </div>
        </aside>
    );
}
