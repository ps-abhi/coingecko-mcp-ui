"use client";

import React from "react";
import {
    RadarChart,
    Radar,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    ResponsiveContainer,
    Tooltip,
} from "recharts";
import {
    Code2,
    GitFork,
    Star,
    GitPullRequest,
    Users,
    ThumbsUp,
    ThumbsDown,
    Tag,
    Sparkles,
} from "lucide-react";
import type { CoinInsights } from "@/lib/schemas";

interface CoinInsightsTemplateProps extends CoinInsights { }

export default function CoinInsightsTemplate(props: CoinInsightsTemplateProps) {
    const {
        coinName,
        symbol,
        imageUrl,
        sentiment,
        developerData,
        categories,
        description,
    } = props;

    // Normalize developer data for radar chart (0-100 scale)
    const normalizeValue = (value: number, max: number) =>
        Math.min((value / max) * 100, 100);

    const radarData = [
        {
            metric: "Stars",
            value: normalizeValue(developerData.githubStars, 100000),
            fullMark: 100,
        },
        {
            metric: "Forks",
            value: normalizeValue(developerData.forks, 50000),
            fullMark: 100,
        },
        {
            metric: "Commits",
            value: normalizeValue(developerData.commits4Weeks, 200),
            fullMark: 100,
        },
        {
            metric: "PRs Merged",
            value: normalizeValue(developerData.pullRequestsMerged, 5000),
            fullMark: 100,
        },
        {
            metric: "Contributors",
            value: normalizeValue(developerData.contributors, 500),
            fullMark: 100,
        },
    ];

    const sentimentPositive = sentiment.upPercentage >= 50;

    const formatNumber = (num: number) =>
        new Intl.NumberFormat("en-US", { notation: "compact" }).format(num);

    const CustomTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            return (
                <div className="px-3 py-2 rounded-lg bg-[rgba(20,20,35,0.95)] border border-white/10 backdrop-blur-md">
                    <p className="text-sm font-medium text-white">{payload[0].payload.metric}</p>
                    <p className="text-xs text-indigo-400">
                        Score: {payload[0].value.toFixed(0)}
                    </p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="crypto-card fade-in-up group">
            {/* Gradient Accent Line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500" />

            <div className="p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <div className="absolute inset-0 rounded-xl blur-md bg-purple-500/30" />
                            <div className="relative p-3 rounded-xl bg-purple-500/10 border border-purple-500/30">
                                <Code2 className="w-6 h-6 text-purple-400" />
                            </div>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                {coinName}
                                <Sparkles className="w-4 h-4 text-yellow-400" />
                            </h3>
                            <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">
                                {symbol} • Deep Dive
                            </span>
                        </div>
                    </div>
                </div>

                {/* Description */}
                {description && (
                    <p className="text-sm text-gray-400 mb-6 line-clamp-2">{description}</p>
                )}

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Radar Chart */}
                    <div>
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                            Developer Activity
                        </p>
                        <div className="h-52">
                            <ResponsiveContainer width="100%" height="100%">
                                <RadarChart data={radarData}>
                                    <PolarGrid
                                        stroke="rgba(255,255,255,0.1)"
                                        strokeDasharray="3 3"
                                    />
                                    <PolarAngleAxis
                                        dataKey="metric"
                                        tick={{ fill: "#a1a1aa", fontSize: 10 }}
                                    />
                                    <PolarRadiusAxis
                                        angle={30}
                                        domain={[0, 100]}
                                        tick={false}
                                        axisLine={false}
                                    />
                                    <Radar
                                        name="Score"
                                        dataKey="value"
                                        stroke="#8b5cf6"
                                        fill="#8b5cf6"
                                        fillOpacity={0.3}
                                        strokeWidth={2}
                                    />
                                    <Tooltip content={<CustomTooltip />} />
                                </RadarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Stats & Sentiment */}
                    <div className="space-y-4">
                        {/* Sentiment Gauge */}
                        <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                                Community Sentiment
                            </p>
                            <div className="flex items-center gap-4">
                                <div className="flex-1">
                                    <div className="h-3 rounded-full bg-gray-800 overflow-hidden">
                                        <div
                                            className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all duration-500"
                                            style={{ width: `${sentiment.upPercentage}%` }}
                                        />
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 text-sm">
                                    <div className="flex items-center gap-1 text-emerald-400">
                                        <ThumbsUp className="w-4 h-4" />
                                        <span className="font-semibold">
                                            {sentiment.upPercentage.toFixed(0)}%
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-1 text-red-400">
                                        <ThumbsDown className="w-4 h-4" />
                                        <span className="font-semibold">
                                            {sentiment.downPercentage.toFixed(0)}%
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Developer Stats Grid */}
                        <div className="grid grid-cols-2 gap-2">
                            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                                <div className="flex items-center gap-2 mb-1">
                                    <Star className="w-3.5 h-3.5 text-yellow-400" />
                                    <span className="text-xs text-gray-500">Stars</span>
                                </div>
                                <p className="text-lg font-bold text-white">
                                    {formatNumber(developerData.githubStars)}
                                </p>
                            </div>
                            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                                <div className="flex items-center gap-2 mb-1">
                                    <GitFork className="w-3.5 h-3.5 text-blue-400" />
                                    <span className="text-xs text-gray-500">Forks</span>
                                </div>
                                <p className="text-lg font-bold text-white">
                                    {formatNumber(developerData.forks)}
                                </p>
                            </div>
                            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                                <div className="flex items-center gap-2 mb-1">
                                    <GitPullRequest className="w-3.5 h-3.5 text-purple-400" />
                                    <span className="text-xs text-gray-500">PRs Merged</span>
                                </div>
                                <p className="text-lg font-bold text-white">
                                    {formatNumber(developerData.pullRequestsMerged)}
                                </p>
                            </div>
                            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                                <div className="flex items-center gap-2 mb-1">
                                    <Users className="w-3.5 h-3.5 text-indigo-400" />
                                    <span className="text-xs text-gray-500">Contributors</span>
                                </div>
                                <p className="text-lg font-bold text-white">
                                    {formatNumber(developerData.contributors)}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Categories */}
                {categories.length > 0 && (
                    <div className="mt-6 pt-4 border-t border-white/5">
                        <div className="flex items-center gap-2 mb-3">
                            <Tag className="w-4 h-4 text-indigo-400" />
                            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                Categories
                            </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {categories.slice(0, 6).map((category, index) => (
                                <span
                                    key={index}
                                    className="px-3 py-1 text-xs font-medium text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 rounded-full"
                                >
                                    {category}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Hover Glow Effect */}
            <div className="absolute inset-0 rounded-[20px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none shadow-[inset_0_0_40px_rgba(139,92,246,0.1)]" />
        </div>
    );
}
