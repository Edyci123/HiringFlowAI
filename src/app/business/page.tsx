"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
    Users,
    Search,
    Filter,
    MoreHorizontal,
    Play,
    Pause,
    Eye,
    EyeOff,
    AlertTriangle,
    CheckCircle2,
    XCircle,
    Brain,
    TrendingUp,
    Clock,
    DollarSign,
    ArrowUpRight,
    ArrowDownRight,
    Activity,
    Shield,
    Sparkles,
    MessageSquare,
    BarChart3,
    Zap
} from "lucide-react";
import { GlassCard } from "@/components/GlassCard";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/PageTransition";

// Mock candidate data
const candidates = [
    {
        id: 1,
        name: "Sarah Chen",
        role: "Senior Frontend Engineer",
        company: "Ex-Google",
        avatar: "SC",
        vetScore: 94,
        softSkills: 88,
        technical: 96,
        status: "interview_scheduled",
        appliedDate: "Jan 28, 2026",
        color: "from-emerald-500 to-teal-600",
    },
    {
        id: 2,
        name: "Marcus Johnson",
        role: "DevOps Lead",
        company: "Ex-Netflix",
        avatar: "MJ",
        vetScore: 87,
        softSkills: 82,
        technical: 91,
        status: "in_review",
        appliedDate: "Jan 26, 2026",
        color: "from-blue-500 to-indigo-600",
    },
    {
        id: 3,
        name: "Emily Rodriguez",
        role: "Staff Engineer",
        company: "Ex-Meta",
        avatar: "ER",
        vetScore: 91,
        softSkills: 94,
        technical: 89,
        status: "interview_completed",
        appliedDate: "Jan 24, 2026",
        color: "from-purple-500 to-violet-600",
    },
    {
        id: 4,
        name: "David Kim",
        role: "Backend Engineer",
        company: "Ex-Stripe",
        avatar: "DK",
        vetScore: 78,
        softSkills: 72,
        technical: 85,
        status: "pending",
        appliedDate: "Jan 22, 2026",
        color: "from-orange-500 to-amber-600",
    },
    {
        id: 5,
        name: "Lisa Wang",
        role: "Principal Engineer",
        company: "Ex-Apple",
        avatar: "LW",
        vetScore: 96,
        softSkills: 92,
        technical: 98,
        status: "offer_extended",
        appliedDate: "Jan 18, 2026",
        color: "from-pink-500 to-rose-600",
    },
];

const statusConfig: Record<string, { label: string; color: string; bg: string }> = {
    pending: { label: "Pending Review", color: "text-white/60", bg: "bg-white/10" },
    in_review: { label: "In Review", color: "text-blue-400", bg: "bg-blue-500/20" },
    interview_scheduled: { label: "Interview Scheduled", color: "text-amber-400", bg: "bg-amber-500/20" },
    interview_completed: { label: "Interview Done", color: "text-purple-400", bg: "bg-purple-500/20" },
    offer_extended: { label: "Offer Extended", color: "text-emerald-400", bg: "bg-emerald-500/20" },
};

// Mock interview transcript
const transcriptData = [
    {
        time: "00:12",
        speaker: "AI",
        text: "Tell me about a challenging project you led recently.",
        sentiment: "neutral"
    },
    {
        time: "00:18",
        speaker: "Candidate",
        text: "At Google, I led the migration of our authentication system to a new microservices architecture.",
        sentiment: "positive"
    },
    {
        time: "00:35",
        speaker: "Candidate",
        text: "The project involved 12 engineers and had to be completed within a tight 3-month deadline.",
        sentiment: "positive"
    },
    {
        time: "00:52",
        speaker: "AI",
        text: "What was the biggest obstacle you faced?",
        sentiment: "neutral"
    },
    {
        time: "01:05",
        speaker: "Candidate",
        text: "The main challenge was... um... coordinating between different time zones and ensuring data consistency.",
        sentiment: "neutral",
        flag: "Hesitation detected"
    },
    {
        time: "01:28",
        speaker: "Candidate",
        text: "We implemented a robust testing framework that reduced bugs by 47% compared to the old system.",
        sentiment: "positive"
    },
];

