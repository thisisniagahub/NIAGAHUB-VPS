"use client";

import React from 'react';
import { Icons } from '@/components/ui/Icons';
import { motion } from 'framer-motion';

interface StatProps {
    label: string;
    value: string;
    change: string;
    trend: 'up' | 'down';
    icon: keyof typeof Icons;
    color: 'orange' | 'purple' | 'blue' | 'green';
    delay?: number;
}

const colorClasses = {
    orange: "text-orange-500 bg-orange-500/10",
    purple: "text-purple-500 bg-purple-500/10",
    blue: "text-blue-500 bg-blue-500/10",
    green: "text-green-500 bg-green-500/10",
};

const borderGlowClasses = {
    orange: "group-hover:shadow-[0_0_30px_rgba(249,115,22,0.2)]",
    purple: "group-hover:shadow-[0_0_30px_rgba(168,85,247,0.2)]",
    blue: "group-hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]",
    green: "group-hover:shadow-[0_0_30px_rgba(34,197,94,0.2)]",
};

export function StatsCard({ label, value, change, trend, icon, color, delay = 0 }: StatProps) {
    const IconComponent = Icons[icon] as React.ElementType;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
                duration: 0.5,
                delay: delay * 0.1,
                ease: [0.22, 1, 0.36, 1]
            }}
            whileHover={{
                y: -4,
                transition: { duration: 0.2 }
            }}
            className={`stat-card group transition-shadow duration-300 ${borderGlowClasses[color]}`}
        >
            <div className="flex items-center justify-between mb-4">
                <motion.div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center ${colorClasses[color]}`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                    {IconComponent && <IconComponent className="w-5 h-5" />}
                </motion.div>
                <motion.div
                    className={`flex items-center gap-1 text-sm ${trend === 'up' ? 'text-green-500' : 'text-red-500'}`}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: delay * 0.1 + 0.3 }}
                >
                    {trend === 'up' ? <Icons.TrendingUp className="w-4 h-4" /> : <Icons.TrendingDown className="w-4 h-4" />}
                    {change}
                </motion.div>
            </div>
            <motion.div
                className="stat-value"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                    delay: delay * 0.1 + 0.2,
                    type: "spring",
                    stiffness: 200,
                    damping: 15
                }}
            >
                {value}
            </motion.div>
            <div className="text-sm text-white/50">{label}</div>

            {/* Animated border beam effect */}
            <div className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute inset-0 border border-white/10 rounded-xl" />
                <motion.div
                    className="absolute top-0 left-0 w-20 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
                    animate={{
                        x: ["-100%", "400%"],
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                />
            </div>
        </motion.div>
    );
}