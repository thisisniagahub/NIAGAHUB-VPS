"use client";

import { ReactNode } from "react";

interface MarqueeProps {
    children: ReactNode;
    direction?: "left" | "right";
    speed?: number;
    pauseOnHover?: boolean;
    className?: string;
}

export function Marquee({
    children,
    direction = "left",
    speed = 30,
    pauseOnHover = true,
    className = "",
}: MarqueeProps) {
    return (
        <div
            className={`marquee-container overflow-hidden ${className}`}
            // eslint-disable-next-line
            style={
                {
                    "--marquee-speed": `${speed}s`,
                    "--marquee-direction": direction === "left" ? "normal" : "reverse",
                } as React.CSSProperties
            }
        >
            <div
                className={`marquee-content flex gap-8 ${pauseOnHover ? "hover:[animation-play-state:paused]" : ""}`}
            >
                {/* Original content */}
                <div className="flex gap-8 shrink-0">{children}</div>
                {/* Duplicate for seamless loop */}
                <div className="flex gap-8 shrink-0" aria-hidden="true">
                    {children}
                </div>
            </div>
        </div>
    );
}

// Testimonial card for marquee
interface TestimonialProps {
    name: string;
    role: string;
    content: string;
    avatar?: string;
    rating?: number;
}

export function TestimonialCard({
    name,
    role,
    content,
    avatar,
    rating = 5,
}: TestimonialProps) {
    return (
        <div className="glass-card p-6 w-80 shrink-0 hover:border-orange-500/30 transition-all duration-300">
            <div className="flex gap-1 mb-3">
                {Array.from({ length: rating }).map((_, i) => (
                    <svg
                        key={i}
                        className="w-4 h-4 text-orange-500 fill-current"
                        viewBox="0 0 20 20"
                    >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                ))}
            </div>
            <p className="text-white/70 text-sm mb-4 line-clamp-3">{content}</p>
            <div className="flex items-center gap-3">
                {avatar ? (
                    <img
                        src={avatar}
                        alt={name}
                        className="w-10 h-10 rounded-full object-cover"
                    />
                ) : (
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                        {name.charAt(0)}
                    </div>
                )}
                <div>
                    <p className="text-white font-medium text-sm">{name}</p>
                    <p className="text-white/50 text-xs">{role}</p>
                </div>
            </div>
        </div>
    );
}

// Logo item for partner marquee
interface LogoProps {
    name: string;
    logo?: string;
}

export function LogoItem({ name, logo }: LogoProps) {
    return (
        <div className="flex items-center gap-2 px-6 py-3 glass rounded-lg shrink-0 hover:bg-white/5 transition-colors">
            {logo ? (
                <img src={logo} alt={name} className="h-6 w-auto opacity-70" />
            ) : (
                <span className="text-white/50 font-medium">{name}</span>
            )}
        </div>
    );
}
