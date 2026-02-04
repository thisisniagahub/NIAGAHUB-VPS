"use client";

import { useState, useEffect, useCallback, Fragment } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { Icons } from "./Icons";

interface CommandItem {
    id: string;
    label: string;
    shortcut?: string;
    icon: keyof typeof Icons;
    action?: () => void;
    href?: string;
    category: "navigation" | "action" | "recent";
}

const commands: CommandItem[] = [
    // Navigation
    { id: "dashboard", label: "Dashboard", icon: "Dashboard", href: "/dashboard", category: "navigation" },
    { id: "content", label: "Content Library", icon: "Content", href: "/content", category: "navigation" },
    { id: "affiliates", label: "Affiliate Links", icon: "Affiliate", href: "/affiliates", category: "navigation" },
    { id: "calendar", label: "Content Calendar", icon: "Calendar", href: "/calendar", category: "navigation" },
    { id: "audience", label: "Audience Insights", icon: "Users", href: "/audience", category: "navigation" },
    { id: "research", label: "Research Center", icon: "Research", href: "/research", category: "navigation" },
    { id: "settings", label: "Settings", icon: "Settings", href: "/settings", category: "navigation" },
    // Actions
    { id: "new-content", label: "Create New Content", icon: "Plus", shortcut: "C", category: "action" },
    { id: "new-affiliate", label: "Add Affiliate Link", icon: "Link2", shortcut: "A", category: "action" },
    { id: "schedule-post", label: "Schedule Post", icon: "Clock", shortcut: "S", category: "action" },
];

