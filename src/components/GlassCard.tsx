"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlassCardProps {
    children: ReactNode;
    className?: string;
    hover?: boolean;
    padding?: "none" | "sm" | "md" | "lg";
}

const paddingClasses = {
    none: "",
    sm: "p-4",
    md: "p-6",
    lg: "p-8",
};

export function GlassCard({
    children,
    className = "",
    hover = true,
    padding = "md"
}: GlassCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            className={`
        glass-card 
        ${hover ? "glass-card-hover" : ""} 
        ${paddingClasses[padding]}
        ${className}
      `}
        >
            {children}
        </motion.div>
    );
}

interface GlassPanelProps {
    children: ReactNode;
    className?: string;
}

export function GlassPanel({ children, className = "" }: GlassPanelProps) {
    return (
        <div className={`glass rounded-2xl ${className}`}>
            {children}
        </div>
    );
}
