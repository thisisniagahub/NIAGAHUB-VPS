"use client";

import { useState, useEffect, useRef } from "react";

interface Activity {
    id: string;
    type: "sale" | "click" | "signup" | "content";
    message: string;
    time: string;
    amount?: string;
}

const activities: Activity[] = [
    {
        id: "1",
        type: "sale",
        message: "New affiliate sale from Shopee",
        time: "Just now",
        amount: "RM 45.00",
    },
    {
        id: "2",
        type: "click",
        message: "Link clicked 245 times today",
        time: "2 min ago",
    },
    {
        id: "3",
        type: "signup",
        message: "New user registered via referral",
        time: "5 min ago",
    },
    {
        id: "4",
        type: "content",
        message: "Post scheduled for tomorrow 9AM",
        time: "12 min ago",
    },
    {
        id: "5",
        type: "sale",
        message: "Commission earned from TikTok",
        time: "25 min ago",
        amount: "RM 128.50",
    },
    {
        id: "6",
        type: "click",
        message: "Viral post gaining traction",
        time: "1 hour ago",
    },
];

const typeConfig = {
    sale: {
        icon: "💰",
        bg: "bg-green-500/10",
        border: "border-green-500/20",
        text: "text-green-400",
    },
    click: {
        icon: "🔗",
        bg: "bg-blue-500/10",
        border: "border-blue-500/20",
        text: "text-blue-400",
    },
    signup: {
        icon: "👤",
        bg: "bg-purple-500/10",
        border: "border-purple-500/20",
        text: "text-purple-400",
    },
    content: {
        icon: "📝",
        bg: "bg-orange-500/10",
        border: "border-orange-500/20",
        text: "text-orange-400",
    },
};

export function ActivityFeed() {
    const [visibleCount, setVisibleCount] = useState(0);
    const hasAnimated = useRef(false);

    useEffect(() => {
        // Only animate once
        if (hasAnimated.current) return;
        hasAnimated.current = true;

        // Animate activities appearing one by one
        activities.forEach((_, index) => {
            setTimeout(() => {
                setVisibleCount((prev) => Math.min(prev + 1, activities.length));
            }, (index + 1) * 150);
        });
    }, []);

    const visibleActivities = activities.slice(0, visibleCount);

    return (
        <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-lg font-bold text-white">Live Activity</h3>
                    <p className="text-white/50 text-sm">Real-time updates</p>
                </div>
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-green-400 text-sm">Live</span>
                </div>
            </div>

            <div className="space-y-3 max-h-80 overflow-y-auto">
                {visibleActivities.map((activity, index) => {
                    const config = typeConfig[activity.type];
                    return (
                        <div
                            key={`activity-${activity.id}`}
                            className={`flex items-center gap-3 p-3 rounded-lg ${config.bg} border ${config.border} animate-fade-in-up`}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <span className="text-xl">{config.icon}</span>
                            <div className="flex-1 min-w-0">
                                <p className="text-white text-sm truncate">{activity.message}</p>
                                <p className="text-white/40 text-xs">{activity.time}</p>
                            </div>
                            {activity.amount && (
                                <span className={`font-semibold text-sm ${config.text}`}>
                                    {activity.amount}
                                </span>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
