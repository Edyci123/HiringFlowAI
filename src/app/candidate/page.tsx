"use client";

import { motion } from "framer-motion";
import {
    Briefcase,
    MessageSquare,
    Trophy,
    ChevronRight,
    MapPin,
    DollarSign,
    Clock,
    Star,
    Play,
    CheckCircle2,
    Circle,
    Sparkles,
    Send,
    Lightbulb,
    Target,
    TrendingUp
} from "lucide-react";
import { GlassCard } from "@/components/GlassCard";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/PageTransition";
import { useState } from "react";

// Mock data - real job applications
const jobApplications = {
    applied: [
        {
            id: 1,
            company: "Stripe",
            role: "Senior Frontend Engineer",
            location: "San Francisco, CA",
            salary: "$180k - $250k",
            appliedDate: "Jan 28, 2026",
            logo: "S",
            color: "from-violet-500 to-purple-600",
            prepStatus: 65,
        },
        {
            id: 2,
            company: "Figma",
            role: "Staff Software Engineer",
            location: "Remote",
            salary: "$200k - $280k",
            appliedDate: "Jan 25, 2026",
            logo: "F",
            color: "from-pink-500 to-rose-600",
            prepStatus: 40,
        },
    ],
    interviewing: [
        {
            id: 3,
            company: "Vercel",
            role: "DevOps Lead",
            location: "Remote",
            salary: "$190k - $260k",
            appliedDate: "Jan 20, 2026",
            logo: "V",
            color: "from-cyan-500 to-blue-600",
            prepStatus: 85,
            nextInterview: "Feb 6, 2026",
        },
        {
            id: 4,
            company: "Linear",
            role: "Senior Product Engineer",
            location: "San Francisco, CA",
            salary: "$175k - $240k",
            appliedDate: "Jan 18, 2026",
            logo: "L",
            color: "from-indigo-500 to-violet-600",
            prepStatus: 70,
            nextInterview: "Feb 8, 2026",
        },
    ],
    offer: [
        {
            id: 5,
            company: "Notion",
            role: "Principal Engineer",
            location: "New York, NY",
            salary: "$220k - $300k",
            appliedDate: "Jan 10, 2026",
            logo: "N",
            color: "from-gray-600 to-gray-800",
            prepStatus: 100,
            offerDeadline: "Feb 15, 2026",
        },
    ],
};

const skillData = [
    { name: "Communication", value: 85, maxValue: 100 },
    { name: "Leadership", value: 70, maxValue: 100 },
    { name: "Empathy", value: 90, maxValue: 100 },
    { name: "Problem Solving", value: 88, maxValue: 100 },
    { name: "Technical", value: 92, maxValue: 100 },
    { name: "Collaboration", value: 78, maxValue: 100 },
];

const starSteps = [
    { key: "S", name: "Situation", description: "Set the context" },
    { key: "T", name: "Task", description: "Describe your responsibility" },
    { key: "A", name: "Action", description: "Explain what you did" },
    { key: "R", name: "Result", description: "Share the outcome" },
];

