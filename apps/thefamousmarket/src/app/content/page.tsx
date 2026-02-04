"use client";

import { useState } from "react";
import Link from "next/link";
import { Icons } from "@/components/ui/Icons";

const sidebarItems = [
    { icon: Icons.Dashboard, label: "Dashboard", href: "/dashboard" },
    { icon: Icons.Content, label: "Content", href: "/content", active: true },
    { icon: Icons.Affiliate, label: "Affiliates", href: "/affiliates" },
    { icon: Icons.Calendar, label: "Calendar", href: "/calendar" },
    { icon: Icons.Users, label: "Audience", href: "/audience" },
    { icon: Icons.Research, label: "Research", href: "/research" },
    { icon: Icons.Settings, label: "Settings", href: "/settings" },
];

const contentItems = [
    {
        id: 1,
        title: "Sambal Nyet Hack - Rahsia Rasa Pedas!",
        platform: "TikTok",
        status: "published",
        views: "125.0K",
        likes: "15.2K",
        comments: "892",
        shares: "2.1K",
        engagement: "14.5%",
        thumbnail: "🌶️",
        publishedAt: "2 hours ago",
        affiliateLinks: 3,
    },
    {
        id: 2,
        title: "Best Nasi Lemak KL 2026 - Hidden Gems!",
        platform: "Instagram",
        status: "published",
        views: "89.0K",
        likes: "8.7K",
        comments: "456",
        shares: "1.2K",
        engagement: "11.7%",
        thumbnail: "🍚",
        publishedAt: "5 hours ago",
        affiliateLinks: 2,
    },
    {
        id: 3,
        title: "Ramadan Food Guide 2026 - Menu Sahur & Berbuka",
        platform: "TikTok",
        status: "scheduled",
        views: "-",
        likes: "-",
        comments: "-",
        shares: "-",
        engagement: "-",
        thumbnail: "🌙",
        publishedAt: "Tomorrow 8 AM",
        affiliateLinks: 5,
    },
    {
        id: 4,
        title: "Hidden Gem Penang - Mee Goreng Mamak Terbaik",
        platform: "YouTube",
        status: "draft",
        views: "-",
        likes: "-",
        comments: "-",
        shares: "-",
        engagement: "-",
        thumbnail: "🍜",
        publishedAt: "Draft",
        affiliateLinks: 0,
    },
    {
        id: 5,
        title: "Air Fryer Ayam Goreng - Crispy Gila!",
        platform: "TikTok",
        status: "published",
        views: "234.5K",
        likes: "28.9K",
        comments: "1.2K",
        shares: "4.5K",
        engagement: "14.8%",
        thumbnail: "🍗",
        publishedAt: "Yesterday",
        affiliateLinks: 1,
    },
    {
        id: 6,
        title: "Resepi Rendang Tok - Warisan Keluarga",
        platform: "Instagram",
        status: "published",
        views: "156.7K",
        likes: "19.2K",
        comments: "2.3K",
        shares: "3.8K",
        engagement: "16.2%",
        thumbnail: "🥘",
        publishedAt: "2 days ago",
        affiliateLinks: 2,
    },
];

const platformColors: Record<string, string> = {
    TikTok: "bg-pink-500/20 text-pink-400",
    Instagram: "bg-purple-500/20 text-purple-400",
    YouTube: "bg-red-500/20 text-red-400",
    Twitter: "bg-blue-500/20 text-blue-400",
};

const statusConfig: Record<string, { class: string; icon: keyof typeof Icons }> = {
    published: { class: "badge-success", icon: "CheckCircle" },
    scheduled: { class: "badge-warning", icon: "Clock" },
    draft: { class: "badge-info", icon: "Edit" },
    processing: { class: "badge-purple", icon: "Loader2" },
};