function ScoreBadge({ score }: { score: number }) {
    const color = score >= 90
        ? "from-emerald-500 to-teal-500"
        : score >= 75
            ? "from-amber-500 to-orange-500"
            : "from-rose-500 to-red-500";

    return (
        <div className={`px-3 py-1.5 rounded-lg bg-gradient-to-r ${color} text-white text-sm font-semibold`}>
            {score}
        </div>
    );
}

function ROICalculator() {
    return (
        <GlassCard className="border-l-2 border-primary-500">
            <div className="flex items-center gap-2 mb-4">
                <div className="p-2 rounded-lg bg-primary-500/20">
                    <DollarSign className="w-5 h-5 text-primary-400" />
                </div>
                <div>
                    <h3 className="font-semibold">ROI Calculator</h3>
                    <p className="text-xs text-white/40">This Session</p>
                </div>
            </div>

            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <span className="text-white/60 text-sm">Time Saved</span>
                    <div className="flex items-center gap-1 text-emerald-400">
                        <Clock className="w-4 h-4" />
                        <span className="font-semibold">4.5 hours</span>
                    </div>
                </div>

                <div className="flex items-center justify-between">
                    <span className="text-white/60 text-sm">Cost Reduction</span>
                    <div className="flex items-center gap-1 text-emerald-400">
                        <TrendingUp className="w-4 h-4" />
                        <span className="font-semibold">$342</span>
                    </div>
                </div>

                <div className="pt-4 border-t border-white/10">
                    <p className="text-xs text-white/40 mb-2">Monthly Savings Projection</p>
                    <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-emerald-400">$8,240</span>
                        <span className="text-xs text-emerald-400 flex items-center gap-0.5">
                            <ArrowUpRight className="w-3 h-3" />
                            24%
                        </span>
                    </div>
                </div>
            </div>
        </GlassCard>
    );
}

