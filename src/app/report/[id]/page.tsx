"use client";

import { motion } from "framer-motion";
import {
    User,
    Play,
    Pause,
    SkipBack,
    SkipForward,
    Volume2,
    Maximize,
    Star,
    TrendingUp,
    TrendingDown,
    Target,
    CheckCircle2,
    Circle,
    ArrowRight,
    Sparkles,
    MessageSquare,
    Lightbulb,
    Award,
    AlertCircle,
    Clock,
    Zap,
    Brain,
    Heart,
    Users
} from "lucide-react";
import { GlassCard } from "@/components/GlassCard";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/PageTransition";
import { useState } from "react";

// Mock candidate data
const candidateProfile = {
    name: "Sarah Chen",
    role: "Senior Frontend Engineer",
    company: "Applied for: Stripe",
    avatar: "SC",
    email: "sarah.chen@email.com",
    location: "San Francisco, CA",
    experience: "8 years",
    interviewDate: "Feb 2, 2026",
    overallScore: 94,
    color: "from-emerald-500 to-teal-600",
};

const videoHighlights = [
    { time: "02:15", title: "Strong leadership example", type: "strength", thumbnail: "Leading a cross-functional team" },
    { time: "05:42", title: "Clear STAR method usage", type: "strength", thumbnail: "Project situation explained clearly" },
    { time: "08:30", title: "Technical depth", type: "strength", thumbnail: "System design explanation" },
    { time: "12:18", title: "Speaking pace - review", type: "improvement", thumbnail: "Fast-paced response section" },
];

const strengths = [
    {
        icon: MessageSquare,
        title: "Strong Active Listening",
        description: "Consistently acknowledged questions before responding, asked clarifying questions when needed.",
        score: 95,
    },
    {
        icon: Brain,
        title: "Clear Technical Communication",
        description: "Explained complex concepts in accessible terms without oversimplifying.",
        score: 92,
    },
    {
        icon: Users,
        title: "Leadership Experience",
        description: "Provided concrete examples of leading teams through challenging situations.",
        score: 89,
    },
    {
        icon: Heart,
        title: "Empathy in Conflict Resolution",
        description: "Demonstrated understanding of different perspectives when discussing team conflicts.",
        score: 88,
    },
];

const growthAreas = [
    {
        icon: Clock,
        title: "Pacing: 140 words/min",
        description: "Speaking slightly too fast. Optimal range is 120-130 words/min for clarity.",
        severity: "medium",
        recommendation: "Practice pausing between key points to let information sink in.",
    },
    {
        icon: Zap,
        title: "Filler Words",
        description: "Used \"um\" and \"like\" 12 times during the 45-minute session.",
        severity: "low",
        recommendation: "Replace filler words with brief pauses for a more polished delivery.",
    },
    {
        icon: Target,
        title: "Quantifiable Results",
        description: "3 out of 5 examples lacked specific metrics or outcomes.",
        severity: "medium",
        recommendation: "Prepare 2-3 statistics for each major accomplishment.",
    },
];

const actionPlan = [
    {
        step: 1,
        title: "Practice System Design Explanations",
        description: "Focus on breaking down complex architectures into digestible chunks. Use the whiteboard feature in practice mode.",
        duration: "2-3 sessions",
        priority: "high",
        completed: false,
    },
    {
        step: 2,
        title: "Tone Down Technical Jargon",
        description: "When explaining technical decisions, practice the \"ELI5\" approach before diving into details.",
        duration: "1-2 sessions",
        priority: "medium",
        completed: false,
    },
    {
        step: 3,
        title: "Develop Quantified Stories",
        description: "Revisit your top 5 career achievements and add specific metrics: team size, timeline, % improvements, cost savings.",
        duration: "30 minutes prep",
        priority: "high",
        completed: true,
    },
    {
        step: 4,
        title: "Pacing Exercises",
        description: "Record yourself answering behavioral questions. Target 120-130 words/minute with natural pauses.",
        duration: "4-5 sessions",
        priority: "medium",
        completed: false,
    },
];