function JobCard({ job, status }: { job: typeof jobApplications.applied[0]; status: string }) {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            className="glass-card glass-card-hover p-4 cursor-pointer"
        >
            <div className="flex items-start gap-3 mb-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${job.color} flex items-center justify-center text-white font-bold text-sm`}>
                    {job.logo}
                </div>
                <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm truncate">{job.role}</h4>
                    <p className="text-xs text-white/50">{job.company}</p>
                </div>
            </div>

            <div className="space-y-2 mb-3">
                <div className="flex items-center gap-2 text-xs text-white/40">
                    <MapPin className="w-3 h-3" />
                    <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-white/40">
                    <DollarSign className="w-3 h-3" />
                    <span>{job.salary}</span>
                </div>
                {status === 'interviewing' && 'nextInterview' in job && (
                    <div className="flex items-center gap-2 text-xs text-primary-400">
                        <Clock className="w-3 h-3" />
                        <span>Next: {job.nextInterview}</span>
                    </div>
                )}
                {status === 'offer' && 'offerDeadline' in job && (
                    <div className="flex items-center gap-2 text-xs text-emerald-400">
                        <Trophy className="w-3 h-3" />
                        <span>Deadline: {job.offerDeadline}</span>
                    </div>
                )}
            </div>

            {/* Prep Status */}
            <div>
                <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-white/40">Soft Skill Prep</span>
                    <span className={job.prepStatus >= 80 ? "text-emerald-400" : job.prepStatus >= 50 ? "text-amber-400" : "text-rose-400"}>
                        {job.prepStatus}% ready
                    </span>
                </div>
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${job.prepStatus}%` }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className={`h-full rounded-full ${job.prepStatus >= 80
                                ? "bg-gradient-to-r from-emerald-500 to-emerald-400"
                                : job.prepStatus >= 50
                                    ? "bg-gradient-to-r from-amber-500 to-amber-400"
                                    : "bg-gradient-to-r from-rose-500 to-rose-400"
                            }`}
                    />
                </div>
            </div>
        </motion.div>
    );
}

function RadarChart() {
    const size = 280;
    const center = size / 2;
    const radius = 100;
    const levels = 5;

    const angleSlice = (Math.PI * 2) / skillData.length;

    const getPoint = (value: number, index: number) => {
        const angle = angleSlice * index - Math.PI / 2;
        const r = (value / 100) * radius;
        return {
            x: center + r * Math.cos(angle),
            y: center + r * Math.sin(angle),
        };
    };

    const pathData = skillData
        .map((skill, i) => {
            const point = getPoint(skill.value, i);
            return `${i === 0 ? "M" : "L"} ${point.x} ${point.y}`;
        })
        .join(" ") + " Z";

    return (
        <svg width={size} height={size} className="overflow-visible">
            {/* Grid circles */}
            {Array.from({ length: levels }).map((_, i) => (
                <circle
                    key={i}
                    cx={center}
                    cy={center}
                    r={(radius / levels) * (i + 1)}
                    fill="none"
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="1"
                />
            ))}

            {/* Axis lines */}
            {skillData.map((_, i) => {
                const angle = angleSlice * i - Math.PI / 2;
                const x2 = center + radius * Math.cos(angle);
                const y2 = center + radius * Math.sin(angle);
                return (
                    <line
                        key={i}
                        x1={center}
                        y1={center}
                        x2={x2}
                        y2={y2}
                        stroke="rgba(255,255,255,0.06)"
                        strokeWidth="1"
                    />
                );
            })}

            {/* Data area */}
            <motion.path
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                d={pathData}
                fill="rgba(99, 102, 241, 0.15)"
                stroke="rgba(99, 102, 241, 0.6)"
                strokeWidth="2"
            />

            {/* Data points */}
            {skillData.map((skill, i) => {
                const point = getPoint(skill.value, i);
                return (
                    <motion.circle
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                        cx={point.x}
                        cy={point.y}
                        r="4"
                        fill="#6366f1"
                        stroke="white"
                        strokeWidth="2"
                    />
                );
            })}

            {/* Labels */}
            {skillData.map((skill, i) => {
                const angle = angleSlice * i - Math.PI / 2;
                const labelRadius = radius + 30;
                const x = center + labelRadius * Math.cos(angle);
                const y = center + labelRadius * Math.sin(angle);
                return (
                    <text
                        key={i}
                        x={x}
                        y={y}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="text-xs fill-white/60"
                    >
                        {skill.name}
                    </text>
                );
            })}
        </svg>
    );
}

function AITrainingModule() {
    const [response, setResponse] = useState("");
    const [starProgress, setStarProgress] = useState([false, false, false, false]);
    const [feedback, setFeedback] = useState<string[]>([]);

    const handleResponseChange = (text: string) => {
        setResponse(text);

        // Simulate STAR detection
        const newProgress = [
            text.toLowerCase().includes("situation") || text.toLowerCase().includes("when i was") || text.length > 50,
            text.toLowerCase().includes("task") || text.toLowerCase().includes("responsible") || text.toLowerCase().includes("needed to") || text.length > 100,
            text.toLowerCase().includes("action") || text.toLowerCase().includes("i decided") || text.toLowerCase().includes("implemented") || text.length > 200,
            text.toLowerCase().includes("result") || text.toLowerCase().includes("outcome") || text.toLowerCase().includes("achieved") || text.length > 300,
        ];
        setStarProgress(newProgress);

        // Generate feedback
        const newFeedback: string[] = [];
        if (text.length > 0 && text.length < 50) {
            newFeedback.push("💡 Start by setting the context. Where were you working?");
        }
        if (text.length > 50 && !text.toLowerCase().includes("i")) {
            newFeedback.push("⚡ Use first-person language to take ownership of your actions.");
        }
        if (text.length > 100 && text.split('.').length < 3) {
            newFeedback.push("📝 Break your response into clear, distinct parts.");
        }
        if (text.length > 150 && !text.toLowerCase().match(/\d+/)) {
            newFeedback.push("📊 Add quantifiable metrics to strengthen your impact.");
        }
        if (text.length > 200) {
            newFeedback.push("✨ Great progress! Consider adding specific outcomes.");
        }
        setFeedback(newFeedback);
    };

    const completedSteps = starProgress.filter(Boolean).length;

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* AI Avatar & Prompt */}
            <div className="lg:col-span-2 space-y-6">
                <GlassCard>
                    <div className="flex items-start gap-4">
                        <div className="relative">
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center">
                                <Sparkles className="w-7 h-7 text-white" />
                            </div>
                            <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-[#0a0a0f] flex items-center justify-center">
                                <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                            </div>
                        </div>
                        <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                                <h3 className="font-semibold">AI Interview Coach</h3>
                                <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400">Live</span>
                            </div>
                            <p className="text-white/50 text-sm mb-4">Daily Drill #47 • Behavioral Interview Practice</p>

                            <div className="glass-card p-4 border-l-2 border-primary-500">
                                <p className="text-white/80 italic">
                                    &quot;Tell me about a time when you failed at something. How did you handle it, and what did you learn?&quot;
                                </p>
                            </div>
                        </div>
                    </div>
                </GlassCard>

                {/* Response Area */}
                <GlassCard>
                    <div className="flex items-center justify-between mb-4">
                        <h4 className="font-medium">Your Response</h4>
                        <div className="flex items-center gap-2">
                            <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                                <Play className="w-4 h-4 text-white/60" />
                            </button>
                            <button className="px-4 py-2 rounded-lg bg-primary-500/20 text-primary-400 text-sm font-medium hover:bg-primary-500/30 transition-colors flex items-center gap-2">
                                <Send className="w-4 h-4" />
                                Submit
                            </button>
                        </div>
                    </div>

                    <textarea
                        value={response}
                        onChange={(e) => handleResponseChange(e.target.value)}
                        placeholder="Start typing your response... Use the STAR method: Situation, Task, Action, Result"
                        className="w-full h-40 bg-white/5 border border-white/10 rounded-xl p-4 text-white placeholder-white/30 resize-none focus:outline-none focus:border-primary-500/50 transition-colors"
                    />

                    {/* STAR Progress Bar */}
                    <div className="mt-6">
                        <div className="flex items-center justify-between mb-3">
                            <h5 className="text-sm font-medium text-white/60">STAR Progress</h5>
                            <span className="text-sm text-primary-400">{completedSteps}/4 Complete</span>
                        </div>
                        <div className="flex gap-2">
                            {starSteps.map((step, index) => (
                                <motion.div
                                    key={step.key}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className={`flex-1 p-3 rounded-xl border transition-all ${starProgress[index]
                                            ? "bg-primary-500/20 border-primary-500/40"
                                            : "bg-white/5 border-white/10"
                                        }`}
                                >
                                    <div className="flex items-center gap-2 mb-1">
                                        {starProgress[index] ? (
                                            <CheckCircle2 className="w-4 h-4 text-primary-400" />
                                        ) : (
                                            <Circle className="w-4 h-4 text-white/30" />
                                        )}
                                        <span className={`text-lg font-bold ${starProgress[index] ? "text-primary-400" : "text-white/30"}`}>
                                            {step.key}
                                        </span>
                                    </div>
                                    <p className="text-xs text-white/40">{step.name}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </GlassCard>
            </div>

            {/* Real-time Feedback Panel */}
            <div className="space-y-6">
                <GlassCard>
                    <div className="flex items-center gap-2 mb-4">
                        <Lightbulb className="w-5 h-5 text-amber-400" />
                        <h4 className="font-medium">Real-time Feedback</h4>
                    </div>

                    <div className="space-y-3">
                        {feedback.length === 0 ? (
                            <p className="text-sm text-white/40 italic">Start typing to receive AI feedback...</p>
                        ) : (
                            feedback.map((tip, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="p-3 rounded-lg bg-white/5 border border-white/10"
                                >
                                    <p className="text-sm text-white/70">{tip}</p>
                                </motion.div>
                            ))
                        )}
                    </div>
                </GlassCard>

                <GlassCard>
                    <div className="flex items-center gap-2 mb-4">
                        <Target className="w-5 h-5 text-primary-400" />
                        <h4 className="font-medium">Session Stats</h4>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <div className="flex justify-between text-sm mb-1">
                                <span className="text-white/50">Word Count</span>
                                <span>{response.split(/\s+/).filter(Boolean).length}</span>
                            </div>
                            <div className="h-1 rounded-full bg-white/10">
                                <div
                                    className="h-full rounded-full bg-primary-500 transition-all"
                                    style={{ width: `${Math.min(response.split(/\s+/).filter(Boolean).length / 2, 100)}%` }}
                                />
                            </div>
                        </div>

                        <div>
                            <div className="flex justify-between text-sm mb-1">
                                <span className="text-white/50">Clarity Score</span>
                                <span className="text-emerald-400">Good</span>
                            </div>
                            <div className="h-1 rounded-full bg-white/10">
                                <div className="h-full w-3/4 rounded-full bg-emerald-500" />
                            </div>
                        </div>

                        <div>
                            <div className="flex justify-between text-sm mb-1">
                                <span className="text-white/50">Confidence</span>
                                <span className="text-amber-400">Improving</span>
                            </div>
                            <div className="h-1 rounded-full bg-white/10">
                                <div className="h-full w-1/2 rounded-full bg-amber-500" />
                            </div>
                        </div>
                    </div>
                </GlassCard>
            </div>
        </div>
    );
}

export default function CandidateDashboard() {
    return (
        <div className="space-y-8">
            {/* Header */}
            <FadeIn>
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold mb-2">Candidate Dashboard</h1>
                        <p className="text-white/50">Track your applications and sharpen your skills</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="text-right">
                            <p className="text-sm text-white/50">Today&apos;s Focus</p>
                            <p className="font-medium text-primary-400">Behavioral Prep</p>
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center">
                            <TrendingUp className="w-6 h-6 text-white" />
                        </div>
                    </div>
                </div>
            </FadeIn>

            {/* Job Tracker Kanban */}
            <FadeIn delay={0.1}>
                <div className="mb-8">
                    <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                        <Briefcase className="w-5 h-5 text-primary-400" />
                        Job Tracker
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Applied Column */}
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <h3 className="font-medium text-white/70 flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-blue-400" />
                                    Applied
                                </h3>
                                <span className="text-xs text-white/40 px-2 py-1 rounded-full bg-white/5">
                                    {jobApplications.applied.length}
                                </span>
                            </div>
                            <div className="space-y-3">
                                {jobApplications.applied.map((job) => (
                                    <JobCard key={job.id} job={job} status="applied" />
                                ))}
                            </div>
                        </div>

                        {/* Interviewing Column */}
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <h3 className="font-medium text-white/70 flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-amber-400" />
                                    Interviewing
                                </h3>
                                <span className="text-xs text-white/40 px-2 py-1 rounded-full bg-white/5">
                                    {jobApplications.interviewing.length}
                                </span>
                            </div>
                            <div className="space-y-3">
                                {jobApplications.interviewing.map((job) => (
                                    <JobCard key={job.id} job={job} status="interviewing" />
                                ))}
                            </div>
                        </div>

                        {/* Offer Column */}
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <h3 className="font-medium text-white/70 flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-emerald-400" />
                                    Offer
                                </h3>
                                <span className="text-xs text-white/40 px-2 py-1 rounded-full bg-white/5">
                                    {jobApplications.offer.length}
                                </span>
                            </div>
                            <div className="space-y-3">
                                {jobApplications.offer.map((job) => (
                                    <JobCard key={job.id} job={job} status="offer" />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </FadeIn>

            {/* Skill Matrix */}
            <FadeIn delay={0.2}>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                    <GlassCard>
                        <div className="flex items-center gap-2 mb-6">
                            <Star className="w-5 h-5 text-primary-400" />
                            <h2 className="text-xl font-semibold">Skill Matrix</h2>
                        </div>
                        <div className="flex justify-center">
                            <RadarChart />
                        </div>
                    </GlassCard>

                    <GlassCard>
                        <h3 className="font-semibold mb-4">Skill Breakdown</h3>
                        <div className="space-y-4">
                            {skillData.map((skill, index) => (
                                <motion.div
                                    key={skill.name}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.4 + index * 0.1 }}
                                >
                                    <div className="flex items-center justify-between text-sm mb-1">
                                        <span className="text-white/70">{skill.name}</span>
                                        <span className="text-primary-400">{skill.value}%</span>
                                    </div>
                                    <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${skill.value}%` }}
                                            transition={{ duration: 1, delay: 0.6 + index * 0.1 }}
                                            className="h-full rounded-full bg-gradient-to-r from-primary-500 to-primary-400"
                                        />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </GlassCard>
                </div>
            </FadeIn>

            {/* AI Training Module */}
            <FadeIn delay={0.3}>
                <div className="mb-8">
                    <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                        <MessageSquare className="w-5 h-5 text-primary-400" />
                        AI Training Module
                    </h2>
                    <AITrainingModule />
                </div>
            </FadeIn>
        </div>
    );
}
