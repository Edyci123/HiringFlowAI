"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
    Sparkles,
    ArrowRight,
    Users,
    Brain,
    Target,
    TrendingUp,
    Shield,
    Zap,
    DollarSign,
    Clock,
    CheckCircle,
    Eye,
    Mic,
    Keyboard,
    AlertTriangle,
    BarChart3,
    Award,
    Lightbulb
} from "lucide-react";
import { GlassCard } from "@/components/GlassCard";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/PageTransition";

const stats = [
    { value: "$8,240", label: "Monthly savings projection", icon: DollarSign },
    { value: "4.5hrs", label: "Average time saved per hire", icon: Clock },
    { value: "80%", label: "Reduction in AI cheating detection", icon: Shield },
    { value: "3x", label: "Faster screening process", icon: Zap },
];

const features = [
    {
        icon: Brain,
        title: "AI-Powered Training",
        description: "Practice behavioral interviews with real-time STAR method feedback",
    },
    {
        icon: Target,
        title: "Skill Matrix Tracking",
        description: "Visualize and improve your soft skills with radar analytics",
    },
    {
        icon: Shield,
        title: "Anti-Cheat Monitoring",
        description: "Ensure authentic interviews with eye-tracking and tool detection",
    },
    {
        icon: TrendingUp,
        title: "Smart Insights",
        description: "Get AI-generated action plans for continuous improvement",
    },
];

