"use client";

import React from "react";
import { Logo } from "@/components/brand/Logo";
import { Icons } from "@/components/ui/Icons";
import Link from "next/link";

export default function BrandKitPage() {
  return (
    <div className="aurora-bg min-h-screen pb-20">
      {/* Navbar */}
      <nav className="glass sticky top-0 z-50 border-b border-white/5 px-6 h-16 flex items-center justify-between">
        <Logo />
        <Link href="/" className="btn-glass text-sm">Back to Home</Link>
      </nav>

      <main className="max-w-5xl mx-auto px-6 pt-12 space-y-16">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold tracking-tight">Brand Guidelines</h1>
          <p className="text-xl text-white/60">Official assets and design system for TheFamousMarket.</p>
        </div>

        {/* 1. Logos */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Icons.Star className="w-6 h-6 text-orange-500" />
            Logo System
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="glass-card p-12 flex flex-col items-center justify-center gap-8 bg-black/20">
              <span className="text-xs text-white/30 uppercase tracking-widest font-bold">Dark Mode (Default)</span>
              <Logo size="xl" />
            </div>
            <div className="glass-card p-12 flex flex-col items-center justify-center gap-8 bg-white text-black">
              <span className="text-xs text-black/30 uppercase tracking-widest font-bold">Light Mode / Print</span>
              <Logo size="xl" variant="black" />
            </div>
            <div className="glass-card p-12 flex flex-col items-center justify-center gap-8">
              <span className="text-xs text-white/30 uppercase tracking-widest font-bold">Icon Only</span>
              <div className="flex gap-8 items-end">
                <Logo size="xl" iconOnly />
                <Logo size="lg" iconOnly />
                <Logo size="default" iconOnly />
              </div>
            </div>
            <div className="glass-card p-12 flex flex-col items-center justify-center gap-8 bg-zinc-100">
              <span className="text-xs text-zinc-400 uppercase tracking-widest font-bold">Monochrome</span>
              <Logo size="xl" variant="monochrome" />
            </div>
          </div>
        </section>

        {/* 2. Color Palette */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Icons.Palette className="w-6 h-6 text-purple-500" />
            Color Palette
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* Primary Orange */}
            <div className="space-y-2">
              <div className="h-32 rounded-xl bg-orange-500 shadow-lg shadow-orange-500/20 flex items-end p-4">
                <span className="font-mono text-white font-bold">#F97316</span>
              </div>
              <div className="px-1">
                <div className="font-bold">Aurora Orange</div>
                <div className="text-xs text-white/50">Primary Brand Color</div>
              </div>
            </div>
            {/* Secondary Purple */}
            <div className="space-y-2">
              <div className="h-32 rounded-xl bg-purple-500 shadow-lg shadow-purple-500/20 flex items-end p-4">
                <span className="font-mono text-white font-bold">#A855F7</span>
              </div>
              <div className="px-1">
                <div className="font-bold">Mystic Purple</div>
                <div className="text-xs text-white/50">Accents & Gradients</div>
              </div>
            </div>
            {/* Background */}
            <div className="space-y-2">
              <div className="h-32 rounded-xl bg-zinc-950 border border-white/10 flex items-end p-4">
                <span className="font-mono text-white font-bold">#09090B</span>
              </div>
              <div className="px-1">
                <div className="font-bold">Deep Void</div>
                <div className="text-xs text-white/50">Background Base</div>
              </div>
            </div>
            {/* Surface */}
            <div className="space-y-2">
              <div className="h-32 rounded-xl bg-zinc-900 border border-white/10 flex items-end p-4">
                <span className="font-mono text-white font-bold">#18181B</span>
              </div>
              <div className="px-1">
                <div className="font-bold">Glass Surface</div>
                <div className="text-xs text-white/50">Cards & Panels</div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Typography */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Icons.FileText className="w-6 h-6 text-blue-500" />
            Typography
          </h2>
          <div className="glass-card p-8 space-y-8">
            <div className="grid md:grid-cols-3 gap-8 pb-8 border-b border-white/5">
              <div>
                <span className="text-xs text-white/30 uppercase tracking-widest font-bold block mb-2">Display</span>
                <span className="text-5xl font-extrabold tracking-tight">Aa</span>
                <p className="mt-2 text-white/60">Inter (Bold / Extrabold)</p>
              </div>
              <div className="md:col-span-2 space-y-4">
                <h1 className="text-4xl font-bold tracking-tight">The quick brown fox jumps over the lazy dog.</h1>
                <p className="text-white/50">Used for main headlines and marketing copy.</p>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <span className="text-xs text-white/30 uppercase tracking-widest font-bold block mb-2">Body</span>
                <span className="text-5xl font-normal">Aa</span>
                <p className="mt-2 text-white/60">Inter (Regular / Medium)</p>
              </div>
              <div className="md:col-span-2 space-y-4">
                <p className="text-lg leading-relaxed text-white/80">
                  Efficiency is doing things right; effectiveness is doing the right things. 
                  TheFamousMarket empowers creators with data-driven insights.
                </p>
                <p className="text-white/50">Used for dashboard content, articles, and long-form text.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. UI Components */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Icons.LayoutDashboard className="w-6 h-6 text-green-500" />
            UI Components
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="glass-card p-8 space-y-6">
              <h3 className="font-bold text-white/50 uppercase text-xs tracking-wider">Buttons</h3>
              <div className="flex flex-wrap gap-4 items-center">
                <button className="btn-shimmer">Primary Action</button>
                <button className="btn-glass">Secondary Action</button>
                <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition">
                    <Icons.Bell className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <div className="glass-card p-8 space-y-6">
              <h3 className="font-bold text-white/50 uppercase text-xs tracking-wider">Badges & Status</h3>
              <div className="flex flex-wrap gap-4">
                <span className="badge-orange">New Feature</span>
                <span className="badge-purple">AI Powered</span>
                <span className="badge-success">Active</span>
                <span className="badge-warning">Pending</span>
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
