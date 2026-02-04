
"use client";

import { motion } from "framer-motion";
import { Icons } from "@/components/ui/Icons";
import { useState, useEffect } from "react";
import { saveSystemConfig, getSystemConfig } from "@/app/actions/system-config";
import { connectSocialAccount, getSocialAuthUrl } from "@/app/actions/social-connect"; // New action we need to make
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner"; // Assuming sonner or similar toast lib is used, if not we'll use simple alert or add imports later

// Component for the Config Form
function APIConfigModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const [config, setConfig] = useState({
        fbAppId: "",
        fbSecret: "",
        ytClientId: "",
        ytSecret: ""
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isOpen) {
            // Load existing
            const load = async () => {
                const [fbAppId, fbSecret, ytClientId, ytSecret] = await Promise.all([
                    getSystemConfig("NEXT_PUBLIC_FACEBOOK_APP_ID"),
                    getSystemConfig("FACEBOOK_CLIENT_SECRET"),
                    getSystemConfig("NEXT_PUBLIC_YOUTUBE_CLIENT_ID"),
                    getSystemConfig("YOUTUBE_CLIENT_SECRET"),
                ]);
                setConfig({ fbAppId, fbSecret, ytClientId, ytSecret });
            };
            load();
        }
    }, [isOpen]);

    const handleSave = async () => {
        setLoading(true);
        try {
            await Promise.all([
                saveSystemConfig("NEXT_PUBLIC_FACEBOOK_APP_ID", config.fbAppId),
                saveSystemConfig("FACEBOOK_CLIENT_SECRET", config.fbSecret, true),
                saveSystemConfig("NEXT_PUBLIC_YOUTUBE_CLIENT_ID", config.ytClientId),
                saveSystemConfig("YOUTUBE_CLIENT_SECRET", config.ytSecret, true),
            ]);
            toast.success("API Keys Saved Successfully!");
            onClose();
        } catch (e) {
            toast.error("Failed to save keys");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="glass-card border-white/10 text-white sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>API Configuration</DialogTitle>
                </DialogHeader>
                <div className="space-y-6 py-4">
                    <div className="space-y-4">
                        <h4 className="text-sm font-medium text-blue-400 border-b border-white/10 pb-2">Facebook / Instagram</h4>
                        <div className="space-y-2">
                            <Label>App ID</Label>
                            <Input
                                value={config.fbAppId}
                                onChange={e => setConfig({ ...config, fbAppId: e.target.value })}
                                className="bg-white/5 border-white/10 focus:border-blue-500"
                                placeholder="1234567890"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>App Secret</Label>
                            <Input
                                type="password"
                                value={config.fbSecret}
                                onChange={e => setConfig({ ...config, fbSecret: e.target.value })}
                                className="bg-white/5 border-white/10 focus:border-blue-500"
                                placeholder="••••••••••••••••"
                            />
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-sm font-medium text-red-400 border-b border-white/10 pb-2">YouTube (Google)</h4>
                        <div className="space-y-2">
                            <Label>Client ID</Label>
                            <Input
                                value={config.ytClientId}
                                onChange={e => setConfig({ ...config, ytClientId: e.target.value })}
                                className="bg-white/5 border-white/10 focus:border-red-500"
                                placeholder="...apps.googleusercontent.com"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>Client Secret</Label>
                            <Input
                                type="password"
                                value={config.ytSecret}
                                onChange={e => setConfig({ ...config, ytSecret: e.target.value })}
                                className="bg-white/5 border-white/10 focus:border-red-500"
                                placeholder="••••••••••••••••"
                            />
                        </div>
                    </div>
                </div>
                <div className="flex justify-end gap-3">
                    <Button variant="ghost" onClick={onClose} className="hover:bg-white/10">Cancel</Button>
                    <Button
                        onClick={handleSave}
                        disabled={loading}
                        className="bg-gradient-to-r from-amber-500 to-orange-600 text-white hover:opacity-90"
                    >
                        {loading ? "Saving..." : "Save Configuration"}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}

function SourceConfigModal({ isOpen, onClose, platform, onConnect }: { isOpen: boolean; onClose: () => void; platform: string, onConnect: (url: string) => void }) {
    const [url, setUrl] = useState("");

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="glass-card border-white/10 text-white sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Connect Public Source</DialogTitle>
                    <DialogDescription className="text-white/60">
                        Enter the public URL for your {platform} page/channel. We will analyze it to simulate the connection.
                    </DialogDescription>
                </DialogHeader>
                <div className="py-4">
                    <Label className="mb-2 block">Public Link (URL)</Label>
                    <Input
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        placeholder={`https://www.${platform}.com/...`}
                        className="bg-white/5 border-white/10"
                    />
                </div>
                <DialogFooter>
                    <Button variant="ghost" onClick={onClose} className="hover:bg-white/10">Cancel</Button>
                    <Button
                        onClick={() => onConnect(url)}
                        className="bg-blue-600 hover:bg-blue-700 text-white"
                        disabled={!url}
                    >
                        Auto-Connect
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default function StoresPage() {
    const [connecting, setConnecting] = useState<string | null>(null);
    const [showConfig, setShowConfig] = useState(false);
    const [showSourceModal, setShowSourceModal] = useState(false);
    const [activePlatform, setActivePlatform] = useState<string>("");

    const handleConnect = async (platform: string) => {
        setConnecting(platform);

        // Social Platforms use the unified V2 Auth Flow
        if (['facebook', 'instagram', 'youtube'].includes(platform)) {
            try {
                const { url, error } = await getSocialAuthUrl(platform);

                if (url?.includes("mode=manual_source")) {
                    // No API keys found, trigger Source Mode UI
                    setConnecting(null);
                    setActivePlatform(platform);
                    setShowSourceModal(true);
                } else if (url) {
                    // Start OAuth
                    window.location.href = url;
                } else {
                    toast.error("Failed to initiate connection");
                    setConnecting(null);
                }
            } catch (e) {
                toast.error("Connection error");
                setConnecting(null);
            }
            return;
        }

        // Commerce Platforms (Shopee/TikTok) - Placeholder / existing flow
        setTimeout(() => {
            setConnecting(null);
            // In a real app, this would redirect to commerce specific auth
        }, 2000);
    };

    const [platforms, setPlatforms] = useState([
        {
            id: 'shopee',
            name: 'Shopee',
            type: 'COMMERCE',
            icon: Icons.ShoppingBag,
            color: 'text-orange-500',
            bg: 'bg-orange-500',
            border: 'border-orange-500',
            description: 'Sync products, orders, and inventory.',
            connected: false,
            stats: { label: 'Orders Today', value: '0' }
        },
        {
            id: 'tiktok',
            name: 'TikTok Shop',
            type: 'COMMERCE',
            icon: (props: any) => <span className="font-bold text-lg">Tb</span>,
            color: 'text-cyan-400',
            bg: 'bg-black',
            border: 'border-cyan-500',
            description: 'Sync products and live orders.',
            connected: false
        },
        {
            id: 'facebook',
            name: 'Facebook Page',
            type: 'SOCIAL',
            icon: Icons.Facebook,
            color: 'text-blue-500',
            bg: 'bg-blue-600',
            border: 'border-blue-500',
            description: 'Sync posts and page insights.',
            connected: false
        },
        {
            id: 'instagram',
            name: 'Instagram',
            type: 'SOCIAL',
            icon: Icons.Instagram,
            color: 'text-purple-500',
            bg: 'bg-purple-600',
            border: 'border-purple-500',
            description: 'Track followers and media performance.',
            connected: false
        },
        {
            id: 'youtube',
            name: 'YouTube Channel',
            type: 'SOCIAL',
            icon: Icons.Youtube,
            color: 'text-red-500',
            bg: 'bg-red-600',
            border: 'border-red-500',
            description: 'Analytics for videos and subscribers.',
            connected: false
        }
    ]);

    useEffect(() => {
        const loadAccounts = async () => {
            const { getConnectedAccounts } = await import("@/app/actions/social-connect");
            const accounts = await getConnectedAccounts();

            setPlatforms(prev => prev.map(p => {
                const account = accounts.find(a => a.platform === p.id.toUpperCase());
                if (account) {
                    return {
                        ...p,
                        connected: true,
                        stats: { label: 'Status', value: 'Active' }, // We could parse real stats here
                        username: account.username
                    };
                }
                return p;
            }));
        };
        loadAccounts();
    }, []);

    return (
        <div className="space-y-8 p-8 max-w-7xl mx-auto">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-600 bg-clip-text text-transparent">
                        Connections Hub
                    </h1>
                    <p className="text-white/60 mt-2 text-lg">Manage your omnichannel presence.</p>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={() => setShowConfig(true)}
                        className="btn-glass flex items-center gap-2 px-6 py-3 border-amber-500/30 hover:bg-amber-500/10"
                    >
                        <Icons.Settings className="w-5 h-5 text-amber-400" />
                        Configure APIs
                    </button>
                    <button className="btn-shimmer flex items-center gap-2 px-6 py-3">
                        <Icons.RefreshCw className="w-5 h-5" />
                        Sync Everything
                    </button>
                </div>
            </div>

            <APIConfigModal isOpen={showConfig} onClose={() => setShowConfig(false)} />
            <SourceConfigModal
                isOpen={showSourceModal}
                onClose={() => setShowSourceModal(false)}
                platform={activePlatform}
                onConnect={async (url) => {
                    setConnecting(activePlatform);
                    setShowSourceModal(false);
                    try {
                        await connectSocialAccount(activePlatform, url, "SOURCE");
                        toast.success(`Connected ${activePlatform} via Source!`);
                        setConnecting(null);
                        // Trigger refresh or state update here
                        window.location.reload();
                    } catch (e) {
                        toast.error("Failed to connect source");
                        setConnecting(null);
                    }
                }}
            />

            {/* Platform Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {platforms.map((platform) => (
                    <div
                        key={platform.id}
                        className={`glass-card p-6 relative overflow-hidden group ${platform.connected ? 'border-l-4 ' + platform.border : 'border border-white/10 opacity-80 hover:opacity-100'}`}
                    >
                        {/* Background Glow */}
                        {platform.connected && (
                            <div className={`absolute top-0 right-0 p-4 opacity-50 bg-gradient-to-bl from-white/10 to-transparent rounded-bl-3xl`} />
                        )}

                        <div className="flex items-center gap-4 mb-4">
                            <div className={`w-14 h-14 rounded-2xl ${platform.connected ? platform.bg + '/20' : 'bg-white/5'} flex items-center justify-center border border-white/10 shadow-lg`}>
                                <platform.icon className={`w-7 h-7 ${platform.color}`} />
                            </div>
                            <div>
                                <div className="flex items-center gap-2">
                                    <h3 className="text-xl font-bold">{platform.name}</h3>
                                    <span className={`text-[10px] px-2 py-0.5 rounded-full border ${platform.type === 'COMMERCE' ? 'border-green-500/30 text-green-400 bg-green-500/10' : 'border-blue-500/30 text-blue-400 bg-blue-500/10'}`}>
                                        {platform.type}
                                    </span>
                                </div>

                                {platform.connected ? (
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                        <span className="text-xs text-green-400 font-medium">Active</span>
                                    </div>
                                ) : (
                                    <p className="text-xs text-white/40 mt-1">Not Connected</p>
                                )}
                            </div>
                        </div>

                        <p className="text-sm text-white/50 mb-6 h-10">
                            {platform.description}
                        </p>

                        {platform.connected ? (
                            <div className="grid grid-cols-2 gap-3 mb-6">
                                <div className="p-3 rounded-lg bg-white/5">
                                    <p className="text-xs text-white/40 mb-1">{platform.stats?.label || 'Status'}</p>
                                    <p className="text-lg font-bold">{platform.stats?.value || 'Good'}</p>
                                </div>
                                <div className="p-3 rounded-lg bg-white/5">
                                    <p className="text-xs text-white/40 mb-1">Last Sync</p>
                                    <p className="text-sm font-medium mt-1">2m ago</p>
                                </div>
                            </div>
                        ) : null}

                        <div className="mt-auto">
                            {platform.connected ? (
                                <div className="flex gap-3">
                                    <button className="flex-1 btn-glass text-xs py-2">Config</button>
                                    <button className="flex-1 btn-glass text-xs py-2 hover:border-red-500/50 hover:bg-red-500/10 hover:text-red-400">Disconnect</button>
                                </div>
                            ) : (
                                <button
                                    onClick={() => handleConnect(platform.id)}
                                    disabled={!!connecting}
                                    className="btn-glass w-full flex items-center justify-center gap-2 group-hover:border-white/30 transition-all py-3"
                                >
                                    {connecting === platform.id ? (
                                        <Icons.Loader2 className="w-4 h-4 animate-spin" />
                                    ) : (
                                        <Icons.Plus className="w-4 h-4" />
                                    )}
                                    Connect Account
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Sync Activity Log */}
            <div className="glass-card p-6 mt-8">
                <h3 className="font-bold mb-4 flex items-center gap-2 text-lg">
                    <Icons.FileText className="w-5 h-5 text-white/50" />
                    Recent Activity
                </h3>
                <div className="space-y-1">
                    {[1, 2, 3].map((_, i) => (
                        <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition border border-transparent hover:border-white/5">
                            <div className="flex items-center gap-4">
                                <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                                    <Icons.CheckCircle className="w-4 h-4" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-white/90">Product Sync Complete</p>
                                    <p className="text-xs text-white/40">Shopee Store • 2 mins ago</p>
                                </div>
                            </div>
                            <span className="text-green-500 text-xs font-mono bg-green-500/10 px-2 py-1 rounded">+12 Updates</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
