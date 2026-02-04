"use client";

import { motion, Variants, HTMLMotionProps } from "framer-motion";
import { ReactNode, forwardRef } from "react";

// ============ ANIMATION VARIANTS ============

export const fadeIn: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.4 } }
};

export const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

export const fadeInDown: Variants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

export const fadeInLeft: Variants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

export const fadeInRight: Variants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

export const scaleIn: Variants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: "easeOut" } }
};

export const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.1
        }
    }
};

export const staggerItem: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
};

// ============ MOTION COMPONENTS ============

interface MotionDivProps extends HTMLMotionProps<"div"> {
    children: ReactNode;
}

// Fade In component
export const FadeIn = forwardRef<HTMLDivElement, MotionDivProps>(
    ({ children, ...props }, ref) => (
        <motion.div
            ref={ref}
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            {...props}
        >
            {children}
        </motion.div>
    )
);
FadeIn.displayName = "FadeIn";

// Fade In Up component
export const FadeInUp = forwardRef<HTMLDivElement, MotionDivProps>(
    ({ children, ...props }, ref) => (
        <motion.div
            ref={ref}
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            {...props}
        >
            {children}
        </motion.div>
    )
);
FadeInUp.displayName = "FadeInUp";

// Stagger container for list animations
export const StaggerContainer = forwardRef<HTMLDivElement, MotionDivProps>(
    ({ children, ...props }, ref) => (
        <motion.div
            ref={ref}
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            {...props}
        >
            {children}
        </motion.div>
    )
);
StaggerContainer.displayName = "StaggerContainer";

// Stagger item for list items
export const StaggerItem = forwardRef<HTMLDivElement, MotionDivProps>(
    ({ children, ...props }, ref) => (
        <motion.div
            ref={ref}
            variants={staggerItem}
            {...props}
        >
            {children}
        </motion.div>
    )
);
StaggerItem.displayName = "StaggerItem";

// ============ HOVER EFFECTS ============

export const hoverScale = {
    whileHover: { scale: 1.02 },
    whileTap: { scale: 0.98 },
    transition: { type: "spring", stiffness: 400, damping: 17 }
};

export const hoverLift = {
    whileHover: { y: -4, boxShadow: "0 12px 24px -8px rgba(0, 0, 0, 0.3)" },
    transition: { type: "spring", stiffness: 400, damping: 17 }
};

export const hoverGlow = {
    whileHover: { boxShadow: "0 0 30px rgba(249, 115, 22, 0.3)" },
    transition: { duration: 0.3 }
};

// ============ PAGE TRANSITIONS ============

export const pageTransition: Variants = {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
    exit: { opacity: 0, y: -10, transition: { duration: 0.3 } }
};

// Re-export motion for convenience
export { motion, AnimatePresence } from "framer-motion";