export default function Home() {
    return (
        <main className="min-h-screen relative overflow-hidden">
            {/* Hero Section */}
            <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-20">
                {/* Floating Badge */}
                <FadeIn delay={0}>
                    <motion.div
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="mb-8"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary-500/20">
                            <Sparkles className="w-4 h-4 text-primary-400" />
                            <span className="text-sm text-white/80">AI-Powered Hiring Platform</span>
                        </div>
                    </motion.div>
                </FadeIn>

                {/* Main Heading */}
                <FadeIn delay={0.1}>
                    <h1 className="text-5xl md:text-7xl font-bold text-center max-w-4xl mb-6 leading-tight">
                        Bridge the{" "}
                        <span className="gradient-text">Soft-Skill Gap</span>
                        {" "}in Tech
                    </h1>
                </FadeIn>

                <FadeIn delay={0.2}>
                    <p className="text-lg md:text-xl text-white/60 text-center max-w-2xl mb-12">
                        PivotTech connects candidates with AI-powered soft skill training
                        and gives businesses intelligent, bias-free interview insights.
                    </p>
                </FadeIn>

                {/* CTA Buttons */}
                <FadeIn delay={0.3}>
                    <div className="flex flex-col sm:flex-row gap-4 mb-20">
                        <Link href="/candidate">
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="group px-8 py-4 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 
                         text-white font-medium flex items-center gap-3 glow transition-all"
                            >
                                <Users className="w-5 h-5" />
                                I&apos;m a Candidate
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </motion.button>
                        </Link>

                        <Link href="/business">
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="group px-8 py-4 rounded-xl glass border border-white/10 
                         text-white font-medium flex items-center gap-3 hover:border-primary-500/30 transition-all"
                            >
                                <Zap className="w-5 h-5" />
                                I&apos;m a Business
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </motion.button>
                        </Link>
                    </div>
                </FadeIn>

                {/* Stats */}
                <FadeIn delay={0.4}>
                    <div className="flex flex-wrap justify-center gap-12 mb-20">
                        {stats.map((stat, index) => {
                            const Icon = stat.icon;
                            return (
                                <div key={index} className="text-center">
                                    <div className="flex items-center justify-center gap-2 mb-1">
                                        <Icon className="w-5 h-5 text-primary-400" />
                                        <p className="text-3xl md:text-4xl font-bold gradient-text">{stat.value}</p>
                                    </div>
                                    <p className="text-sm text-white/40">{stat.label}</p>
                                </div>
                            );
                        })}
                    </div>
                </FadeIn>

                {/* Features Grid */}
                <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl w-full mb-32">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <StaggerItem key={index}>
                                <GlassCard className="h-full">
                                    <div className="p-2 w-fit rounded-lg bg-primary-500/10 mb-4">
                                        <Icon className="w-6 h-6 text-primary-400" />
                                    </div>
                                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                                    <p className="text-sm text-white/50">{feature.description}</p>
                                </GlassCard>
                            </StaggerItem>
                        );
                    })}
                </StaggerContainer>
            </div>

            {/* ===== FEATURE SHOWCASE SECTIONS ===== */}

            {/* Section 1: The Problem - Wasted Capital */}
            <section className="relative z-10 px-6 py-24 border-t border-white/5">
                <div className="max-w-7xl mx-auto">
                    <FadeIn>
                        <div className="text-center mb-16">
                            <span className="inline-block px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-medium mb-4">
                                THE PROBLEM
                            </span>
                            <h2 className="text-4xl md:text-5xl font-bold mb-6">
                                <span className="text-red-400">Wasted Capital</span> in Technical Hiring
                            </h2>
                            <p className="text-lg text-white/60 max-w-3xl mx-auto">
                                Traditional hiring methods are bleeding companies dry while producing poor results.
                                The cost per candidate is unsustainable.
                            </p>
                        </div>
                    </FadeIn>

                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <FadeIn delay={0.2}>
                            <div className="space-y-8">
                                <GlassCard className="border-red-500/20 hover:border-red-500/40 transition-all">
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 rounded-xl bg-red-500/10">
                                            <DollarSign className="w-8 h-8 text-red-400" />
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-bold text-red-400 mb-2">$500+ per candidate</h3>
                                            <p className="text-white/60">
                                                Basic screening costs alone. With on-sites: <span className="text-red-300 font-semibold">$1-2k at outsourcing companies</span>,
                                                <span className="text-red-300 font-semibold"> $3-5k at product companies</span>.
                                            </p>
                                        </div>
                                    </div>
                                </GlassCard>

                                <GlassCard className="border-orange-500/20 hover:border-orange-500/40 transition-all">
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 rounded-xl bg-orange-500/10">
                                            <AlertTriangle className="w-8 h-8 text-orange-400" />
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-bold text-orange-400 mb-2">85% cheating with AI</h3>
                                            <p className="text-white/60">
                                                Traditional tests are obsolete—trivially easy to cheat with AI tools.
                                                Your screening process is likely compromised.
                                            </p>
                                        </div>
                                    </div>
                                </GlassCard>

                                <GlassCard className="border-emerald-500/20 hover:border-emerald-500/40 transition-all">
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 rounded-xl bg-emerald-500/10">
                                            <CheckCircle className="w-8 h-8 text-emerald-400" />
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-bold text-emerald-400 mb-2">We reduce this by 80%</h3>
                                            <p className="text-white/60">
                                                Our AI-powered correlation algorithms detect cheating in real-time,
                                                saving you from costly bad hires.
                                            </p>
                                        </div>
                                    </div>
                                </GlassCard>
                            </div>
                        </FadeIn>

                        <FadeIn delay={0.4}>
                            <div className="relative">
                                <div className="absolute -inset-4 bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-3xl blur-2xl opacity-50"></div>
                                <GlassCard className="relative overflow-hidden p-0">
                                    <div className="p-6 border-b border-white/5">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 rounded-lg bg-red-500/20">
                                                <AlertTriangle className="w-5 h-5 text-red-400" />
                                            </div>
                                            <span className="text-white/80 font-medium">Cost Analysis Dashboard</span>
                                        </div>
                                    </div>
                                    <div className="p-6 space-y-4">
                                        <div className="flex justify-between items-center p-4 rounded-xl bg-white/5">
                                            <span className="text-white/60">Screening per candidate</span>
                                            <span className="text-xl font-bold text-red-400">$500+</span>
                                        </div>
                                        <div className="flex justify-between items-center p-4 rounded-xl bg-white/5">
                                            <span className="text-white/60">On-site (outsourcing)</span>
                                            <span className="text-xl font-bold text-orange-400">$1-2k</span>
                                        </div>
                                        <div className="flex justify-between items-center p-4 rounded-xl bg-white/5">
                                            <span className="text-white/60">On-site (product co)</span>
                                            <span className="text-xl font-bold text-red-400">$3-5k</span>
                                        </div>
                                        <div className="mt-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                                            <div className="flex justify-between items-center">
                                                <span className="text-emerald-400 font-medium">PivotTech Savings</span>
                                                <span className="text-2xl font-bold text-emerald-400">-80%</span>
                                            </div>
                                        </div>
                                    </div>
                                </GlassCard>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </section>

            {/* Section 2: For Candidates - Skill Matrix & Job Tracker */}
            <section className="relative z-10 px-6 py-24 border-t border-white/5">
                <div className="max-w-7xl mx-auto">
                    <FadeIn>
                        <div className="text-center mb-16">
                            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-4">
                                FOR CANDIDATES
                            </span>
                            <h2 className="text-4xl md:text-5xl font-bold mb-6">
                                Track, Train & <span className="gradient-text">Transform</span>
                            </h2>
                            <p className="text-lg text-white/60 max-w-3xl mx-auto">
                                Our intelligent dashboard helps you visualize your skills, track applications,
                                and prepare for interviews with AI-powered training.
                            </p>
                        </div>
                    </FadeIn>

                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <FadeIn delay={0.2}>
                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                transition={{ duration: 0.3 }}
                                className="relative group"
                            >
                                <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur-2xl opacity-50 group-hover:opacity-70 transition-opacity"></div>
                                <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                                    <Image
                                        src="/image1.png"
                                        alt="Candidate Dashboard - Job Tracker and Skill Matrix"
                                        width={800}
                                        height={500}
                                        className="w-full h-auto"
                                    />
                                </div>
                            </motion.div>
                        </FadeIn>

                        <FadeIn delay={0.4}>
                            <div className="space-y-6">
                                <GlassCard className="border-blue-500/20 hover:border-blue-500/40 transition-all">
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 rounded-xl bg-blue-500/10">
                                            <BarChart3 className="w-6 h-6 text-blue-400" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold mb-2">Job Tracker</h3>
                                            <p className="text-white/60">
                                                Kanban-style application tracking from Applied → Interviewing → Offer.
                                                Never lose track of where you stand with real-time skill prep indicators.
                                            </p>
                                        </div>
                                    </div>
                                </GlassCard>

                                <GlassCard className="border-purple-500/20 hover:border-purple-500/40 transition-all">
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 rounded-xl bg-purple-500/10">
                                            <Target className="w-6 h-6 text-purple-400" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold mb-2">Skill Matrix Visualization</h3>
                                            <p className="text-white/60">
                                                Radar chart analytics for Communication, Leadership, Empathy, Problem Solving,
                                                Technical, and Collaboration skills—all scored with AI precision.
                                            </p>
                                        </div>
                                    </div>
                                </GlassCard>

                                <GlassCard className="border-cyan-500/20 hover:border-cyan-500/40 transition-all">
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 rounded-xl bg-cyan-500/10">
                                            <Brain className="w-6 h-6 text-cyan-400" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold mb-2">Behavioral Prep Focus</h3>
                                            <p className="text-white/60">
                                                Daily focus areas tailored to your upcoming interviews. Our algorithm
                                                identifies your weak spots and prioritizes preparation accordingly.
                                            </p>
                                        </div>
                                    </div>
                                </GlassCard>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </section>

            {/* Section 3: For Businesses - AI Interview Room & ROI */}
            <section className="relative z-10 px-6 py-24 border-t border-white/5 bg-gradient-to-b from-transparent to-primary-900/5">
                <div className="max-w-7xl mx-auto">
                    <FadeIn>
                        <div className="text-center mb-16">
                            <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium mb-4">
                                FOR BUSINESSES
                            </span>
                            <h2 className="text-4xl md:text-5xl font-bold mb-6">
                                Hire Smarter, <span className="text-emerald-400">Save More</span>
                            </h2>
                            <p className="text-lg text-white/60 max-w-3xl mx-auto">
                                Our Business Portal delivers AI-powered recruiting intelligence with real-time ROI tracking.
                                See exactly how much you&apos;re saving with every hire.
                            </p>
                        </div>
                    </FadeIn>

                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <FadeIn delay={0.2} className="order-2 lg:order-1">
                            <div className="space-y-6">
                                <GlassCard className="border-emerald-500/20 hover:border-emerald-500/40 transition-all">
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 rounded-xl bg-emerald-500/10">
                                            <DollarSign className="w-6 h-6 text-emerald-400" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold mb-2">Real-Time ROI Calculator</h3>
                                            <p className="text-white/60">
                                                Track time saved (4.5 hours average), cost reduction per session (~$342),
                                                and monthly savings projections ($8,240+ with 24% growth).
                                            </p>
                                        </div>
                                    </div>
                                </GlassCard>

                                <GlassCard className="border-primary-500/20 hover:border-primary-500/40 transition-all">
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 rounded-xl bg-primary-500/10">
                                            <Users className="w-6 h-6 text-primary-400" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold mb-2">Applicant Overview Dashboard</h3>
                                            <p className="text-white/60">
                                                View all candidates at a glance with AI scores, soft skills %, technical %,
                                                and status tracking from Applied to Offer Extended.
                                            </p>
                                        </div>
                                    </div>
                                </GlassCard>

                                <GlassCard className="border-yellow-500/20 hover:border-yellow-500/40 transition-all">
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 rounded-xl bg-yellow-500/10">
                                            <Eye className="w-6 h-6 text-yellow-400" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold mb-2">AI Interview Room</h3>
                                            <p className="text-white/60">
                                                Live recording with &quot;Eyes On Screen&quot; monitoring, real-time transcription,
                                                and AI analysis—all in one seamless interface.
                                            </p>
                                        </div>
                                    </div>
                                </GlassCard>
                            </div>
                        </FadeIn>

                        <FadeIn delay={0.4} className="order-1 lg:order-2">
                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                transition={{ duration: 0.3 }}
                                className="relative group"
                            >
                                <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500/20 to-primary-500/20 rounded-3xl blur-2xl opacity-50 group-hover:opacity-70 transition-opacity"></div>
                                <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                                    <Image
                                        src="/image2.png"
                                        alt="Business Portal - AI-Powered Recruiting Intelligence"
                                        width={800}
                                        height={500}
                                        className="w-full h-auto"
                                    />
                                </div>
                            </motion.div>
                        </FadeIn>
                    </div>
                </div>
            </section>

            {/* Section 4: The Secret Sauce - Anti-Cheat Algorithm */}
            <section className="relative z-10 px-6 py-24 border-t border-white/5">
                <div className="max-w-7xl mx-auto">
                    <FadeIn>
                        <div className="text-center mb-16">
                            <span className="inline-block px-4 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-400 text-sm font-medium mb-4">
                                THE SECRET SAUCE
                            </span>
                            <h2 className="text-4xl md:text-5xl font-bold mb-6">
                                Why It&apos;s <span className="text-pink-400">Impossible to Clone</span>
                            </h2>
                            <p className="text-lg text-white/60 max-w-3xl mx-auto">
                                Our proprietary correlation engine links multiple data streams to detect suspicious activity
                                that simple proctoring tools miss.
                            </p>
                        </div>
                    </FadeIn>

                    <div className="grid lg:grid-cols-3 gap-8 mb-12">
                        <FadeIn delay={0.2}>
                            <GlassCard className="border-pink-500/20 hover:border-pink-500/40 transition-all h-full">
                                <div className="flex flex-col items-center text-center">
                                    <div className="p-4 rounded-2xl bg-pink-500/10 mb-4">
                                        <Mic className="w-8 h-8 text-pink-400" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-2">Audio Stream</h3>
                                    <p className="text-white/60">
                                        Real-time transcripts analyzed for speech patterns, hesitations,
                                        and consistency with typing behavior.
                                    </p>
                                </div>
                            </GlassCard>
                        </FadeIn>

                        <FadeIn delay={0.3}>
                            <GlassCard className="border-purple-500/20 hover:border-purple-500/40 transition-all h-full">
                                <div className="flex flex-col items-center text-center">
                                    <div className="p-4 rounded-2xl bg-purple-500/10 mb-4">
                                        <Keyboard className="w-8 h-8 text-purple-400" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-2">Keystroke Stream</h3>
                                    <p className="text-white/60">
                                        Event timestamps track typing rhythm. Sudden bursts of perfect code?
                                        That&apos;s a red flag our algorithm catches.
                                    </p>
                                </div>
                            </GlassCard>
                        </FadeIn>

                        <FadeIn delay={0.4}>
                            <GlassCard className="border-red-500/20 hover:border-red-500/40 transition-all h-full">
                                <div className="flex flex-col items-center text-center">
                                    <div className="p-4 rounded-2xl bg-red-500/10 mb-4">
                                        <AlertTriangle className="w-8 h-8 text-red-400" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-2">Correlation Engine</h3>
                                    <p className="text-white/60">
                                        Links keystroke timestamps with audio transcripts. Code written without
                                        explanation? Logic gaps detected instantly.
                                    </p>
                                </div>
                            </GlassCard>
                        </FadeIn>
                    </div>

                    <FadeIn delay={0.5}>
                        <GlassCard className="max-w-4xl mx-auto border-primary-500/20">
                            <div className="flex flex-col md:flex-row items-center gap-8 p-4">
                                <div className="flex-1">
                                    <h3 className="text-2xl font-bold mb-4">How It Works</h3>
                                    <p className="text-white/60 mb-4">
                                        We link <span className="text-primary-400 font-semibold">keystroke timestamps</span> with{" "}
                                        <span className="text-primary-400 font-semibold">audio transcripts</span> to detect logic gaps.
                                    </p>
                                    <p className="text-white/60">
                                        If you write code without explaining it, the AI flags it as{" "}
                                        <span className="text-red-400 font-semibold">Suspicious Activity</span>.
                                        Simple copy-paste from ChatGPT? We&apos;ll know.
                                    </p>
                                </div>
                                <div className="flex flex-col gap-3">
                                    <div className="flex items-center gap-3 px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/20">
                                        <span className="text-red-400 text-sm font-medium">❌ 85% cheating with AI</span>
                                    </div>
                                    <div className="flex items-center gap-3 px-4 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                                        <span className="text-emerald-400 text-sm font-medium">✓ We reduce this by 80%</span>
                                    </div>
                                </div>
                            </div>
                        </GlassCard>
                    </FadeIn>
                </div>
            </section>

            {/* Section 5: AI Feedback & Insights */}
            <section className="relative z-10 px-6 py-24 border-t border-white/5">
                <div className="max-w-7xl mx-auto">
                    <FadeIn>
                        <div className="text-center mb-16">
                            <span className="inline-block px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm font-medium mb-4">
                                AI INSIGHTS
                            </span>
                            <h2 className="text-4xl md:text-5xl font-bold mb-6">
                                Detailed Feedback & <span className="text-amber-400">Action Plans</span>
                            </h2>
                            <p className="text-lg text-white/60 max-w-3xl mx-auto">
                                Every interview generates comprehensive AI analysis with strengths, growth areas,
                                and personalized improvement recommendations.
                            </p>
                        </div>
                    </FadeIn>

                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <FadeIn delay={0.2}>
                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                transition={{ duration: 0.3 }}
                                className="relative group"
                            >
                                <div className="absolute -inset-4 bg-gradient-to-r from-amber-500/20 to-orange-500/20 rounded-3xl blur-2xl opacity-50 group-hover:opacity-70 transition-opacity"></div>
                                <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                                    <Image
                                        src="/image3.png"
                                        alt="AI Feedback Report - Strengths and Growth Areas"
                                        width={800}
                                        height={500}
                                        className="w-full h-auto"
                                    />
                                </div>
                            </motion.div>
                        </FadeIn>

                        <FadeIn delay={0.4}>
                            <div className="space-y-6">
                                <GlassCard className="border-amber-500/20 hover:border-amber-500/40 transition-all">
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 rounded-xl bg-amber-500/10">
                                            <Award className="w-6 h-6 text-amber-400" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold mb-2">Strength Analysis</h3>
                                            <p className="text-white/60">
                                                AI identifies top performance areas: Active Listening (95%),
                                                Clear Technical Communication (92%), Leadership Experience (89%),
                                                and Empathy in Conflict Resolution (88%).
                                            </p>
                                        </div>
                                    </div>
                                </GlassCard>

                                <GlassCard className="border-orange-500/20 hover:border-orange-500/40 transition-all">
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 rounded-xl bg-orange-500/10">
                                            <TrendingUp className="w-6 h-6 text-orange-400" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold mb-2">Growth Areas</h3>
                                            <p className="text-white/60">
                                                Detailed metrics on improvement opportunities: Speaking pace (140 words/min,
                                                optimal is 120-130), filler word usage, and quantifiable result presentation.
                                            </p>
                                        </div>
                                    </div>
                                </GlassCard>

                                <GlassCard className="border-teal-500/20 hover:border-teal-500/40 transition-all">
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 rounded-xl bg-teal-500/10">
                                            <Lightbulb className="w-6 h-6 text-teal-400" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold mb-2">AI-Generated Action Plan</h3>
                                            <p className="text-white/60">
                                                Personalized improvement roadmap with specific tips:
                                                &quot;Practice pausing between key points&quot;, &quot;Replace filler words with brief pauses&quot;,
                                                &quot;Prepare 2-3 statistics for each major accomplishment&quot;.
                                            </p>
                                        </div>
                                    </div>
                                </GlassCard>

                                <GlassCard className="border-cyan-500/20 hover:border-cyan-500/40 transition-all">
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 rounded-xl bg-cyan-500/10">
                                            <Sparkles className="w-6 h-6 text-cyan-400" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold mb-2">Video Highlight Reel</h3>
                                            <p className="text-white/60">
                                                Timestamped key moments: Strong leadership examples, clear STAR method usage,
                                                technical depth demonstrations, and areas needing review.
                                            </p>
                                        </div>
                                    </div>
                                </GlassCard>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </section>

            {/* Final CTA Section */}
            <section className="relative z-10 px-6 py-24 border-t border-white/5">
                <div className="max-w-4xl mx-auto text-center">
                    <FadeIn>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            Ready to Transform Your <span className="gradient-text">Hiring Process</span>?
                        </h2>
                        <p className="text-lg text-white/60 mb-12 max-w-2xl mx-auto">
                            Join companies saving thousands per hire while finding the best talent.
                            Candidates: Level up your soft skills with AI-powered training.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link href="/candidate">
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="group px-8 py-4 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 
                             text-white font-medium flex items-center gap-3 glow transition-all"
                                >
                                    <Users className="w-5 h-5" />
                                    Start as Candidate
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </motion.button>
                            </Link>

                            <Link href="/business">
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="group px-8 py-4 rounded-xl glass border border-white/10 
                             text-white font-medium flex items-center gap-3 hover:border-primary-500/30 transition-all"
                                >
                                    <Zap className="w-5 h-5" />
                                    Start as Business
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </motion.button>
                            </Link>
                        </div>
                    </FadeIn>
                </div>
            </section>
        </main>
    );
}