export default function ContentPage() {
    const [selectedContent, setSelectedContent] = useState<number[]>([]);
    const [filterPlatform, setFilterPlatform] = useState("all");
    const [filterStatus, setFilterStatus] = useState("all");

    const filteredContent = contentItems.filter(item => {
        if (filterPlatform !== "all" && item.platform !== filterPlatform) return false;
        if (filterStatus !== "all" && item.status !== filterStatus) return false;
        return true;
    });

    const toggleSelect = (id: number) => {
        setSelectedContent(prev =>
            prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
        );
    };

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
                        <h1 className="text-xl font-bold">Content Library</h1>
                        <p className="text-sm text-white/50">Manage your F&B content across platforms</p>
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="btn-shimmer flex items-center gap-2">
                            <Icons.Plus className="w-4 h-4" />
                            New Content
                        </button>
                    </div>
                </header>

                <div className="p-6 space-y-6">
                    {/* Stats Row */}
                    <div className="grid grid-cols-4 gap-4">
                        <div className="stat-card">
                            <div className="stat-value">12</div>
                            <div className="text-sm text-white/50">Total Posts</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-value text-green-500">8</div>
                            <div className="text-sm text-white/50">Published</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-value text-yellow-500">2</div>
                            <div className="text-sm text-white/50">Scheduled</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-value text-blue-500">2</div>
                            <div className="text-sm text-white/50">Drafts</div>
                        </div>
                    </div>

                    {/* Filters */}
                    <div className="glass-card p-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2">
                                    <Icons.Filter className="w-4 h-4 text-white/50" />
                                    <span className="text-sm text-white/50">Filter:</span>
                                </div>

                                <select
                                    value={filterPlatform}
                                    onChange={(e) => setFilterPlatform(e.target.value)}
                                    className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-orange-500/50"
                                >
                                    <option value="all">All Platforms</option>
                                    <option value="TikTok">TikTok</option>
                                    <option value="Instagram">Instagram</option>
                                    <option value="YouTube">YouTube</option>
                                </select>

                                <select
                                    value={filterStatus}
                                    onChange={(e) => setFilterStatus(e.target.value)}
                                    className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-orange-500/50"
                                >
                                    <option value="all">All Status</option>
                                    <option value="published">Published</option>
                                    <option value="scheduled">Scheduled</option>
                                    <option value="draft">Draft</option>
                                </select>
                            </div>

                            {selectedContent.length > 0 && (
                                <div className="flex items-center gap-2">
                                    <span className="text-sm text-white/50">{selectedContent.length} selected</span>
                                    <button className="btn-glass text-sm py-1">
                                        <Icons.Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Content Grid */}
                    <div className="grid gap-4">
                        {filteredContent.map((item) => {
                            const StatusIcon = Icons[statusConfig[item.status].icon];
                            return (
                                <div
                                    key={item.id}
                                    className={`glass-card p-4 hover:border-orange-500/30 transition cursor-pointer ${selectedContent.includes(item.id) ? 'border-orange-500/50 bg-orange-500/5' : ''
                                        }`}
                                    onClick={() => toggleSelect(item.id)}
                                >
                                    <div className="flex items-center gap-4">
                                        {/* Thumbnail */}
                                        <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-orange-500/20 to-purple-500/20 flex items-center justify-center text-3xl shrink-0">
                                            {item.thumbnail}
                                        </div>

                                        {/* Content Info */}
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1">
                                                <h3 className="font-bold truncate">{item.title}</h3>
                                                <span className={`badge ${statusConfig[item.status].class}`}>
                                                    <StatusIcon className="w-3 h-3 mr-1" />
                                                    {item.status}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-3 text-sm text-white/50">
                                                <span className={`px-2 py-0.5 rounded ${platformColors[item.platform]}`}>
                                                    {item.platform}
                                                </span>
                                                <span>{item.publishedAt}</span>
                                                {item.affiliateLinks > 0 && (
                                                    <span className="text-orange-500">{item.affiliateLinks} affiliate links</span>
                                                )}
                                            </div>
                                        </div>

                                        {/* Stats */}
                                        {item.status === "published" && (
                                            <div className="flex items-center gap-6 text-sm">
                                                <div className="text-center">
                                                    <div className="flex items-center gap-1 text-white/50">
                                                        <Icons.Eye className="w-4 h-4" />
                                                    </div>
                                                    <div className="font-bold">{item.views}</div>
                                                </div>
                                                <div className="text-center">
                                                    <div className="flex items-center gap-1 text-white/50">
                                                        <Icons.Heart className="w-4 h-4" />
                                                    </div>
                                                    <div className="font-bold">{item.likes}</div>
                                                </div>
                                                <div className="text-center">
                                                    <div className="flex items-center gap-1 text-white/50">
                                                        <Icons.MessageCircle className="w-4 h-4" />
                                                    </div>
                                                    <div className="font-bold">{item.comments}</div>
                                                </div>
                                                <div className="text-center">
                                                    <div className="flex items-center gap-1 text-white/50">
                                                        <Icons.Share2 className="w-4 h-4" />
                                                    </div>
                                                    <div className="font-bold">{item.shares}</div>
                                                </div>
                                                <div className="text-center">
                                                    <div className="text-xs text-white/30">Engagement</div>
                                                    <div className="font-bold text-green-500">{item.engagement}</div>
                                                </div>
                                            </div>
                                        )}

                                        {/* Actions */}
                                        <div className="flex items-center gap-2">
                                            <button
                                                className="p-2 rounded-lg hover:bg-white/10 transition"
                                                onClick={(e) => { e.stopPropagation(); }}
                                            >
                                                <Icons.ExternalLink className="w-4 h-4" />
                                            </button>
                                            <button
                                                className="p-2 rounded-lg hover:bg-white/10 transition"
                                                onClick={(e) => { e.stopPropagation(); }}
                                            >
                                                <Icons.Copy className="w-4 h-4" />
                                            </button>
                                            <button
                                                className="p-2 rounded-lg hover:bg-white/10 transition"
                                                onClick={(e) => { e.stopPropagation(); }}
                                            >
                                                <Icons.MoreVertical className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </main>
        </div>
    );
}