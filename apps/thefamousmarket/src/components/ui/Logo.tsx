
import React from 'react';

export const Logo = ({ className = "h-8 w-auto", showText = true }: { className?: string, showText?: boolean }) => {
    return (
        <div className="flex items-center gap-3 select-none">
            <svg
                className={className}
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>
                    <linearGradient id="gold-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#F59E0B" />
                        <stop offset="50%" stopColor="#FCD34D" />
                        <stop offset="100%" stopColor="#D97706" />
                    </linearGradient>
                    <filter id="gold-glow" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation="5" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* Abstract "F" and "M" Monogram - Sleek & Geometric */}
                <path
                    d="M20 20 H50 L60 30 H30 V50 H55 L65 60 H30 V80 L20 90 V20Z"
                    fill="url(#gold-gradient)"
                    filter="url(#gold-glow)"
                    opacity="0.9"
                />
                <path
                    d="M50 20 H80 L90 30 V80 L70 90 L50 70 V20Z"
                    stroke="url(#gold-gradient)"
                    strokeWidth="3"
                    strokeOpacity="0.5"
                />
                <circle cx="75" cy="35" r="5" fill="#FCD34D" filter="url(#gold-glow)" />
            </svg>
            {showText && (
                <span className="font-bold text-xl tracking-tighter bg-gradient-to-r from-amber-400 via-yellow-200 to-amber-500 bg-clip-text text-transparent filter drop-shadow-sm">
                    TheFMSMKT
                </span>
            )}
        </div>
    );
};
