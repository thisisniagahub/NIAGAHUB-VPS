"use client";

import { useState } from "react";
import Link from "next/link";
import { Icons } from "@/components/ui/Icons";

const sidebarItems = [
    { icon: Icons.Dashboard, label: "Dashboard", href: "/dashboard" },
    { icon: Icons.Content, label: "Content", href: "/content" },
    { icon: Icons.Affiliate, label: "Affiliates", href: "/affiliates" },
    { icon: Icons.Calendar, label: "Calendar", href: "/calendar" },
    { icon: Icons.Users, label: "Audience", href: "/audience", active: true },
    { icon: Icons.Research, label: "Research", href: "/research" },
    { icon: Icons.Settings, label: "Settings", href: "/settings" },
];

const audienceStats = [
    { label: "Total Followers", value: "54.2K", change: "+2.1K", icon: "Users" as const, color: "blue" },
    { label: "Engagement Rate", value: "12.5%", change: "+1.2%", icon: "Heart" as const, color: "pink" },
    { label: "Avg. Comments", value: "892", change: "+156", icon: "MessageCircle" as const, color: "purple" },
    { label: "New This Week", value: "2,340", change: "+18%", icon: "UserPlus" as const, color: "green" },
];

const demographics = {
    gender: [
        { label: "Female", value: 62 },
        { label: "Male", value: 35 },
        { label: "Other", value: 3 },
    ],
    age: [
        { label: "18-24", value: 28 },
        { label: "25-34", value: 42 },
        { label: "35-44", value: 18 },
        { label: "45+", value: 12 },
    ],
    location: [
        { label: "Kuala Lumpur", value: 35 },
        { label: "Selangor", value: 22 },
        { label: "Johor", value: 12 },
        { label: "Penang", value: 8 },
        { label: "Others", value: 23 },
    ],
};

const topFollowers = [
    { name: "Ahmad Foodie", handle: "@ahmadfoodie", followers: "125K", engaged: true },
    { name: "Makan Sedap", handle: "@makansedap", followers: "89K", engaged: true },
    { name: "Recipe Queen", handle: "@recipequeen", followers: "67K", engaged: false },
    { name: "KL Food Hunt", handle: "@klfoodhunt", followers: "45K", engaged: true },
    { name: "Penang Laksa", handle: "@penanglaksa", followers: "32K", engaged: false },
];