export function CommandPalette() {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState("");
    const [selectedIndex, setSelectedIndex] = useState(0);
    const router = useRouter();

    const filteredCommands = commands.filter((cmd) =>
        cmd.label.toLowerCase().includes(search.toLowerCase())
    );

    const groupedCommands = {
        navigation: filteredCommands.filter((c) => c.category === "navigation"),
        action: filteredCommands.filter((c) => c.category === "action"),
    };

    const flatFiltered = [...groupedCommands.navigation, ...groupedCommands.action];

    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        // Open command palette
        if ((e.metaKey || e.ctrlKey) && e.key === "k") {
            e.preventDefault();
            setIsOpen((prev) => !prev);
            setSearch("");
            setSelectedIndex(0);
        }

        if (!isOpen) return;

        // Navigate items
        if (e.key === "ArrowDown") {
            e.preventDefault();
            setSelectedIndex((prev) => Math.min(prev + 1, flatFiltered.length - 1));
        }
        if (e.key === "ArrowUp") {
            e.preventDefault();
            setSelectedIndex((prev) => Math.max(prev - 1, 0));
        }

        // Execute selected
        if (e.key === "Enter") {
            e.preventDefault();
            const selected = flatFiltered[selectedIndex];
            if (selected?.href) {
                router.push(selected.href);
                setIsOpen(false);
            } else if (selected?.action) {
                selected.action();
                setIsOpen(false);
            }
        }

        // Close
        if (e.key === "Escape") {
            setIsOpen(false);
        }
    }, [isOpen, flatFiltered, selectedIndex, router]);

    useEffect(() => {
        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [handleKeyDown]);

    useEffect(() => {
        setSelectedIndex(0);
    }, [search]);

    const handleSelect = (cmd: CommandItem) => {
        if (cmd.href) {
            router.push(cmd.href);
        } else if (cmd.action) {
            cmd.action();
        }
        setIsOpen(false);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                        onClick={() => setIsOpen(false)}
                    />

                    {/* Command Palette */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -20 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="fixed top-[20%] left-1/2 -translate-x-1/2 w-full max-w-xl z-50"
                    >
                        <div className="glass-card border border-white/10 overflow-hidden shadow-2xl">
                            {/* Search Input */}
                            <div className="flex items-center gap-3 px-4 py-3 border-b border-white/5">
                                <Icons.Search className="w-5 h-5 text-white/40" />
                                <input
                                    autoFocus
                                    type="text"
                                    placeholder="Search commands..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="flex-1 bg-transparent text-white placeholder:text-white/40 focus:outline-none"
                                />
                                <kbd className="px-2 py-1 text-xs bg-white/5 rounded border border-white/10 text-white/40">
                                    ESC
                                </kbd>
                            </div>

                            {/* Results */}
                            <div className="max-h-80 overflow-y-auto py-2">
                                {/* Navigation */}
                                {groupedCommands.navigation.length > 0 && (
                                    <div className="px-2 mb-2">
                                        <div className="px-2 py-1.5 text-xs text-white/30 uppercase tracking-wider">
                                            Navigation
                                        </div>
                                        {groupedCommands.navigation.map((cmd, idx) => {
                                            const Icon = Icons[cmd.icon] as React.ElementType;
                                            const globalIdx = idx;
                                            return (
                                                <motion.button
                                                    key={cmd.id}
                                                    onClick={() => handleSelect(cmd)}
                                                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition ${selectedIndex === globalIdx
                                                            ? "bg-orange-500/20 text-orange-400"
                                                            : "hover:bg-white/5"
                                                        }`}
                                                    whileHover={{ x: 2 }}
                                                >
                                                    {Icon && <Icon className="w-4 h-4" />}
                                                    <span className="flex-1 text-left">{cmd.label}</span>
                                                    {cmd.shortcut && (
                                                        <kbd className="px-1.5 py-0.5 text-xs bg-white/5 rounded border border-white/10">
                                                            {cmd.shortcut}
                                                        </kbd>
                                                    )}
                                                </motion.button>
                                            );
                                        })}
                                    </div>
                                )}

                                {/* Actions */}
                                {groupedCommands.action.length > 0 && (
                                    <div className="px-2">
                                        <div className="px-2 py-1.5 text-xs text-white/30 uppercase tracking-wider">
                                            Actions
                                        </div>
                                        {groupedCommands.action.map((cmd, idx) => {
                                            const Icon = Icons[cmd.icon] as React.ElementType;
                                            const globalIdx = groupedCommands.navigation.length + idx;
                                            return (
                                                <motion.button
                                                    key={cmd.id}
                                                    onClick={() => handleSelect(cmd)}
                                                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition ${selectedIndex === globalIdx
                                                            ? "bg-orange-500/20 text-orange-400"
                                                            : "hover:bg-white/5"
                                                        }`}
                                                    whileHover={{ x: 2 }}
                                                >
                                                    {Icon && <Icon className="w-4 h-4" />}
                                                    <span className="flex-1 text-left">{cmd.label}</span>
                                                    {cmd.shortcut && (
                                                        <kbd className="px-1.5 py-0.5 text-xs bg-white/5 rounded border border-white/10">
                                                            ⌘{cmd.shortcut}
                                                        </kbd>
                                                    )}
                                                </motion.button>
                                            );
                                        })}
                                    </div>
                                )}

                                {/* No results */}
                                {flatFiltered.length === 0 && (
                                    <div className="px-4 py-8 text-center text-white/40">
                                        No commands found for &quot;{search}&quot;
                                    </div>
                                )}
                            </div>

                            {/* Footer */}
                            <div className="flex items-center justify-between px-4 py-2 border-t border-white/5 text-xs text-white/30">
                                <div className="flex items-center gap-4">
                                    <span className="flex items-center gap-1">
                                        <kbd className="px-1 bg-white/5 rounded">↑</kbd>
                                        <kbd className="px-1 bg-white/5 rounded">↓</kbd>
                                        navigate
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <kbd className="px-1 bg-white/5 rounded">↵</kbd>
                                        select
                                    </span>
                                </div>
                                <span className="flex items-center gap-1">
                                    <kbd className="px-1 bg-white/5 rounded">⌘</kbd>
                                    <kbd className="px-1 bg-white/5 rounded">K</kbd>
                                    to toggle
                                </span>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
