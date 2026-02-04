import React from 'react';
import Link from 'next/link';
import { Icons } from '@/components/ui/Icons';

const topAffiliates = [
    { name: "Sambal Nyet (Khairul Aming)", clicks: "12,500", revenue: "RM 2,550", rank: 1 },
    { name: "Air Fryer Philips", clicks: "8,200", revenue: "RM 1,920", rank: 2 },
    { name: "Nescafe Malaysia", clicks: "6,800", revenue: "RM 840", rank: 3 },
    { name: "Milo Kotak Pack", clicks: "5,400", revenue: "RM 660", rank: 4 },
];

export function AffiliateList() {
    return (
        <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold">Top Affiliates</h2>
                <Link href="/affiliates" className="text-sm text-orange-500 hover:text-orange-400 transition">
                    View All
                </Link>
            </div>

            <div className="space-y-4">
                {topAffiliates.map((affiliate, i) => (
                    <div key={i} className="flex items-center gap-4 p-3 rounded-lg bg-white/[0.02] hover:bg-white/[0.05] transition group">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${affiliate.rank === 1 ? 'bg-yellow-500/20 text-yellow-500' :
                                affiliate.rank === 2 ? 'bg-gray-400/20 text-gray-400' :
                                    affiliate.rank === 3 ? 'bg-orange-700/20 text-orange-600' :
                                        'bg-white/10 text-white/50'
                            }`}>
                            {affiliate.rank}
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="font-medium truncate">{affiliate.name}</div>
                            <div className="text-sm text-white/50">{affiliate.clicks} clicks</div>
                        </div>
                        <div className="text-right">
                            <div className="font-bold text-green-500">{affiliate.revenue}</div>
                        </div>
                        <button className="opacity-0 group-hover:opacity-100 transition">
                            <Icons.ExternalLink className="w-4 h-4 text-white/50" />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