function AntiCheatOverlay() {
    const [isRecording, setIsRecording] = useState(true);

    return (
        <GlassCard className="relative overflow-hidden">
            {/* Video Placeholder */}
            <div className="aspect-video bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl relative overflow-hidden mb-4">
                {/* Fake video feed */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary-500/20 to-purple-600/20 flex items-center justify-center">
                        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center text-4xl">
                            SC
                        </div>
                    </div>
                </div>

                {/* Anti-Cheat Overlay */}
                <div className="absolute inset-0 pointer-events-none">
                    {/* Scanning effect */}
                    <motion.div
                        animate={{ y: ["-100%", "200%"] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent"
                    />

                    {/* Top status bar */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/50 backdrop-blur-sm">
                            {isRecording ? (
                                <>
                                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                                    <span className="text-xs text-white/80">REC</span>
                                </>
                            ) : (
                                <>
                                    <div className="w-2 h-2 rounded-full bg-white/40" />
                                    <span className="text-xs text-white/60">Paused</span>
                                </>
                            )}
                        </div>

                        <div className="flex items-center gap-2">
                            <div className="px-3 py-1.5 rounded-lg bg-emerald-500/20 backdrop-blur-sm flex items-center gap-1.5">
                                <Eye className="w-3 h-3 text-emerald-400" />
                                <span className="text-xs text-emerald-400">Eyes On Screen</span>
                            </div>
                        </div>
                    </div>

                    {/* Bottom status bar */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/50 backdrop-blur-sm">
                            <Shield className="w-3 h-3 text-emerald-400" />
                            <span className="text-xs text-emerald-400">No External AI Detected</span>
                        </div>

                        <div className="px-3 py-1.5 rounded-lg bg-black/50 backdrop-blur-sm">
                            <span className="text-xs text-white/60">12:34</span>
                        </div>
                    </div>

                    {/* Corner indicators */}
                    <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-primary-500/50" />
                    <div className="absolute top-0 right-0 w-8 h-8 border-r-2 border-t-2 border-primary-500/50" />
                    <div className="absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 border-primary-500/50" />
                    <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-primary-500/50" />
                </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => setIsRecording(!isRecording)}
                        className={`p-2 rounded-lg transition-colors ${isRecording ? "bg-red-500/20 text-red-400" : "bg-white/10 text-white/60"}`}
                    >
                        {isRecording ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </button>
                    <span className="text-sm text-white/60">Sarah Chen • Live Interview</span>
                </div>

                <div className="flex items-center gap-4 text-xs text-white/40">
                    <div className="flex items-center gap-1">
                        <Activity className="w-3 h-3" />
                        <span>98% Engagement</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <Brain className="w-3 h-3" />
                        <span>AI Active</span>
                    </div>
                </div>
            </div>

            {/* Anti-Cheat Stats */}
            <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-white/10">
                <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-emerald-400 mb-1">
                        <CheckCircle2 className="w-4 h-4" />
                        <span className="text-sm font-medium">Verified</span>
                    </div>
                    <p className="text-xs text-white/40">Eye Tracking</p>
                </div>
                <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-emerald-400 mb-1">
                        <CheckCircle2 className="w-4 h-4" />
                        <span className="text-sm font-medium">Clean</span>
                    </div>
                    <p className="text-xs text-white/40">Screen Analysis</p>
                </div>
                <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-emerald-400 mb-1">
                        <CheckCircle2 className="w-4 h-4" />
                        <span className="text-sm font-medium">0 Flags</span>
                    </div>
                    <p className="text-xs text-white/40">AI Tool Detection</p>
                </div>
            </div>
        </GlassCard>
    );
}

function TranscriptAnalysis() {
    return (
        <GlassCard className="h-full">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-primary-400" />
                    <h3 className="font-semibold">Live Transcript</h3>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-xs text-white/40">AI Analysis</span>
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                </div>
            </div>

            {/* Transcript */}
            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                {transcriptData.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`p-3 rounded-lg ${item.speaker === "AI"
                                ? "bg-primary-500/10 border-l-2 border-primary-500"
                                : "bg-white/5"
                            } ${item.flag ? "border border-amber-500/30" : ""}`}
                    >
                        <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center gap-2">
                                <span className="text-xs text-white/40">{item.time}</span>
                                <span className={`text-xs font-medium ${item.speaker === "AI" ? "text-primary-400" : "text-white/70"}`}>
                                    {item.speaker}
                                </span>
                            </div>
                            <div className={`px-2 py-0.5 rounded-full text-xs ${item.sentiment === "positive"
                                    ? "bg-emerald-500/20 text-emerald-400"
                                    : item.sentiment === "negative"
                                        ? "bg-rose-500/20 text-rose-400"
                                        : "bg-white/10 text-white/50"
                                }`}>
                                {item.sentiment}
                            </div>
                        </div>
                        <p className="text-sm text-white/80">{item.text}</p>
                        {item.flag && (
                            <div className="flex items-center gap-1 mt-2 text-xs text-amber-400">
                                <AlertTriangle className="w-3 h-3" />
                                <span>{item.flag}</span>
                            </div>
                        )}
                    </motion.div>
                ))}
            </div>

            {/* Analysis Summary */}
            <div className="mt-4 pt-4 border-t border-white/10">
                <h4 className="text-sm font-medium mb-3">Real-time Insights</h4>
                <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-lg bg-white/5">
                        <div className="flex items-center gap-2 mb-1">
                            <BarChart3 className="w-4 h-4 text-primary-400" />
                            <span className="text-xs text-white/60">Logic Consistency</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-lg font-semibold text-emerald-400">92%</span>
                            <span className="text-xs text-emerald-400">↑ High</span>
                        </div>
                    </div>
                    <div className="p-3 rounded-lg bg-white/5">
                        <div className="flex items-center gap-2 mb-1">
                            <Sparkles className="w-4 h-4 text-primary-400" />
                            <span className="text-xs text-white/60">Confidence</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-lg font-semibold text-amber-400">78%</span>
                            <span className="text-xs text-amber-400">→ Moderate</span>
                        </div>
                    </div>
                </div>
            </div>
        </GlassCard>
    );
}

export default function BusinessPortal() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCandidate, setSelectedCandidate] = useState<number | null>(1);

    const filteredCandidates = candidates.filter(c =>
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.role.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-8">
            {/* Header */}
            <FadeIn>
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold mb-2">Business Portal</h1>
                        <p className="text-white/50">AI-powered recruiting intelligence</p>
                    </div>
                    <ROICalculator />
                </div>
            </FadeIn>

            {/* Applicant Overview */}
            <FadeIn delay={0.1}>
                <GlassCard>
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-2">
                            <Users className="w-5 h-5 text-primary-400" />
                            <h2 className="text-xl font-semibold">Applicant Overview</h2>
                            <span className="text-sm text-white/40 ml-2">{candidates.length} candidates</span>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="relative">
                                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                                <input
                                    type="text"
                                    placeholder="Search candidates..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary-500/50 transition-colors w-64"
                                />
                            </div>
                            <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                                <Filter className="w-4 h-4 text-white/60" />
                            </button>
                        </div>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-white/10">
                                    <th className="text-left py-3 px-4 text-xs font-medium text-white/40 uppercase tracking-wider">Candidate</th>
                                    <th className="text-left py-3 px-4 text-xs font-medium text-white/40 uppercase tracking-wider">Role</th>
                                    <th className="text-center py-3 px-4 text-xs font-medium text-white/40 uppercase tracking-wider">AI Score</th>
                                    <th className="text-center py-3 px-4 text-xs font-medium text-white/40 uppercase tracking-wider">Soft Skills</th>
                                    <th className="text-center py-3 px-4 text-xs font-medium text-white/40 uppercase tracking-wider">Technical</th>
                                    <th className="text-left py-3 px-4 text-xs font-medium text-white/40 uppercase tracking-wider">Status</th>
                                    <th className="text-right py-3 px-4 text-xs font-medium text-white/40 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredCandidates.map((candidate) => {
                                    const status = statusConfig[candidate.status];
                                    return (
                                        <motion.tr
                                            key={candidate.id}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            whileHover={{ backgroundColor: "rgba(255,255,255,0.02)" }}
                                            onClick={() => setSelectedCandidate(candidate.id)}
                                            className={`border-b border-white/5 cursor-pointer transition-colors ${selectedCandidate === candidate.id ? "bg-primary-500/5" : ""}`}
                                        >
                                            <td className="py-4 px-4">
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${candidate.color} flex items-center justify-center text-white font-medium text-sm`}>
                                                        {candidate.avatar}
                                                    </div>
                                                    <div>
                                                        <p className="font-medium">{candidate.name}</p>
                                                        <p className="text-xs text-white/40">{candidate.company}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-4 px-4">
                                                <p className="text-sm text-white/70">{candidate.role}</p>
                                                <p className="text-xs text-white/40">Applied {candidate.appliedDate}</p>
                                            </td>
                                            <td className="py-4 px-4 text-center">
                                                <ScoreBadge score={candidate.vetScore} />
                                            </td>
                                            <td className="py-4 px-4 text-center">
                                                <span className="text-sm text-white/70">{candidate.softSkills}%</span>
                                            </td>
                                            <td className="py-4 px-4 text-center">
                                                <span className="text-sm text-white/70">{candidate.technical}%</span>
                                            </td>
                                            <td className="py-4 px-4">
                                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${status.bg} ${status.color}`}>
                                                    {status.label}
                                                </span>
                                            </td>
                                            <td className="py-4 px-4 text-right">
                                                <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                                                    <MoreHorizontal className="w-4 h-4 text-white/40" />
                                                </button>
                                            </td>
                                        </motion.tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </GlassCard>
            </FadeIn>

            {/* AI Interview Room */}
            <FadeIn delay={0.2}>
                <div>
                    <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                        <Zap className="w-5 h-5 text-primary-400" />
                        AI Interview Room
                    </h2>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <AntiCheatOverlay />
                        <TranscriptAnalysis />
                    </div>
                </div>
            </FadeIn>
        </div>
    );
}
