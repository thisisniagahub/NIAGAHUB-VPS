"use client";

import { useState } from "react";
import Link from "next/link";
import { Icons } from "@/components/ui/Icons";

const sidebarItems = [
    { icon: Icons.Dashboard, label: "Dashboard", href: "/dashboard" },
    { icon: Icons.Content, label: "Content", href: "/content" },
    { icon: Icons.Affiliate, label: "Affiliates", href: "/affiliates", active: true },
    { icon: Icons.Calendar, label: "Calendar", href: "/calendar" },
    { icon: Icons.Users, label: "Audience", href: "/audience" },
    { icon: Icons.Research, label: "Research", href: "/research" },
    { icon: Icons.Settings, label: "Settings", href: "/settings" },
];

const affiliateLinks = [
    {
        id: 1,
        name: "Sambal Nyet (Khairul Aming)",
        platform: "Shopee",
        code: "sambal-nyet",
        url: "https://shp.ee/sambal-nyet",
        clicks: 12500,
        conversions: 892,
        revenue: 2550,
        conversionRate: 7.1,
        status: "active",
        category: "Food Products",
    },
    {
        id: 2,
        name: "Air Fryer Philips HD9252",
        platform: "Shopee",
        code: "airfryer-philips",
        url: "https://shp.ee/airfryer",
        clicks: 8200,
        conversions: 156,
        revenue: 1920,
        conversionRate: 1.9,
        status: "active",
        category: "Kitchen Appliances",
    },
    {
        id: 3,
        name: "Nescafe Malaysia Pack",
        platform: "TikTok Shop",
        code: "nescafe-pack",
        url: "https://tiktok.com/shop/nescafe",
        clicks: 6800,
        conversions: 420,
        revenue: 840,
        conversionRate: 6.2,
        status: "active",
        category: "Beverages",
    },
    {
        id: 4,
        name: "Milo Kotak Bundle",
        platform: "Shopee",
        code: "milo-bundle",
        url: "https://shp.ee/milo",
        clicks: 5400,
        conversions: 330,
        revenue: 660,
        conversionRate: 6.1,
        status: "active",
        category: "Beverages",
    },
    {
        id: 5,
        name: "Rice Cooker Tefal",
        platform: "Lazada",
        code: "tefal-rc",
        url: "https://lazada.com.my/tefal",
        clicks: 3200,
        conversions: 45,
        revenue: 540,
        conversionRate: 1.4,
        status: "paused",
        category: "Kitchen Appliances",
    },
    {
        id: 6,
        name: "Beras Jasmine ST25",
        platform: "TikTok Shop",
        code: "beras-st25",
        url: "https://tiktok.com/shop/beras",
        clicks: 2100,
        conversions: 189,
        revenue: 378,
        conversionRate: 9.0,
        status: "active",
        category: "Food Products",
    },
];

const platformColors: Record<string, string> = {
    Shopee: "bg-orange-500/20 text-orange-400",
    "TikTok Shop": "bg-pink-500/20 text-pink-400",
    Lazada: "bg-blue-500/20 text-blue-400",
};

