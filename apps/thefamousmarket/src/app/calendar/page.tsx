"use client";

import { useState } from "react";
import Link from "next/link";
import { Icons } from "@/components/ui/Icons";

const sidebarItems = [
    { icon: Icons.Dashboard, label: "Dashboard", href: "/dashboard" },
    { icon: Icons.Content, label: "Content", href: "/content" },
    { icon: Icons.Affiliate, label: "Affiliates", href: "/affiliates" },
    { icon: Icons.Calendar, label: "Calendar", href: "/calendar", active: true },
    { icon: Icons.Users, label: "Audience", href: "/audience" },
    { icon: Icons.Research, label: "Research", href: "/research" },
    { icon: Icons.Settings, label: "Settings", href: "/settings" },
];

const scheduledContent = [
    { day: 3, title: "Ramadan Menu Preview", platform: "TikTok", time: "8:00 AM", color: "pink" },
    { day: 5, title: "Sahur Quick Recipe", platform: "Instagram", time: "4:30 AM", color: "purple" },
    { day: 7, title: "Best Bazaar Ramadan", platform: "TikTok", time: "6:00 PM", color: "pink" },
    { day: 10, title: "Berbuka Compilation", platform: "YouTube", time: "5:00 PM", color: "red" },
    { day: 12, title: "Air Katira Recipe", platform: "TikTok", time: "4:00 PM", color: "pink" },
    { day: 15, title: "Mid-Ramadan Special", platform: "Instagram", time: "7:00 PM", color: "purple" },
    { day: 18, title: "Moreh Menu Ideas", platform: "TikTok", time: "9:00 PM", color: "pink" },
    { day: 20, title: "Raya Prep Tips", platform: "YouTube", time: "2:00 PM", color: "red" },
    { day: 22, title: "Kuih Raya Marathon", platform: "TikTok", time: "10:00 AM", color: "pink" },
    { day: 25, title: "Rendang Tutorial", platform: "Instagram", time: "3:00 PM", color: "purple" },
    { day: 28, title: "Last Week Ramadan", platform: "TikTok", time: "7:00 PM", color: "pink" },
];

const platformIcons: Record<string, keyof typeof Icons> = {
    TikTok: "Play", // Using Play as TikTok proxy for now if specific icon missing
    Instagram: "Instagram",
    YouTube: "Youtube",
    Twitter: "Twitter",
};

export default function CalendarPage() {
    const [currentMonth, setCurrentMonth] = useState(2); // March (Ramadan 2026)
    const [currentYear, setCurrentYear] = useState(2026);

    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();

    const prevMonth = () => {
        if (currentMonth === 0) {
            setCurrentMonth(11);
            setCurrentYear(currentYear - 1);
        } else {
            setCurrentMonth(currentMonth - 1);
        }
    };

    const nextMonth = () => {
        if (currentMonth === 11) {
            setCurrentMonth(0);
            setCurrentYear(currentYear + 1);
        } else {
            setCurrentMonth(currentMonth + 1);
        }
    };

    const days = [];
    for (let i = 0; i < firstDayOfMonth; i++) {
        days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
        days.push(i);
    }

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
                        <h1 className="text-xl font-bold">Content Calendar</h1>
                        <p className="text-sm text-white/50">Schedule and plan your F&B content</p>
                    </div>

                    <button className="btn-shimmer flex items-center gap-2">
                        <Icons.Plus className="w-4 h-4" />
                        Schedule Post
                    </button>
                </header>

                <div className="p-6 space-y-6">
                    {/* Calendar Header */}
                    <div className="glass-card p-4">
                        <div className="flex items-center justify-between">
                            <button
                                onClick={prevMonth}
                                className="p-2 rounded-lg hover:bg-white/10 transition"
                            >
                                <Icons.ChevronLeft className="w-5 h-5" />
                            </button>

                            <h2 className="text-xl font-bold">
                                {months[currentMonth]} {currentYear}
                                {currentMonth === 2 && currentYear === 2026 && (
                                    <span className="ml-2 badge-orange">🌙 Ramadan</span>
                                )}
                            </h2>

                            <button
                                onClick={nextMonth}
                                className="p-2 rounded-lg hover:bg-white/10 transition"
                            >
                                <Icons.ChevronRight className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                    {/* Calendar Grid */}
                    <div className="glass-card p-4">
                        {/* Day Headers */}
                        <div className="grid grid-cols-7 gap-2 mb-2">
                            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                                <div key={day} className="text-center text-sm text-white/50 py-2">
                                    {day}
                                </div>
                            ))}
                        </div>

                        {/* Calendar Days */}
                        <div className="grid grid-cols-7 gap-2">
                            {days.map((day, index) => {
                                const scheduled = day ? scheduledContent.filter(c => c.day === day) : [];
                                return (
                                    <div
                                        key={index}
                                        className={`min-h-[100px] rounded-lg border transition ${day
                                                ? 'border-white/5 hover:border-orange-500/30 cursor-pointer bg-white/[0.02]'
                                                : 'border-transparent'
                                            }`}
                                    >
                                        {day && (
                                            <div className="p-2">
                                                <div className={`text-sm font-medium mb-2 ${day === new Date().getDate() &&
                                                        currentMonth === new Date().getMonth() &&
                                                        currentYear === new Date().getFullYear()
                                                        ? 'w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center'
                                                        : ''
                                                    }`}>
                                                    {day}
                                                </div>

                                                {scheduled.map((item, i) => {
                                                    const PlatformIcon = Icons[platformIcons[item.platform]];
                                                    return (
                                                        <div
                                                            key={i}
                                                            className={`text-xs p-1.5 rounded mb-1 truncate bg-${item.color}-500/20 text-${item.color}-300 border border-${item.color}-500/20`}
                                                        >
                                                            <div className="flex items-center gap-1">
                                                                <PlatformIcon className="w-3 h-3" />
                                                                <span className="truncate">{item.title}</span>
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Upcoming Posts */}
                    <div className="glass-card p-6">
                        <h3 className="font-bold mb-4">Upcoming Scheduled Posts</h3>
                        <div className="space-y-3">
                            {scheduledContent.slice(0, 5).map((item, i) => {
                                const PlatformIcon = Icons[platformIcons[item.platform]];
                                return (
                                    <div
                                        key={i}
                                        className="flex items-center gap-4 p-3 rounded-lg bg-white/[0.02] hover:bg-white/[0.05] transition"
                                    >
                                        <div className={`w-10 h-10 rounded-lg bg-${item.color}-500/20 flex items-center justify-center`}>
                                            <PlatformIcon className={`w-5 h-5 text-${item.color}-400`} />
                                        </div>
                                        <div className="flex-1">
                                            <div className="font-medium">{item.title}</div>
                                            <div className="text-sm text-white/50">{item.platform}</div>
                                        </div>
                                        <div className="text-right">
                                            <div className="font-medium">March {item.day}</div>
                                            <div className="text-sm text-white/50 flex items-center gap-1">
                                                <Icons.Clock className="w-3 h-3" />
                                                {item.time}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}