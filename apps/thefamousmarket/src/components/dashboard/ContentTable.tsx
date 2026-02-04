import React from 'react';
import Link from 'next/link';
import { Icons } from '@/components/ui/Icons';

const recentContent = [
    { title: "Sambal Nyet Hack!", platform: "TikTok", views: "125.0K", status: "published", date: "2 hours ago" },
    { title: "Best Nasi Lemak KL", platform: "Instagram", views: "89.0K", status: "published", date: "5 hours ago" },
    { title: "Ramadan Food Guide", platform: "TikTok", views: "-", status: "scheduled", date: "Tomorrow 8 AM" },
    { title: "Hidden Gem Penang", platform: "YouTube", views: "-", status: "draft", date: "Draft" },
];

export function ContentTable() {
    return (
        <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold">Recent Content</h2>
                <Link href="/content" className="text-sm text-orange-500 hover:text-orange-400 transition">
                    View All
                </Link>
            </div>

            <div className="space-y-4">
                {recentContent.map((content, i) => (
                    <div key={i} className="flex items-center gap-4 p-3 rounded-lg bg-white/[0.02] hover:bg-white/[0.05] transition group">
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-500/20 to-purple-500/20 flex items-center justify-center">
                            <Icons.Play className="w-5 h-5 text-white/60" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="font-medium truncate">{content.title}</div>
                            <div className="text-sm text-white/50">{content.platform}</div>
                        </div>
                        <div className="text-right">
                            <div className="font-medium">{content.views}</div>
                            <span className={`badge ${content.status === 'published' ? 'badge-success' :
                                    content.status === 'scheduled' ? 'badge-warning' : 'badge-info'
                                }`}>
                                {content.status}
                            </span>
                        </div>
                        <button className="opacity-0 group-hover:opacity-100 transition">
                            <Icons.MoreVertical className="w-5 h-5 text-white/50" />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