export default function AffiliatesPage() {
    const [selectedLinks, setSelectedLinks] = useState<number[]>([]);
    const [showCreateModal, setShowCreateModal] = useState(false);

    const totalClicks = affiliateLinks.reduce((sum, l) => sum + l.clicks, 0);
    const totalRevenue = affiliateLinks.reduce((sum, l) => sum + l.revenue, 0);
    const totalConversions = affiliateLinks.reduce((sum, l) => sum + l.conversions, 0);
    const avgConversionRate = (totalConversions / totalClicks * 100).toFixed(1);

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
                        <h1 className="text-xl font-bold">Affiliate Links</h1>
                        <p className="text-sm text-white/50">Track and manage your affiliate partnerships</p>
                    </div>

                    <button
                        onClick={() => setShowCreateModal(true)}
                        className="btn-shimmer flex items-center gap-2"
                    >
                        <Icons.Plus className="w-4 h-4" />
                        Add Link
                    </button>
                </header>

                <div className="p-6 space-y-6">
                    {/* Stats Row */}
                    <div className="grid grid-cols-4 gap-4">
                        <div className="stat-card">
                            <div className="flex items-center gap-2 mb-2">
                                <Icons.MousePointer className="w-5 h-5 text-blue-500" />
                                <span className="text-sm text-white/50">Total Clicks</span>
                            </div>
                            <div className="stat-value">{totalClicks.toLocaleString()}</div>
                            <div className="text-sm text-green-500">+18.5% vs last week</div>
                        </div>
                        <div className="stat-card">
                            <div className="flex items-center gap-2 mb-2">
                                <Icons.DollarSign className="w-5 h-5 text-green-500" />
                                <span className="text-sm text-white/50">Total Revenue</span>
                            </div>
                            <div className="stat-value text-green-500">RM {totalRevenue.toLocaleString()}</div>
                            <div className="text-sm text-green-500">+32.1% vs last week</div>
                        </div>
                        <div className="stat-card">
                            <div className="flex items-center gap-2 mb-2">
                                <Icons.CheckCircle className="w-5 h-5 text-purple-500" />
                                <span className="text-sm text-white/50">Conversions</span>
                            </div>
                            <div className="stat-value">{totalConversions.toLocaleString()}</div>
                            <div className="text-sm text-green-500">+24.7% vs last week</div>
                        </div>
                        <div className="stat-card">
                            <div className="flex items-center gap-2 mb-2">
                                <Icons.BarChart3 className="w-5 h-5 text-orange-500" />
                                <span className="text-sm text-white/50">Avg. Conversion</span>
                            </div>
                            <div className="stat-value">{avgConversionRate}%</div>
                            <div className="text-sm text-green-500">+1.2% vs last week</div>
                        </div>
                    </div>

                    {/* Links Table */}
                    <div className="glass-card overflow-hidden">
                        <table className="table-premium w-full">
                            <thead>
                                <tr>
                                    <th className="w-8"></th>
                                    <th>Product</th>
                                    <th>Platform</th>
                                    <th>Short Link</th>
                                    <th>Clicks</th>
                                    <th>Conversions</th>
                                    <th>Revenue</th>
                                    <th>Rate</th>
                                    <th>Status</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {affiliateLinks.map((link) => (
                                    <tr key={link.id} className="group">
                                        <td>
                                            <input
                                                type="checkbox"
                                                checked={selectedLinks.includes(link.id)}
                                                onChange={() => {
                                                    setSelectedLinks(prev =>
                                                        prev.includes(link.id) ? prev.filter(x => x !== link.id) : [...prev, link.id]
                                                    );
                                                }}
                                                className="w-4 h-4 rounded border-white/20 bg-white/5"
                                            />
                                        </td>
                                        <td>
                                            <div>
                                                <div className="font-medium">{link.name}</div>
                                                <div className="text-xs text-white/40">{link.category}</div>
                                            </div>
                                        </td>
                                        <td>
                                            <span className={`px-2 py-1 rounded text-xs ${platformColors[link.platform]}`}>
                                                {link.platform}
                                            </span>
                                        </td>
                                        <td>
                                            <div className="flex items-center gap-2">
                                                <code className="text-xs bg-white/5 px-2 py-1 rounded">
                                                    /go/{link.code}
                                                </code>
                                                <button className="opacity-0 group-hover:opacity-100 transition p-1 hover:bg-white/10 rounded">
                                                    <Icons.Copy className="w-3 h-3" />
                                                </button>
                                            </div>
                                        </td>
                                        <td className="font-medium">{link.clicks.toLocaleString()}</td>
                                        <td className="font-medium">{link.conversions.toLocaleString()}</td>
                                        <td className="font-bold text-green-500">RM {link.revenue}</td>
                                        <td>
                                            <span className={`font-medium ${link.conversionRate >= 5 ? 'text-green-500' : link.conversionRate >= 2 ? 'text-yellow-500' : 'text-red-500'}`}>
                                                {link.conversionRate}%
                                            </span>
                                        </td>
                                        <td>
                                            <span className={`badge ${link.status === 'active' ? 'badge-success' : 'badge-warning'}`}>
                                                {link.status}
                                            </span>
                                        </td>
                                        <td>
                                            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
                                                <button className="p-1.5 rounded hover:bg-white/10">
                                                    <Icons.Eye className="w-4 h-4" />
                                                </button>
                                                <button className="p-1.5 rounded hover:bg-white/10">
                                                    <Icons.Edit className="w-4 h-4" />
                                                </button>
                                                <button className="p-1.5 rounded hover:bg-white/10">
                                                    <Icons.ExternalLink className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Quick Add Section */}
                    <div className="glass-card p-6">
                        <h3 className="font-bold mb-4">Quick Add Affiliate Link</h3>
                        <div className="grid grid-cols-4 gap-4">
                            <input
                                type="text"
                                placeholder="Product Name"
                                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-orange-500/50"
                            />
                            <select className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-orange-500/50">
                                <option>Shopee</option>
                                <option>TikTok Shop</option>
                                <option>Lazada</option>
                            </select>
                            <input
                                type="text"
                                placeholder="Affiliate URL"
                                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-orange-500/50"
                            />
                            <button className="btn-shimmer flex items-center justify-center">
                                <Icons.Link2 className="w-4 h-4 mr-2" />
                                Create Link
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}