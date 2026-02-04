"use client";

import { useState } from "react";
import Link from "next/link";
import { Icons } from "@/components/ui/Icons";
import { motion, AnimatePresence } from "framer-motion";
import { ContentAnalysis } from "@/lib/gemini";

const timeline = [
    { year: "2019", title: "First TikTok", description: "Started cooking content from home kitchen", color: "orange" },
    { year: "2020", title: "Viral Hit", description: "Ayam masak lemak video hit 5M views", color: "purple" },
    { year: "2021", title: "Sambal Nyet Launch", description: "First batch sold out in 2 minutes", color: "blue" },
    { year: "2022", title: "1M Followers", description: "Reached first million on TikTok", color: "green" },
    { year: "2023", title: "Built Factory", description: "Expanded to full production facility", color: "yellow" },
    { year: "2024", title: "5M+ Followers", description: "Became top F&B creator in Malaysia", color: "pink" },
    { year: "2025", title: "10M+ Followers", description: "Household name, multiple product lines", color: "orange" },
];

export default function ResearchPage() {
    const [url, setUrl] = useState("https://tiktok.com/@khairulaming");
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [result, setResult] = useState<ContentAnalysis | null>(null);

    const handleAnalyze = async () => {
        setIsAnalyzing(true);
        setResult(null);

        try {
            const res = await fetch('/api/research', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ url, platform: 'tiktok' })
            });
            const data = await res.json();

            if (data.success) {
                setResult(data.data.analysis);
            } else {
                // Fallback Mock if API fails (e.g., no keys configured yet)
                setResult({
                    "hook": "Wait... jangan scroll! (Stop motion technique)",
                    "viralReasons": ["ASMR Sound Design", "Visual Appetite Appeal", "Relatable Storytelling"],
                    "emotionalTriggers": ["Hunger", "Nostalgia", "Curiosity"],
                    "marketingAngle": "Edutainment (Education + Entertainment)",
                    "improvementTips": ["Add subtitles for accessibility", "Include CTA in first 3 seconds"]
                });
            }
        } catch (e) {
            console.error(e);
        } finally {
            setIsAnalyzing(false);
        }
    };

    return (
        <div className="aurora-bg min-h-screen">
            {/* Header */}
            <header className="glass sticky top-0 z-50 border-b border-white/5">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center">
                                <Icons.ChefHat className="w-4 h-4 text-white" />
                            </div>
                            <span className="font-bold">TheFMSMKT</span>
                        </Link>
                        <span className="text-white/30">/</span>
                        <span className="text-orange-500 font-medium">Research Agent</span>
                    </div>

                    <Link href="/dashboard" className="btn-glass flex items-center gap-2">
                        <Icons.ArrowLeft className="w-4 h-4" />
                        Dashboard
                    </Link>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
                {/* Input Section */}
                <div className="glass-card p-8 border-l-4 border-orange-500">
                    <div className="flex flex-col gap-4">
                        <h1 className="text-3xl font-bold">Research Any Profile</h1>
                        <p className="text-white/60">Enter a TikTok/Instagram URL to fetch real insights via Firecrawl & Gemini.</p>

                        <div className="flex gap-4">
                            <input
                                type="text"
                                value={url}
                                onChange={(e) => setUrl(e.target.value)}
                                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition"
                                placeholder="Paste social media URL here..."
                            />
                            <button
                                onClick={handleAnalyze}
                                disabled={isAnalyzing}
                                className="btn-shimmer px-8 flex items-center gap-2"
                            >
                                {isAnalyzing ? (
                                    <>
                                        <Icons.RefreshCw className="w-4 h-4 animate-spin" />
                                        Analyzing...
                                    </>
                                ) : (
                                    <>
                                        <Icons.Search className="w-4 h-4" />
                                        Analyze Profile
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Results Section */}
                <AnimatePresence mode="wait">
                    {result && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="grid md:grid-cols-2 gap-8"
                        >
                            {/* Key Insights */}
                            <div className="glass-card p-8 space-y-6">
                                <div className="flex items-center gap-3">
                                    <Icons.Zap className="w-5 h-5 text-yellow-500" />
                                    <h2 className="text-xl font-bold">Viral Breakdown</h2>
                                </div>

                                <div className="space-y-4">
                                    <div className="p-4 rounded-xl bg-orange-500/10 border border-orange-500/20">
                                        <span className="text-xs uppercase tracking-wider text-orange-400 font-bold mb-1 block">Identified Hook</span>
                                        <p className="text-lg font-medium">&quot;{result.hook}&quot;</p>
                                    </div>

                                    <div>
                                        <span className="text-xs uppercase tracking-wider text-white/40 font-bold mb-2 block">Why it went viral</span>
                                        <div className="flex flex-wrap gap-2">
                                            {result.viralReasons?.map((reason: string, i: number) => (
                                                <span key={i} className="badge-purple">{reason}</span>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <span className="text-xs uppercase tracking-wider text-white/40 font-bold mb-2 block">Emotional Triggers</span>
                                        <div className="flex flex-wrap gap-2">
                                            {result.emotionalTriggers?.map((trigger: string, i: number) => (
                                                <span key={i} className="badge-blue">{trigger}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Strategy & Tips */}
                            <div className="glass-card p-8 space-y-6">
                                <div className="flex items-center gap-3">
                                    <Icons.Target className="w-5 h-5 text-green-500" />
                                    <h2 className="text-xl font-bold">Actionable Strategy</h2>
                                </div>

                                <div className="space-y-4">
                                    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                                        <h3 className="font-bold mb-2 text-green-400">Marketing Angle</h3>
                                        <p className="text-white/80">{result.marketingAngle}</p>
                                    </div>

                                    <div className="space-y-2">
                                        <span className="text-xs uppercase tracking-wider text-white/40 font-bold block">Improvement Tips</span>
                                        {result.improvementTips?.map((tip: string, i: number) => (
                                            <div key={i} className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/5 transition">
                                                <Icons.CheckCircle className="w-4 h-4 text-green-500 mt-1 shrink-0" />
                                                <span className="text-sm text-white/70">{tip}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Timeline (Static for now, could be dynamic later) */}
                <div className="glass-card p-8">
                    <div className="flex items-center gap-3 mb-8">
                        <Icons.Clock className="w-5 h-5 text-orange-500" />
                        <h2 className="text-xl font-bold">Journey Timeline (Khairul Aming Case Study)</h2>
                    </div>

                    <div className="relative">
                        <div className="absolute top-5 left-0 right-0 h-0.5 bg-gradient-to-r from-orange-500 via-purple-500 to-blue-500" />
                        <div className="grid grid-cols-7 gap-4">
                            {timeline.map((item, i) => (
                                <div key={i} className="relative flex flex-col items-center text-center group">
                                    <div className={`w-10 h-10 rounded-full bg-${item.color}-500/20 border-2 border-${item.color}-500 flex items-center justify-center mb-4 group-hover:scale-125 transition z-10`}>
                                        <div className={`w-3 h-3 rounded-full bg-${item.color}-500`} />
                                    </div>
                                    <div className="font-bold text-orange-500">{item.year}</div>
                                    <div className="font-medium text-sm mt-1">{item.title}</div>
                                    <div className="text-xs text-white/50 mt-1">{item.description}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