function VideoPlayer() {
    const [isPlaying, setIsPlaying] = useState(false);
    const [progress, setProgress] = useState(35);

    return (
        <GlassCard padding="none" className="overflow-hidden">
            {/* Video Container */}
            <div className="aspect-video bg-gradient-to-br from-gray-900 to-gray-800 relative">
                {/* Placeholder content */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-500/20 to-purple-600/20 flex items-center justify-center mx-auto mb-4">
                            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-3xl font-bold text-white">
                                SC
                            </div>
                        </div>
                        <p className="text-white/60 text-sm">Interview Recording</p>
                        <p className="text-white/40 text-xs">Feb 2, 2026 • 45:32</p>
                    </div>
                </div>

                {/* Play button overlay */}
                {!isPlaying && (
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setIsPlaying(true)}
                        className="absolute inset-0 flex items-center justify-center"
                    >
                        <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
                            <Play className="w-8 h-8 text-white ml-1" />
                        </div>
                    </motion.button>
                )}

                {/* Highlight markers on timeline preview */}
                <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-black/80 to-transparent">
                    {videoHighlights.map((highlight, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className={`absolute bottom-3 w-2 h-2 rounded-full ${highlight.type === "strength" ? "bg-emerald-500" : "bg-amber-500"
                                }`}
                            style={{ left: `${10 + index * 22}%` }}
                            title={highlight.title}
                        />
                    ))}
                </div>
            </div>

            {/* Controls */}
            <div className="p-4 border-t border-white/10">
                <div className="flex items-center gap-4 mb-3">
                    <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                        <SkipBack className="w-4 h-4 text-white/60" />
                    </button>
                    <button
                        onClick={() => setIsPlaying(!isPlaying)}
                        className="p-3 rounded-full bg-primary-500 hover:bg-primary-600 transition-colors"
                    >
                        {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                    </button>
                    <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                        <SkipForward className="w-4 h-4 text-white/60" />
                    </button>
                    <div className="flex-1 mx-4">
                        <div className="h-1 rounded-full bg-white/10 cursor-pointer">
                            <motion.div
                                className="h-full rounded-full bg-primary-500 relative"
                                style={{ width: `${progress}%` }}
                            >
                                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white shadow-lg" />
                            </motion.div>
                        </div>
                    </div>
                    <span className="text-xs text-white/40 w-20">15:52 / 45:32</span>
                    <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                        <Volume2 className="w-4 h-4 text-white/60" />
                    </button>
                    <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                        <Maximize className="w-4 h-4 text-white/60" />
                    </button>
                </div>
            </div>

            {/* Highlight Reel */}
            <div className="p-4 border-t border-white/10">
                <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
                    <Star className="w-4 h-4 text-amber-400" />
                    Video Highlight Reel
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {videoHighlights.map((highlight, index) => (
                        <motion.button
                            key={index}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-left"
                        >
                            <div className="flex items-center gap-2 mb-1">
                                <span className="text-xs text-primary-400">{highlight.time}</span>
                                <div className={`w-1.5 h-1.5 rounded-full ${highlight.type === "strength" ? "bg-emerald-500" : "bg-amber-500"
                                    }`} />
                            </div>
                            <p className="text-xs text-white/70 line-clamp-2">{highlight.title}</p>
                        </motion.button>
                    ))}
                </div>
            </div>
        </GlassCard>
    );
}

function StrengthCard({ strength, index }: { strength: typeof strengths[0]; index: number }) {
    const Icon = strength.icon;

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-card glass-card-hover p-4"
        >
            <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-emerald-500/20">
                    <Icon className="w-5 h-5 text-emerald-400" />
                </div>
                <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                        <h4 className="font-medium text-sm">{strength.title}</h4>
                        <span className="text-sm font-semibold text-emerald-400">{strength.score}%</span>
                    </div>
                    <p className="text-xs text-white/50">{strength.description}</p>
                </div>
            </div>
        </motion.div>
    );
}

