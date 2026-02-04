'use client';

import { GlassCard } from "@/components/ui/GlassCard";
import { GradientText } from "@/components/ui/GradientText";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Icons } from "@/components/ui/Icons";

const data = [
    { name: 'Mon', sales: 4000, organic: 2400 },
    { name: 'Tue', sales: 3000, organic: 1398 },
    { name: 'Wed', sales: 2000, organic: 9800 },
    { name: 'Thu', sales: 2780, organic: 3908 },
    { name: 'Fri', sales: 1890, organic: 4800 },
    { name: 'Sat', sales: 2390, organic: 3800 },
    { name: 'Sun', sales: 3490, organic: 4300 },
];

export function SalesWidget() {
    return (
        <GlassCard className="p-6 col-span-2 relative overflow-hidden group">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-xl font-bold text-white">
                        Revenue <GradientText>Analytics</GradientText>
                    </h3>
                    <p className="text-sm text-white/50">Real-time omnichannel sales performance</p>
                </div>
                <div className="flex items-center gap-2">
                    <button className="p-2 rounded-lg bg-orange-500/10 text-orange-500 hover:bg-orange-500/20 transition-colors">
                        <Icons.RefreshCw size={18} />
                    </button>
                    <button className="p-2 rounded-lg bg-blue-500/10 text-blue-500 hover:bg-blue-500/20 transition-colors">
                        <Icons.Download size={18} />
                    </button>
                </div>
            </div>

            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                        data={data}
                        margin={{
                            top: 10,
                            right: 10,
                            left: 0,
                            bottom: 0,
                        }}
                    >
                        <defs>
                            <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#f97316" stopOpacity={0.8} />
                                <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorOrganic" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                        <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 12 }} tickLine={false} axisLine={false} />
                        <YAxis stroke="rgba(255,255,255,0.3)" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 12 }} tickFormatter={(value) => `$${value}`} tickLine={false} axisLine={false} />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: 'rgba(23, 23, 23, 0.9)',
                                border: '1px solid rgba(255,255,255,0.1)',
                                borderRadius: '12px',
                                boxShadow: '0 4px 20px rgba(0,0,0,0.5)'
                            }}
                            itemStyle={{ color: '#fff' }}
                        />
                        <Area type="monotone" dataKey="sales" stroke="#f97316" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                        <Area type="monotone" dataKey="organic" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorOrganic)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>

            {/* Decorative Glow */}
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-orange-500/10 rounded-full blur-[100px] pointer-events-none translate-x-1/2 -translate-y-1/2" />
        </GlassCard>
    );
}
