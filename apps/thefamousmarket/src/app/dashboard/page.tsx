import React from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { ContentTable } from "@/components/dashboard/ContentTable";
import { AffiliateList } from "@/components/dashboard/AffiliateList";
import { SalesWidget } from "@/components/dashboard/SalesWidget";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { Icons } from "@/components/ui/Icons";

const stats = [
    { label: "Total Views", value: "2.4M", change: "+12.5%", trend: "up" as const, icon: "Eye" as keyof typeof Icons, color: "orange" as const },
    { label: "Engagement", value: "8.7%", change: "+2.3%", trend: "up" as const, icon: "BarChart3" as keyof typeof Icons, color: "purple" as const },
    { label: "Link Clicks", value: "45.2K", change: "+18.9%", trend: "up" as const, icon: "MousePointer" as keyof typeof Icons, color: "blue" as const },
    { label: "Revenue", value: "RM 8,450", change: "+45.2%", trend: "up" as const, icon: "DollarSign" as keyof typeof Icons, color: "green" as const },
];

export default function DashboardPage() {
    return (
        <div className="aurora-bg min-h-screen flex">
            <Sidebar />

            <main className="flex-1 md:ml-64">
                {/* Header */}
                <header className="glass sticky top-0 z-30 px-6 h-16 flex items-center justify-between border-b border-white/5">
                    <div>
                        <h1 className="text-xl font-bold">Dashboard</h1>
                        <p className="text-sm text-white/50">Welcome back! Here&apos;s your performance overview.</p>
                    </div>

                    <div className="flex items-center gap-4">
                        <button title="Notifications" className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center hover:bg-white/10 transition relative">
                            <Icons.Bell className="w-5 h-5" />
                            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-orange-500" />
                        </button>
                        <button className="btn-shimmer flex items-center gap-2">
                            <Icons.Plus className="w-4 h-4" />
                            New Content
                        </button>
                    </div>
                </header>

                <div className="p-6 space-y-6">
                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {stats.map((stat, i) => (
                            <StatsCard key={i} {...stat} />
                        ))}
                    </div>

                    {/* Charts Row */}
                    <div className="grid lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-2">
                            <SalesWidget />
                        </div>
                        <ActivityFeed />
                    </div>

                    {/* Content Sections */}
                    <div className="grid lg:grid-cols-2 gap-6">
                        <ContentTable />
                        <AffiliateList />
                    </div>

                    {/* Quick Actions */}
                    <div className="glass-card p-6">
                        <h2 className="text-lg font-bold mb-6">Quick Actions</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <button className="flex flex-col items-center gap-3 p-6 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-orange-500/30 transition group">
                                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-orange-500/10 text-orange-500 group-hover:scale-110 transition">
                                    <Icons.Plus className="w-6 h-6" />
                                </div>
                                <span className="text-sm font-medium">Create Content</span>
                            </button>

                            <button className="flex flex-col items-center gap-3 p-6 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-purple-500/30 transition group">
                                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-purple-500/10 text-purple-500 group-hover:scale-110 transition">
                                    <Icons.Affiliate className="w-6 h-6" />
                                </div>
                                <span className="text-sm font-medium">Add Affiliate</span>
                            </button>

                            <button className="flex flex-col items-center gap-3 p-6 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-blue-500/30 transition group">
                                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-blue-500/10 text-blue-500 group-hover:scale-110 transition">
                                    <Icons.Calendar className="w-6 h-6" />
                                </div>
                                <span className="text-sm font-medium">Schedule Post</span>
                            </button>

                            <button className="flex flex-col items-center gap-3 p-6 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-green-500/30 transition group">
                                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-green-500/10 text-green-500 group-hover:scale-110 transition">
                                    <Icons.BarChart3 className="w-6 h-6" />
                                </div>
                                <span className="text-sm font-medium">View Analytics</span>
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

