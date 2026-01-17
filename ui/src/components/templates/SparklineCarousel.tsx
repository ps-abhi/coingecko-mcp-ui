"use client";

import React, { useRef } from "react";
import {
    LineChart,
    Line,
    ResponsiveContainer,
} from "recharts";
import { TrendingUp, TrendingDown, ChevronLeft, ChevronRight, Zap } from "lucide-react";
import type { SparklineCarousel } from "@/lib/schemas";

interface SparklineCarouselTemplateProps extends SparklineCarousel { }

export default function SparklineCarouselTemplate(props: SparklineCarouselTemplateProps) {
    const { coins, currency } = props;
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: "left" | "right") => {
        if (scrollRef.current) {
            const scrollAmount = 280;
            scrollRef.current.scrollBy({
                left: direction === "left" ? -scrollAmount : scrollAmount,
                behavior: "smooth",
            });
        }
    };

    const formatPrice = (value: number) =>
        new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: currency.toUpperCase(),
            minimumFractionDigits: 2,
            maximumFractionDigits: value < 1 ? 6 : 2,
        }).format(value);

    const SparklineCard = ({
        coin,
        index,
    }: {
        coin: SparklineCarousel["coins"][0];
        index: number;
    }) => {
        const isPositive = coin.change24h >= 0;

        // Prepare sparkline data
        const sparklineData = coin.sparklineData.map((price, idx) => ({
            price,
            index: idx,
        }));

        const strokeColor = isPositive ? "#10b981" : "#ef4444";

        return (
            <div
                className="flex-shrink-0 w-64 crypto-card fade-in-up group/card"
                style={{ animationDelay: `${index * 100}ms` }}
            >
                {/* Gradient Accent Line */}
                <div
                    className={`absolute top-0 left-0 right-0 h-1 ${isPositive
                            ? "bg-gradient-to-r from-emerald-500 via-green-400 to-teal-500"
                            : "bg-gradient-to-r from-red-500 via-rose-400 to-pink-500"
                        }`}
                />

                <div className="p-4">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                            <div
                                className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${isPositive
                                        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                                        : "bg-red-500/10 text-red-400 border border-red-500/20"
                                    }`}
                            >
                                {coin.symbol.slice(0, 2).toUpperCase()}
                            </div>
                            <div>
                                <p className="font-semibold text-white text-sm truncate max-w-[100px]">
                                    {coin.name}
                                </p>
                                <p className="text-xs text-gray-500 uppercase">
                                    {coin.symbol}
                                </p>
                            </div>
                        </div>
                        <div
                            className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold ${isPositive
                                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                                    : "bg-red-500/10 text-red-400 border border-red-500/20"
                                }`}
                        >
                            {isPositive ? (
                                <TrendingUp className="w-3 h-3" />
                            ) : (
                                <TrendingDown className="w-3 h-3" />
                            )}
                            {isPositive ? "+" : ""}
                            {coin.change24h.toFixed(2)}%
                        </div>
                    </div>

                    {/* Sparkline Chart */}
                    <div className="h-16 mb-3">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={sparklineData}>
                                <Line
                                    type="monotone"
                                    dataKey="price"
                                    stroke={strokeColor}
                                    strokeWidth={1.5}
                                    dot={false}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Price */}
                    <p className="text-lg font-bold text-white">
                        {formatPrice(coin.price)}
                    </p>
                </div>

                {/* Hover Glow */}
                <div
                    className={`absolute inset-0 rounded-[20px] opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none ${isPositive
                            ? "shadow-[inset_0_0_30px_rgba(16,185,129,0.1)]"
                            : "shadow-[inset_0_0_30px_rgba(239,68,68,0.1)]"
                        }`}
                />
            </div>
        );
    };

    return (
        <div className="crypto-card fade-in-up group overflow-visible">
            {/* Gradient Accent Line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500" />

            <div className="p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <div className="absolute inset-0 rounded-xl blur-md bg-cyan-500/30" />
                            <div className="relative p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30">
                                <Zap className="w-6 h-6 text-cyan-400" />
                            </div>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white">Trending Coins</h3>
                            <p className="text-sm text-gray-500">7-Day Price Trends</p>
                        </div>
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => scroll("left")}
                            className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                        >
                            <ChevronLeft className="w-5 h-5 text-white" />
                        </button>
                        <button
                            onClick={() => scroll("right")}
                            className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                        >
                            <ChevronRight className="w-5 h-5 text-white" />
                        </button>
                    </div>
                </div>

                {/* Scrollable Cards Container */}
                <div
                    ref={scrollRef}
                    className="flex gap-4 overflow-x-auto scrollbar-hide pb-2"
                    style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                >
                    {coins.map((coin, index) => (
                        <SparklineCard key={coin.coinId} coin={coin} index={index} />
                    ))}
                </div>
            </div>

            {/* Hover Glow Effect */}
            <div className="absolute inset-0 rounded-[20px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none shadow-[inset_0_0_40px_rgba(6,182,212,0.1)]" />
        </div>
    );
}
