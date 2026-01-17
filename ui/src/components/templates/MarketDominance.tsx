"use client";

import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { Globe, TrendingUp, TrendingDown, Activity } from "lucide-react";
import type { MarketDominance } from "@/lib/schemas";

interface MarketDominanceTemplateProps extends MarketDominance { }

// Color palette for coins
const COLORS: Record<string, string> = {
    btc: "#F7931A",
    eth: "#627EEA",
    usdt: "#26A17B",
    bnb: "#F3BA2F",
    xrp: "#23292F",
    sol: "#9945FF",
    usdc: "#2775CA",
    steth: "#00A3FF",
    trx: "#FF0013",
    doge: "#C2A633",
};

const DEFAULT_COLORS = [
    "#6366f1", "#8b5cf6", "#a855f7", "#d946ef", "#ec4899",
    "#f43f5e", "#ef4444", "#f97316", "#eab308", "#84cc16",
];

export default function MarketDominanceTemplate(props: MarketDominanceTemplateProps) {
    const { dominance, totalMarketCapUsd, marketCapChange24h } = props;

    const isPositive = marketCapChange24h >= 0;

    const chartData = dominance.map((item, index) => ({
        name: item.name,
        value: item.percentage,
        color: COLORS[item.coin.toLowerCase()] || DEFAULT_COLORS[index % DEFAULT_COLORS.length],
    }));

    const formatMarketCap = (value: number) =>
        new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            notation: "compact",
            maximumFractionDigits: 2,
        }).format(value);

    const CustomTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            return (
                <div className="px-4 py-3 rounded-xl bg-[rgba(20,20,35,0.95)] border border-white/10 backdrop-blur-md shadow-xl">
                    <p className="text-sm font-semibold text-white">{payload[0].name}</p>
                    <p className="text-lg font-bold text-indigo-400">
                        {payload[0].value.toFixed(2)}%
                    </p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="crypto-card fade-in-up group">
            {/* Gradient Accent Line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />

            <div className="p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <div className="absolute inset-0 rounded-xl blur-md bg-indigo-500/30" />
                            <div className="relative p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/30">
                                <Globe className="w-6 h-6 text-indigo-400" />
                            </div>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white">Market Dominance</h3>
                            <p className="text-sm text-gray-500">
                                Cryptocurrency Market Share
                            </p>
                        </div>
                    </div>

                    {/* Market Cap Change Badge */}
                    <div
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl ${isPositive
                                ? "bg-emerald-500/15 border border-emerald-500/30"
                                : "bg-red-500/15 border border-red-500/30"
                            }`}
                    >
                        {isPositive ? (
                            <TrendingUp className="w-5 h-5 text-emerald-400" />
                        ) : (
                            <TrendingDown className="w-5 h-5 text-red-400" />
                        )}
                        <span
                            className={`text-lg font-bold ${isPositive ? "text-emerald-400" : "text-red-400"
                                }`}
                        >
                            {isPositive ? "+" : ""}
                            {marketCapChange24h.toFixed(2)}%
                        </span>
                    </div>
                </div>

                {/* Total Market Cap */}
                <div className="mb-6 p-4 rounded-xl bg-white/[0.02] border border-white/5">
                    <div className="flex items-center gap-2 mb-1">
                        <Activity className="w-4 h-4 text-purple-400" />
                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Total Market Cap
                        </p>
                    </div>
                    <p className="text-2xl font-bold text-white">
                        {formatMarketCap(totalMarketCapUsd)}
                    </p>
                </div>

                {/* Pie Chart */}
                <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={chartData}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={90}
                                paddingAngle={2}
                                dataKey="value"
                                stroke="rgba(255,255,255,0.1)"
                                strokeWidth={1}
                            >
                                {chartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip content={<CustomTooltip />} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                {/* Legend */}
                <div className="mt-4 grid grid-cols-2 gap-2">
                    {chartData.slice(0, 6).map((item, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.02] border border-white/5"
                        >
                            <div
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: item.color }}
                            />
                            <span className="text-sm text-gray-400 truncate">{item.name}</span>
                            <span className="text-sm font-semibold text-white ml-auto">
                                {item.value.toFixed(1)}%
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Hover Glow Effect */}
            <div className="absolute inset-0 rounded-[20px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none shadow-[inset_0_0_40px_rgba(99,102,241,0.1)]" />
        </div>
    );
}
