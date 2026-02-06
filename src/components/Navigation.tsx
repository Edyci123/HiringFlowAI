"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Building2,
    FileText,
    Sparkles,
    ChevronRight
} from "lucide-react";

const navItems = [
    {
        name: "Candidate Dashboard",
        href: "/candidate",
        icon: LayoutDashboard,
        description: "Track & Train",
    },
    {
        name: "Business Portal",
        href: "/business",
        icon: Building2,
        description: "AI Recruiter",
    },
    {
        name: "AI Feedback",
        href: "/report/1",
        icon: FileText,
        description: "User Profile",
    },
];

export function Navigation() {
    const pathname = usePathname();

    return (
        <nav className="fixed left-0 top-0 h-screen w-72 glass border-r border-white/5 p-6 z-50">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 mb-12">
                <div className="relative">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center glow">
                        <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <div className="absolute -inset-1 rounded-xl bg-primary-500/20 blur-lg -z-10" />
                </div>
                <div>
                    <h1 className="text-xl font-semibold tracking-tight">PivotTech</h1>
                    <p className="text-xs text-white/40">Bridge the Gap</p>
                </div>
            </Link>

            {/* Navigation Items */}
            <div className="space-y-2">
                {navItems.map((item) => {
                    const isActive = pathname.startsWith(item.href);
                    const Icon = item.icon;

                    return (
                        <Link key={item.href} href={item.href}>
                            <motion.div
                                whileHover={{ x: 4 }}
                                whileTap={{ scale: 0.98 }}
                                className={`
                  relative flex items-center gap-4 px-4 py-3 rounded-xl
                  transition-all duration-200 group cursor-pointer
                  ${isActive
                                        ? "bg-primary-500/10 border border-primary-500/20"
                                        : "hover:bg-white/5 border border-transparent"
                                    }
                `}
                            >
                                {/* Active indicator */}
                                {isActive && (
                                    <motion.div
                                        layoutId="activeIndicator"
                                        className="absolute left-0 w-1 h-8 bg-primary-500 rounded-r-full"
                                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                    />
                                )}

                                <div className={`
                  p-2 rounded-lg transition-colors
                  ${isActive
                                        ? "bg-primary-500/20 text-primary-400"
                                        : "bg-white/5 text-white/60 group-hover:text-white/80"
                                    }
                `}>
                                    <Icon className="w-5 h-5" />
                                </div>

                                <div className="flex-1 min-w-0">
                                    <p className={`text-sm font-medium truncate ${isActive ? "text-white" : "text-white/70"}`}>
                                        {item.name}
                                    </p>
                                    <p className="text-xs text-white/40 truncate">
                                        {item.description}
                                    </p>
                                </div>

                                <ChevronRight className={`
                  w-4 h-4 transition-all
                  ${isActive
                                        ? "text-primary-400 opacity-100"
                                        : "text-white/20 opacity-0 group-hover:opacity-100"
                                    }
                `} />
                            </motion.div>
                        </Link>
                    );
                })}
            </div>

            {/* Bottom section */}
            <div className="absolute bottom-6 left-6 right-6">
                <div className="glass-card p-4">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-sm font-medium">
                            JD
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">John Doe</p>
                            <p className="text-xs text-white/40">Candidate</p>
                        </div>
                    </div>
                    <div className="h-1 rounded-full bg-white/10 overflow-hidden">
                        <div className="h-full w-3/4 bg-gradient-to-r from-primary-500 to-primary-400 rounded-full" />
                    </div>
                    <p className="text-xs text-white/40 mt-2">Profile 75% complete</p>
                </div>
            </div>
        </nav>
    );
}
