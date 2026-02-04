"use client";

import { useState } from "react";
import Link from "next/link";
import { Icons } from "@/components/ui/Icons";

const sidebarItems = [
    { icon: Icons.Dashboard, label: "Dashboard", href: "/dashboard" },
    { icon: Icons.Content, label: "Content", href: "/content" },
    { icon: Icons.Affiliate, label: "Affiliates", href: "/affiliates" },
    { icon: Icons.Calendar, label: "Calendar", href: "/calendar" },
    { icon: Icons.Users, label: "Audience", href: "/audience" },
    { icon: Icons.Research, label: "Research", href: "/research" },
    { icon: Icons.Settings, label: "Settings", href: "/settings", active: true },
];

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState("general");
    const [darkMode, setDarkMode] = useState(true);
    const [notifications, setNotifications] = useState({
        email: true,
        push: true,
        weekly: true,
    });

    const tabs = [
        { id: "general", label: "General", icon: Icons.Globe },
        { id: "notifications", label: "Notifications", icon: Icons.Bell },
        { id: "security", label: "Security", icon: Icons.Shield },
        { id: "integrations", label: "Integrations", icon: Icons.Zap },
        { id: "appearance", label: "Appearance", icon: Icons.Palette },
    ];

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
                        <h1 className="text-xl font-bold">Settings</h1>
                        <p className="text-sm text-white/50">Manage your account and preferences</p>
                    </div>

                    <button className="btn-shimmer flex items-center gap-2">
                        <Icons.Save className="w-4 h-4" />
                        Save Changes
                    </button>
                </header>

                <div className="p-6">
                    <div className="flex gap-6">
                        {/* Settings Tabs */}
                        <div className="w-64 space-y-1">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${activeTab === tab.id
                                            ? 'bg-orange-500/20 text-orange-400'
                                            : 'hover:bg-white/5'
                                        }`}
                                >
                                    <tab.icon className="w-5 h-5" />
                                    <span>{tab.label}</span>
                                </button>
                            ))}
                        </div>

                        {/* Settings Content */}
                        <div className="flex-1 glass-card p-6">
                            {activeTab === "general" && (
                                <div className="space-y-6">
                                    <h2 className="text-lg font-bold">General Settings</h2>

                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm text-white/60 mb-2">Display Name</label>
                                            <input
                                                type="text"
                                                defaultValue="Admin"
                                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-orange-500/50"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm text-white/60 mb-2">Email</label>
                                            <input
                                                type="email"
                                                defaultValue="admin@thefamousmarket.com"
                                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-orange-500/50"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm text-white/60 mb-2">Timezone</label>
                                            <select className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-orange-500/50">
                                                <option>Asia/Kuala_Lumpur (GMT+8)</option>
                                                <option>Asia/Singapore (GMT+8)</option>
                                                <option>UTC</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === "notifications" && (
                                <div className="space-y-6">
                                    <h2 className="text-lg font-bold">Notification Preferences</h2>

                                    <div className="space-y-4">
                                        {[
                                            { key: "email", label: "Email Notifications", desc: "Receive updates via email" },
                                            { key: "push", label: "Push Notifications", desc: "Get instant alerts on your device" },
                                            { key: "weekly", label: "Weekly Digest", desc: "Summary of your weekly performance" },
                                        ].map((item) => (
                                            <div key={item.key} className="flex items-center justify-between p-4 rounded-lg bg-white/[0.02]">
                                                <div>
                                                    <div className="font-medium">{item.label}</div>
                                                    <div className="text-sm text-white/50">{item.desc}</div>
                                                </div>
                                                <button
                                                    onClick={() => setNotifications(prev => ({
                                                        ...prev,
                                                        [item.key]: !prev[item.key as keyof typeof prev]
                                                    }))}
                                                    className={`w-12 h-6 rounded-full transition ${notifications[item.key as keyof typeof notifications]
                                                            ? 'bg-orange-500'
                                                            : 'bg-white/20'
                                                        }`}
                                                >
                                                    <div className={`w-5 h-5 rounded-full bg-white transition transform ${notifications[item.key as keyof typeof notifications]
                                                            ? 'translate-x-6'
                                                            : 'translate-x-0.5'
                                                        }`} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {activeTab === "security" && (
                                <div className="space-y-6">
                                    <h2 className="text-lg font-bold">Security Settings</h2>

                                    <div className="space-y-4">
                                        <div className="p-4 rounded-lg bg-white/[0.02]">
                                            <div className="flex items-center gap-3 mb-3">
                                                <Icons.Key className="w-5 h-5 text-orange-400" />
                                                <span className="font-medium">Password</span>
                                            </div>
                                            <button className="px-4 py-2 rounded-lg border border-white/10 hover:bg-white/5 transition">
                                                Change Password
                                            </button>
                                        </div>

                                        <div className="p-4 rounded-lg bg-white/[0.02]">
                                            <div className="flex items-center gap-3 mb-3">
                                                <Icons.Shield className="w-5 h-5 text-green-400" />
                                                <span className="font-medium">Two-Factor Authentication</span>
                                            </div>
                                            <div className="text-sm text-white/50 mb-3">Add an extra layer of security</div>
                                            <button className="px-4 py-2 rounded-lg bg-green-500/20 text-green-400 hover:bg-green-500/30 transition">
                                                Enable 2FA
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === "integrations" && (
                                <div className="space-y-6">
                                    <h2 className="text-lg font-bold">Integrations</h2>

                                    <div className="space-y-4">
                                        {[
                                            { name: "Shopee Affiliate", status: "Connected", color: "green" },
                                            { name: "TikTok Shop", status: "Connected", color: "green" },
                                            { name: "Lazada Affiliate", status: "Not Connected", color: "yellow" },
                                            { name: "Apify Scraper", status: "Not Connected", color: "yellow" },
                                        ].map((item) => (
                                            <div key={item.name} className="flex items-center justify-between p-4 rounded-lg bg-white/[0.02]">
                                                <div className="flex items-center gap-3">
                                                    <Icons.Database className="w-5 h-5" />
                                                    <span>{item.name}</span>
                                                </div>
                                                <span className={`px-3 py-1 rounded-full text-xs ${item.color === 'green'
                                                        ? 'bg-green-500/20 text-green-400'
                                                        : 'bg-yellow-500/20 text-yellow-400'
                                                    }`}>
                                                    {item.status}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {activeTab === "appearance" && (
                                <div className="space-y-6">
                                    <h2 className="text-lg font-bold">Appearance</h2>

                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between p-4 rounded-lg bg-white/[0.02]">
                                            <div className="flex items-center gap-3">
                                                {darkMode ? <Icons.Moon className="w-5 h-5" /> : <Icons.Sun className="w-5 h-5" />}
                                                <span>Dark Mode</span>
                                            </div>
                                            <button
                                                onClick={() => setDarkMode(!darkMode)}
                                                className={`w-12 h-6 rounded-full transition ${darkMode ? 'bg-orange-500' : 'bg-white/20'
                                                    }`}
                                            >
                                                <div className={`w-5 h-5 rounded-full bg-white transition transform ${darkMode ? 'translate-x-6' : 'translate-x-0.5'
                                                    }`} />
                                            </button>
                                        </div>

                                        <div>
                                            <label className="block text-sm text-white/60 mb-2">Accent Color</label>
                                            <div className="flex gap-2">
                                                {['orange', 'blue', 'green', 'purple', 'pink'].map((color) => (
                                                    <button
                                                        key={color}
                                                        className={`w-8 h-8 rounded-full bg-${color}-500 ${color === 'orange' ? 'ring-2 ring-white' : ''
                                                            }`}
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}