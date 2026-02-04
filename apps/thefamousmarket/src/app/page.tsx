import Link from "next/link";
import { Icons } from "@/components/ui/Icons";

export default function LandingPage() {
  return (
    <div className="aurora-bg min-h-screen relative overflow-hidden">
      {/* Grid Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Icons.ChefHat className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight">TheFMSMKT</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-white/60 hover:text-white transition font-medium">Features</a>
            <a href="#research" className="text-sm text-white/60 hover:text-white transition font-medium">AI Research</a>
            <a href="#pricing" className="text-sm text-white/60 hover:text-white transition font-medium">Pricing</a>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="btn-glass text-sm">
              Dashboard
            </Link>
            <Link href="/research" className="btn-shimmer text-sm flex items-center gap-2">
              Start Free <Icons.ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 badge-orange mb-8 animate-fade-in-up border border-orange-500/20 bg-orange-500/10 px-4 py-1.5 rounded-full">
            <Icons.Sparkles className="w-3.5 h-3.5" />
            <span className="text-sm font-medium text-orange-400">Powered by AI Research Agent</span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 animate-fade-in-up stagger-1 leading-tight">
            Dominate F&B Affiliate
            <br />
            <span className="gradient-text">Like Khairul Aming</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 animate-fade-in-up stagger-2 leading-relaxed">
            AI-powered platform that analyzes viral F&B content strategies,
            tracks affiliate performance, and helps you build your own Sambal Nyet empire.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up stagger-3">
            <Link href="/research" className="btn-shimmer px-8 py-4 text-lg flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20">
              <Icons.Play className="w-5 h-5" />
              Start Research Now
            </Link>
            <Link href="/dashboard" className="btn-glass px-8 py-4 text-lg flex items-center justify-center gap-2 hover:bg-white/10">
              View Dashboard
            </Link>
          </div>

          {/* Social Proof */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 mt-12 animate-fade-in-up stagger-4">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} className="w-9 h-9 rounded-full bg-gradient-to-br from-zinc-800 to-zinc-900 border-2 border-black flex items-center justify-center text-[10px] text-white/40">
                    U{i}
                  </div>
                ))}
              </div>
              <span className="text-sm text-white/60 font-medium">500+ creators joined</span>
            </div>
            <div className="hidden md:block w-px h-8 bg-white/10" />
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map(i => (
                <Icons.Star key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              ))}
              <span className="text-sm text-white/60 ml-2 font-medium">4.9/5 rating</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

            <div className="stat-card group hover:bg-white/[0.03] transition-colors border border-white/5 bg-black/20 backdrop-blur-sm">
              <Icons.Users className="w-5 h-5 text-orange-500 mb-3" />
              <div className="stat-value text-white text-3xl font-bold tracking-tighter">10.2M</div>
              <div className="text-sm text-white/50 font-medium">Followers Analyzed</div>
            </div>

            <div className="stat-card group hover:bg-white/[0.03] transition-colors border border-white/5 bg-black/20 backdrop-blur-sm">
              <Icons.TrendingUp className="w-5 h-5 text-orange-500 mb-3" />
              <div className="stat-value text-white text-3xl font-bold tracking-tighter">RM 50M+</div>
              <div className="text-sm text-white/50 font-medium">Revenue Tracked</div>
            </div>

            <div className="stat-card group hover:bg-white/[0.03] transition-colors border border-white/5 bg-black/20 backdrop-blur-sm">
              <Icons.BarChart3 className="w-5 h-5 text-orange-500 mb-3" />
              <div className="stat-value text-white text-3xl font-bold tracking-tighter">1,200+</div>
              <div className="text-sm text-white/50 font-medium">Posts Scraped</div>
            </div>

            <div className="stat-card group hover:bg-white/[0.03] transition-colors border border-white/5 bg-black/20 backdrop-blur-sm">
              <Icons.Target className="w-5 h-5 text-orange-500 mb-3" />
              <div className="stat-value text-white text-3xl font-bold tracking-tighter">95%</div>
              <div className="text-sm text-white/50 font-medium">Accuracy Rate</div>
            </div>

          </div>
        </div>
      </section>

      {/* Bento Grid Features */}
      <section id="features" className="py-24 px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
              Everything You Need to <span className="gradient-text">Win</span>
            </h2>
            <p className="text-white/60 max-w-xl mx-auto text-lg">
              Built for Malaysian F&B creators who want to monetize like the pros.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Large Card - AI Research */}
            <div className="md:col-span-2 glass-card p-8 group relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Icons.Research className="w-48 h-48 text-purple-500" />
              </div>

              <div className="badge-purple mb-4 inline-flex items-center gap-1">
                <Icons.Sparkles className="w-3.5 h-3.5" />
                <span>AI Powered</span>
              </div>
              <h3 className="text-2xl font-bold mb-3">Khairul Aming Research Agent</h3>
              <p className="text-white/60 mb-8 max-w-md">
                Our AI scrapes and analyzes every post, story, and campaign from top F&B creators.
                Learn what makes Sambal Nyet sell out in 2 hours.
              </p>
              <div className="grid grid-cols-3 gap-4 relative z-10">
                <div className="bg-black/40 border border-white/10 rounded-xl p-4 backdrop-blur-md">
                  <div className="text-2xl font-bold text-orange-500">2019</div>
                  <div className="text-xs text-white/50 uppercase tracking-wider font-semibold mt-1">First TikTok</div>
                </div>
                <div className="bg-black/40 border border-white/10 rounded-xl p-4 backdrop-blur-md">
                  <div className="text-2xl font-bold text-purple-500">10M+</div>
                  <div className="text-xs text-white/50 uppercase tracking-wider font-semibold mt-1">Followers</div>
                </div>
                <div className="bg-black/40 border border-white/10 rounded-xl p-4 backdrop-blur-md">
                  <div className="text-2xl font-bold text-blue-500">RM50M</div>
                  <div className="text-xs text-white/50 uppercase tracking-wider font-semibold mt-1">Revenue</div>
                </div>
              </div>
            </div>

            {/* Small Card - Affiliate Tracking */}
            <div className="glass-card p-8 group hover:border-orange-500/30 transition-colors">
              <Icons.Affiliate className="w-10 h-10 text-orange-500 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-2">Affiliate Tracking</h3>
              <p className="text-sm text-white/60 leading-relaxed">
                Shopee, TikTok Shop, Lazada — all your affiliate links in one dashboard with real-time click tracking.
              </p>
            </div>

            {/* Small Card - Content Calendar */}
            <div className="glass-card p-8 group hover:border-yellow-500/30 transition-colors">
              <Icons.Zap className="w-10 h-10 text-yellow-500 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-2">Content Calendar</h3>
              <p className="text-sm text-white/60 leading-relaxed">
                Plan TikTok, Reels, and Stories with optimal posting times based on engagement data.
              </p>
            </div>

            {/* Wide Card - Analytics */}
            <div className="md:col-span-2 glass-card p-8 relative overflow-hidden">
              <div className="flex flex-col sm:flex-row items-start justify-between gap-6 relative z-10">
                <div>
                  <h3 className="text-xl font-bold mb-2">Real-Time Analytics</h3>
                  <p className="text-white/60 max-w-md">
                    Track views, engagement, clicks, and revenue across all platforms.
                    See what content drives the most affiliate sales.
                  </p>
                </div>
                <div className="text-right bg-green-500/10 border border-green-500/20 px-4 py-2 rounded-lg">
                  <div className="text-3xl font-bold text-green-500">+234%</div>
                  <div className="text-xs text-green-400/70 font-medium uppercase tracking-wider">Revenue Growth</div>
                </div>
              </div>

              {/* Chart Visualization */}
              <div className="mt-8 h-32 flex items-end justify-between gap-2 px-2 opacity-80">
                {[40, 65, 45, 80, 55, 90, 70, 95, 85, 100, 75, 110, 90, 120, 100, 130].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-gradient-to-t from-orange-600/80 to-orange-400/80 rounded-t-sm hover:from-orange-500 hover:to-orange-300 transition-all duration-300"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>

            {/* Feature List Card */}
            <div className="glass-card p-8 flex flex-col justify-center">
              <h3 className="text-lg font-bold mb-4">Why Creators Love Us</h3>
              <ul className="space-y-3">
                {[
                  "Automated viral hooks generation",
                  "Competitor deep-dive analysis",
                  "One-click affiliate link shortener",
                  "Revenue projection & forecasting"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-white/70">
                    <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
                      <Icons.Play className="w-2.5 h-2.5 text-green-500 rotate-90" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Khairul Aming Section */}
      <section id="research" className="py-24 px-6 relative z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-orange-500/5 to-transparent pointer-events-none" />

        <div className="max-w-6xl mx-auto relative">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="badge-orange mb-6 inline-flex items-center gap-2">
                <Icons.ChefHat className="w-3.5 h-3.5" />
                <span>Case Study</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">
                Learn from the <span className="gradient-text">King of Malaysian F&B</span>
              </h2>
              <p className="text-white/60 mb-8 text-lg leading-relaxed">
                Khairul Aming went from zero to RM50M+ in 5 years. Our AI has analyzed
                every single post, campaign, and strategy he used. Now it&apos;s your turn.
              </p>

              <div className="space-y-4">
                {[
                  "Content strategy that gets 10M+ views",
                  "Scarcity marketing that sells out in hours",
                  "Community building through authenticity",
                  "Product launch playbook step-by-step",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors cursor-default">
                    <div className="w-8 h-8 rounded-full bg-orange-500/20 flex items-center justify-center shrink-0">
                      <div className="w-2.5 h-2.5 rounded-full bg-orange-500" />
                    </div>
                    <span className="text-white/80 font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <Link href="/research" className="btn-shimmer mt-10 inline-flex items-center gap-2 shadow-lg shadow-orange-500/20">
                Explore Research <Icons.ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="glass-card p-8 glow-orange-subtle relative border border-orange-500/20 bg-black/40">
              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-orange-500/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl" />

              <div className="flex items-center gap-5 mb-8 relative z-10">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-3xl font-bold shadow-xl border-2 border-white/10">
                  KA
                </div>
                <div>
                  <div className="font-bold text-2xl">Khairul Aming</div>
                  <div className="text-sm text-white/50 font-mono">@khaborneo</div>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="badge-success text-[10px] px-2 py-0.5 rounded-full">VERIFIED</span>
                    <span className="badge-orange text-[10px] px-2 py-0.5 rounded-full">TOP 1% CREATOR</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8 relative z-10">
                <div className="bg-white/5 border border-white/5 rounded-xl p-5 text-center hover:bg-white/10 transition-colors">
                  <div className="text-3xl font-bold tracking-tight">10.2M</div>
                  <div className="text-xs text-white/40 font-bold uppercase tracking-wider mt-1">TikTok</div>
                </div>
                <div className="bg-white/5 border border-white/5 rounded-xl p-5 text-center hover:bg-white/10 transition-colors">
                  <div className="text-3xl font-bold tracking-tight">2.8M</div>
                  <div className="text-xs text-white/40 font-bold uppercase tracking-wider mt-1">Instagram</div>
                </div>
                <div className="bg-white/5 border border-white/5 rounded-xl p-5 text-center hover:bg-white/10 transition-colors">
                  <div className="text-3xl font-bold tracking-tight">1.2M</div>
                  <div className="text-xs text-white/40 font-bold uppercase tracking-wider mt-1">YouTube</div>
                </div>
                <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/10 border border-green-500/20 rounded-xl p-5 text-center">
                  <div className="text-3xl font-bold tracking-tight text-green-400">RM50M+</div>
                  <div className="text-xs text-green-500/60 font-bold uppercase tracking-wider mt-1">Est. Revenue</div>
                </div>
              </div>

              <div className="text-center text-white/40 text-xs font-mono border-t border-white/5 pt-4">
                Data updated daily • AI Research Agent v2.0
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Marquee */}
      <section className="py-16 px-6 relative z-10 overflow-hidden">
        <div className="max-w-6xl mx-auto mb-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Loved by F&B Creators</h2>
          <p className="text-white/50">See what Malaysian creators are saying</p>
        </div>

        <div className="marquee-container">
          <div className="marquee-content flex gap-6">
            {/* First set */}
            <div className="glass-card p-6 w-80 shrink-0 hover:border-orange-500/30 transition-all">
              <div className="flex gap-1 mb-3 text-orange-500">★★★★★</div>
              <p className="text-white/70 text-sm mb-4">&ldquo;Finally a tool that understands Malaysian F&B market. My affiliate sales increased 300% in 2 months!&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">S</div>
                <div><p className="text-white font-medium text-sm">Sarah Ahmad</p><p className="text-white/50 text-xs">@SarahMasak</p></div>
              </div>
            </div>
            <div className="glass-card p-6 w-80 shrink-0 hover:border-orange-500/30 transition-all">
              <div className="flex gap-1 mb-3 text-orange-500">★★★★★</div>
              <p className="text-white/70 text-sm mb-4">&ldquo;The AI research feature saved me hours. It&apos;s like having a marketing team in my pocket.&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm">A</div>
                <div><p className="text-white font-medium text-sm">Ali Hassan</p><p className="text-white/50 text-xs">@AliCafe</p></div>
              </div>
            </div>
            <div className="glass-card p-6 w-80 shrink-0 hover:border-orange-500/30 transition-all">
              <div className="flex gap-1 mb-3 text-orange-500">★★★★★</div>
              <p className="text-white/70 text-sm mb-4">&ldquo;From RM500/month to RM15k/month in affiliate commissions. This platform is a game changer.&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white font-bold text-sm">M</div>
                <div><p className="text-white font-medium text-sm">Maya Lim</p><p className="text-white/50 text-xs">@MayaRecipes</p></div>
              </div>
            </div>
            <div className="glass-card p-6 w-80 shrink-0 hover:border-orange-500/30 transition-all">
              <div className="flex gap-1 mb-3 text-orange-500">★★★★★</div>
              <p className="text-white/70 text-sm mb-4">&ldquo;Best investment I made for my food business. The insights are incredibly accurate.&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm">R</div>
                <div><p className="text-white font-medium text-sm">Rahim Abdullah</p><p className="text-white/50 text-xs">@RahimEats</p></div>
              </div>
            </div>
            {/* Duplicate for seamless loop - hidden from screen readers */}
            <div className="glass-card p-6 w-80 shrink-0 hover:border-orange-500/30 transition-all" aria-hidden="true">
              <div className="flex gap-1 mb-3 text-orange-500">★★★★★</div>
              <p className="text-white/70 text-sm mb-4">&ldquo;Finally a tool that understands Malaysian F&B market. My affiliate sales increased 300% in 2 months!&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">S</div>
                <div><p className="text-white font-medium text-sm">Sarah Ahmad</p><p className="text-white/50 text-xs">@SarahMasak</p></div>
              </div>
            </div>
            <div className="glass-card p-6 w-80 shrink-0 hover:border-orange-500/30 transition-all" aria-hidden="true">
              <div className="flex gap-1 mb-3 text-orange-500">★★★★★</div>
              <p className="text-white/70 text-sm mb-4">&ldquo;The AI research feature saved me hours. It&apos;s like having a marketing team in my pocket.&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm">A</div>
                <div><p className="text-white font-medium text-sm">Ali Hassan</p><p className="text-white/50 text-xs">@AliCafe</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6">
              <Icons.Sparkles className="w-3.5 h-3.5 text-purple-400" />
              <span className="text-sm font-medium text-purple-400">Simple Pricing</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Choose Your Plan</h2>
            <p className="text-white/50 max-w-xl mx-auto">Start free, upgrade when you&apos;re ready to scale your F&B empire</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Starter */}
            <div className="glass-card p-8 hover:border-white/20 transition-all group">
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-2">Starter</h3>
                <p className="text-white/50 text-sm">Perfect for getting started</p>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-bold">Free</span>
                <span className="text-white/50 ml-2">forever</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-sm text-white/70"><Icons.Check className="w-4 h-4 text-green-500" />3 creator analyses/month</li>
                <li className="flex items-center gap-2 text-sm text-white/70"><Icons.Check className="w-4 h-4 text-green-500" />Basic insights dashboard</li>
                <li className="flex items-center gap-2 text-sm text-white/70"><Icons.Check className="w-4 h-4 text-green-500" />5 affiliate links</li>
                <li className="flex items-center gap-2 text-sm text-white/40"><Icons.X className="w-4 h-4 text-white/20" />AI content suggestions</li>
                <li className="flex items-center gap-2 text-sm text-white/40"><Icons.X className="w-4 h-4 text-white/20" />Priority support</li>
              </ul>
              <button className="w-full btn-glass py-3 group-hover:bg-white/10 transition-colors">Get Started</button>
            </div>

            {/* Pro - Popular */}
            <div className="glass-card p-8 border-2 border-orange-500/50 relative group scale-105 shadow-2xl shadow-orange-500/10">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full text-sm font-bold">Most Popular</div>
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-2">Pro</h3>
                <p className="text-white/50 text-sm">For serious creators</p>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-bold">RM99</span>
                <span className="text-white/50 ml-2">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-sm text-white/70"><Icons.Check className="w-4 h-4 text-green-500" />Unlimited analyses</li>
                <li className="flex items-center gap-2 text-sm text-white/70"><Icons.Check className="w-4 h-4 text-green-500" />Advanced AI insights</li>
                <li className="flex items-center gap-2 text-sm text-white/70"><Icons.Check className="w-4 h-4 text-green-500" />Unlimited affiliates</li>
                <li className="flex items-center gap-2 text-sm text-white/70"><Icons.Check className="w-4 h-4 text-green-500" />AI content calendar</li>
                <li className="flex items-center gap-2 text-sm text-white/70"><Icons.Check className="w-4 h-4 text-green-500" />Priority support</li>
              </ul>
              <button className="w-full btn-shimmer py-3">Start 14-Day Trial</button>
            </div>

            {/* Enterprise */}
            <div className="glass-card p-8 hover:border-white/20 transition-all group">
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-2">Enterprise</h3>
                <p className="text-white/50 text-sm">For agencies & brands</p>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-bold">Custom</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-sm text-white/70"><Icons.Check className="w-4 h-4 text-green-500" />Everything in Pro</li>
                <li className="flex items-center gap-2 text-sm text-white/70"><Icons.Check className="w-4 h-4 text-green-500" />Multi-brand management</li>
                <li className="flex items-center gap-2 text-sm text-white/70"><Icons.Check className="w-4 h-4 text-green-500" />API access</li>
                <li className="flex items-center gap-2 text-sm text-white/70"><Icons.Check className="w-4 h-4 text-green-500" />Custom integrations</li>
                <li className="flex items-center gap-2 text-sm text-white/70"><Icons.Check className="w-4 h-4 text-green-500" />Dedicated account manager</li>
              </ul>
              <button className="w-full btn-glass py-3 group-hover:bg-white/10 transition-colors">Contact Sales</button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass-card p-12 md:p-16 glow-orange animate-pulse-glow relative overflow-hidden border border-orange-500/30">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 via-purple-500/10 to-orange-500/10 opacity-50" />

            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                Ready to Build Your Empire?
              </h2>
              <p className="text-white/60 mb-10 max-w-xl mx-auto text-lg">
                Join 500+ Malaysian F&B creators using AI to grow faster than ever.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/research" className="btn-shimmer px-10 py-4 text-lg shadow-xl shadow-orange-500/20">
                  Start Free Trial
                </Link>
                <Link href="/dashboard" className="btn-glass px-10 py-4 text-lg hover:bg-white/10">
                  View Demo
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 relative z-10 bg-black/40">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center">
                <Icons.ChefHat className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold tracking-tight">TheFamousMarket</span>
            </div>

            <div className="text-sm text-white/40">
              © 2026 TheFamousMarket. Built with 🔥 for Malaysian F&B creators.
            </div>

            <div className="flex items-center gap-6 text-sm text-white/40 font-medium">
              <a href="#" className="hover:text-white transition">Privacy</a>
              <a href="#" className="hover:text-white transition">Terms</a>
              <a href="#" className="hover:text-white transition">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}