export default function AudiencePage() {
    const [timeRange, setTimeRange] = useState("7d");

    return (
        <div className="aurora-bg min-h-screen flex">
            {/* Sidebar */}
            <aside className="sidebar w-64 fixed inset-y-0 left-0 z-40 flex flex-col">
                <div className="p-6">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center">
                            <Icons.ChefHat className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-bold text-lg">TheFamousMarket</span>
                    </Link>
                </div>

                <nav className="flex-1 px-4 space-y-1">
                    {sidebarItems.map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            className={`nav-item ${item.active ? 'active' : ''}`}
                        >
                            <item.icon className="w-5 h-5" />
                            <span>{item.label}</span>
                        </Link>
                    ))}
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 md:ml-64">
                {/* Header */}
                <header className="glass sticky top-0 z-30 px-6 h-16 flex items-center justify-between border-b border-white/5">
                    <div>
                        <h1 className="text-xl font-bold">Audience Insights</h1>
                        <p className="text-sm text-white/50">Understand your followers and engagement</p>
                    </div>

                    <div className="flex items-center gap-2">
                        {["7d", "30d", "90d"].map((range) => (
                            <button
                                key={range}
                                onClick={() => setTimeRange(range)}
                                className={`px-3 py-1.5 rounded-lg text-sm transition ${timeRange === range
                                        ? 'bg-orange-500/20 text-orange-400'
                                        : 'bg-white/5 hover:bg-white/10'
                                    }`}
                            >
                                {range === "7d" ? "7 Days" : range === "30d" ? "30 Days" : "90 Days"}
                            </button>
                        ))}
                    </div>
                </header>

                <div className="p-6 space-y-6">
                    {/* Stats Row */}
                    <div className="grid grid-cols-4 gap-4">
                        {audienceStats.map((stat) => {
                            const IconComp = Icons[stat.icon];
                            return (
                                <div key={stat.label} className="stat-card">
                                    <div className="flex items-center gap-2 mb-2">
                                        <IconComp className={`w-5 h-5 text-${stat.color}-500`} />
                                        <span className="text-sm text-white/50">{stat.label}</span>
                                    </div>
                                    <div className="stat-value">{stat.value}</div>
                                    <div className="text-sm text-green-500">{stat.change} this week</div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Demographics */}
                    <div className="grid grid-cols-3 gap-6">
                        {/* Gender */}
                        <div className="glass-card p-6">
                            <h3 className="font-bold mb-4 flex items-center gap-2">
                                <Icons.Target className="w-5 h-5 text-pink-400" />
                                Gender
                            </h3>
                            <div className="space-y-3">
                                {demographics.gender.map((item) => (
                                    <div key={item.label}>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span>{item.label}</span>
                                            <span className="text-white/50">{item.value}%</span>
                                        </div>
                                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-gradient-to-r from-pink-500 to-purple-500 rounded-full"
                                                style={{ width: `${item.value}%` }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Age */}
                        <div className="glass-card p-6">
                            <h3 className="font-bold mb-4 flex items-center gap-2">
                                <Icons.Clock className="w-5 h-5 text-blue-400" />
                                Age Range
                            </h3>
                            <div className="space-y-3">
                                {demographics.age.map((item) => (
                                    <div key={item.label}>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span>{item.label}</span>
                                            <span className="text-white/50">{item.value}%</span>
                                        </div>
                                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"
                                                style={{ width: `${item.value}%` }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Location */}
                        <div className="glass-card p-6">
                            <h3 className="font-bold mb-4 flex items-center gap-2">
                                <Icons.MapPin className="w-5 h-5 text-orange-400" />
                                Top Locations
                            </h3>
                            <div className="space-y-3">
                                {demographics.location.map((item) => (
                                    <div key={item.label}>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span>{item.label}</span>
                                            <span className="text-white/50">{item.value}%</span>
                                        </div>
                                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full"
                                                style={{ width: `${item.value}%` }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Top Engaged Followers */}
                    <div className="glass-card p-6">
                        <h3 className="font-bold mb-4 flex items-center gap-2">
                            <Icons.TrendingUp className="w-5 h-5 text-green-400" />
                            Top Engaged Followers
                        </h3>
                        <div className="space-y-3">
                            {topFollowers.map((follower, i) => (
                                <div
                                    key={follower.handle}
                                    className="flex items-center gap-4 p-3 rounded-lg bg-white/[0.02] hover:bg-white/[0.05] transition"
                                >
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center font-bold text-sm">
                                        {i + 1}
                                    </div>
                                    <div className="flex-1">
                                        <div className="font-medium">{follower.name}</div>
                                        <div className="text-sm text-white/50">{follower.handle}</div>
                                    </div>
                                    <div className="text-right">
                                        <div className="font-medium">{follower.followers}</div>
                                        <div className="text-xs text-white/50">followers</div>
                                    </div>
                                    <span className={`px-2 py-1 rounded text-xs ${follower.engaged
                                            ? 'bg-green-500/20 text-green-400'
                                            : 'bg-white/10 text-white/50'
                                        }`}>
                                        {follower.engaged ? 'Active' : 'Passive'}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Growth Chart Placeholder */}
                    <div className="glass-card p-6">
                        <h3 className="font-bold mb-4 flex items-center gap-2">
                            <Icons.BarChart2 className="w-5 h-5 text-purple-400" />
                            Follower Growth
                        </h3>
                        <div className="h-64 flex items-center justify-center text-white/30">
                            <div className="text-center">
                                <Icons.BarChart2 className="w-12 h-12 mx-auto mb-2" />
                                <p>Growth chart coming soon</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}