function GrowthAreaCard({ area, index }: { area: typeof growthAreas[0]; index: number }) {
    const Icon = area.icon;
    const severityColor = area.severity === "high"
        ? "bg-rose-500/20 text-rose-400"
        : area.severity === "medium"
            ? "bg-amber-500/20 text-amber-400"
            : "bg-blue-500/20 text-blue-400";

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-card p-4"
        >
            <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg ${severityColor.split(" ")[0]}`}>
                    <Icon className={`w-5 h-5 ${severityColor.split(" ")[1]}`} />
                </div>
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium text-sm">{area.title}</h4>
                        <span className={`px-2 py-0.5 rounded-full text-xs ${severityColor}`}>
                            {area.severity}
                        </span>
                    </div>
                    <p className="text-xs text-white/50 mb-2">{area.description}</p>
                    <div className="flex items-start gap-2 p-2 rounded-lg bg-white/5">
                        <Lightbulb className="w-3 h-3 text-amber-400 mt-0.5 flex-shrink-0" />
                        <p className="text-xs text-white/60">{area.recommendation}</p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

export default function AIFeedbackReport({ params }: { params: { id: string } }) {
    return (
        <div className="space-y-8">
            {/* Header */}
            <FadeIn>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${candidateProfile.color} flex items-center justify-center text-white text-2xl font-bold`}>
                            {candidateProfile.avatar}
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold">{candidateProfile.name}</h1>
                            <p className="text-white/50">{candidateProfile.role} • {candidateProfile.company}</p>
                            <div className="flex items-center gap-4 mt-2 text-xs text-white/40">
                                <span>{candidateProfile.location}</span>
                                <span>•</span>
                                <span>{candidateProfile.experience} experience</span>
                                <span>•</span>
                                <span>Interviewed {candidateProfile.interviewDate}</span>
                            </div>
                        </div>
                    </div>

                    <GlassCard padding="sm" className="text-center">
                        <p className="text-xs text-white/40 mb-1">Overall AI Score</p>
                        <div className="text-4xl font-bold gradient-text">{candidateProfile.overallScore}</div>
                        <div className="flex items-center justify-center gap-1 mt-1 text-emerald-400 text-xs">
                            <TrendingUp className="w-3 h-3" />
                            <span>Top 5%</span>
                        </div>
                    </GlassCard>
                </div>
            </FadeIn>

            {/* Video Player */}
            <FadeIn delay={0.1}>
                <VideoPlayer />
            </FadeIn>

            {/* AI Insights */}
            <FadeIn delay={0.2}>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Strengths */}
                    <div>
                        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                            <Award className="w-5 h-5 text-emerald-400" />
                            Strengths
                        </h2>
                        <div className="space-y-3">
                            {strengths.map((strength, index) => (
                                <StrengthCard key={index} strength={strength} index={index} />
                            ))}
                        </div>
                    </div>

                    {/* Growth Areas */}
                    <div>
                        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                            <AlertCircle className="w-5 h-5 text-amber-400" />
                            Growth Areas
                        </h2>
                        <div className="space-y-3">
                            {growthAreas.map((area, index) => (
                                <GrowthAreaCard key={index} area={area} index={index} />
                            ))}
                        </div>
                    </div>
                </div>
            </FadeIn>

            {/* Action Plan */}
            <FadeIn delay={0.3}>
                <GlassCard>
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-semibold flex items-center gap-2">
                            <Target className="w-5 h-5 text-primary-400" />
                            AI-Generated Action Plan
                        </h2>
                        <div className="flex items-center gap-2 text-sm text-white/40">
                            <span>{actionPlan.filter(a => a.completed).length}/{actionPlan.length} completed</span>
                            <div className="w-24 h-1.5 rounded-full bg-white/10">
                                <div
                                    className="h-full rounded-full bg-primary-500"
                                    style={{ width: `${(actionPlan.filter(a => a.completed).length / actionPlan.length) * 100}%` }}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        {actionPlan.map((step, index) => (
                            <motion.div
                                key={step.step}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 + index * 0.1 }}
                                className={`flex items-start gap-4 p-4 rounded-xl transition-colors ${step.completed ? "bg-emerald-500/5 border border-emerald-500/20" : "bg-white/5"
                                    }`}
                            >
                                <div className="flex-shrink-0">
                                    {step.completed ? (
                                        <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                                            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                                        </div>
                                    ) : (
                                        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm font-medium text-white/60">
                                            {step.step}
                                        </div>
                                    )}
                                </div>

                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-1">
                                        <h4 className={`font-medium ${step.completed ? "text-emerald-400 line-through" : ""}`}>
                                            {step.title}
                                        </h4>
                                        <span className={`px-2 py-0.5 rounded-full text-xs ${step.priority === "high"
                                                ? "bg-rose-500/20 text-rose-400"
                                                : "bg-blue-500/20 text-blue-400"
                                            }`}>
                                            {step.priority} priority
                                        </span>
                                    </div>
                                    <p className="text-sm text-white/50 mb-2">{step.description}</p>
                                    <div className="flex items-center gap-4 text-xs text-white/40">
                                        <span className="flex items-center gap-1">
                                            <Clock className="w-3 h-3" />
                                            {step.duration}
                                        </span>
                                        {!step.completed && (
                                            <button className="flex items-center gap-1 text-primary-400 hover:text-primary-300 transition-colors">
                                                <span>Start Practice</span>
                                                <ArrowRight className="w-3 h-3" />
                                            </button>
                                        )}
                                    </div>
                                </div>

                                {!step.completed && (
                                    <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                                        <Circle className="w-5 h-5 text-white/30" />
                                    </button>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </GlassCard>
            </FadeIn>
        </div>
    );
}
