"use client";

import { useRef, useState, MouseEvent, ReactNode } from "react";

interface SpotlightCardProps {
    children: ReactNode;
    className?: string;
    spotlightColor?: string;
}

export function SpotlightCard({
    children,
    className = "",
    spotlightColor = "rgba(249, 115, 22, 0.15)",
}: SpotlightCardProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        if (!containerRef.current) return;

        const rect = containerRef.current.getBoundingClientRect();
        setPosition({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
    };

    return (
        <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
            className={`relative overflow-hidden ${className}`}
            style={{
                // eslint-disable-next-line
                background: isHovering
                    ? `radial-gradient(600px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 40%)`
                    : undefined,
            }}
        >
            {children}
        </div>
    );
}

// 3D Tilt Card effect
interface TiltCardProps {
    children: ReactNode;
    className?: string;
    tiltAmount?: number;
}

export function TiltCard({
    children,
    className = "",
    tiltAmount = 10,
}: TiltCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [transform, setTransform] = useState("");

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;

        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -tiltAmount;
        const rotateY = ((x - centerX) / centerX) * tiltAmount;

        setTransform(
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`
        );
    };

    const handleMouseLeave = () => {
        setTransform("perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)");
    };

    return (
        <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={`transition-transform duration-200 ease-out ${className}`}
            className={`transition-transform duration-200 ease-out ${className}`}
            // eslint-disable-next-line
            style={{ transform }}
        >
            {children}
        </div>
    );
}

// Animated Border Beam
export function BorderBeam({
    children,
    className = "",
    duration = 3,
}: {
    children: ReactNode;
    className?: string;
    duration?: number;
}) {
    return (
        <div className={`relative ${className}`}>
            <div
                className="absolute inset-0 rounded-xl overflow-hidden gradient-border-beam animate-border-beam p-[1px]"
                // eslint-disable-next-line
                style={{ "--duration": duration } as React.CSSProperties}
            >
                <div className="absolute inset-[1px] rounded-xl bg-[hsl(224,71%,4%)]" />
            </div>
            <div className="relative">{children}</div>
        </div>
    );
}
