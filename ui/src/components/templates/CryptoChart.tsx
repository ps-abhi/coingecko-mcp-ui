"use client";

import React from "react";
import { LineChart, TrendingUp, TrendingDown, Clock, Sparkles } from "lucide-react";
import {
    LineChart as RechartsLineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Area,
    AreaChart,
} from "recharts";
import type { CryptoChart } from "@/lib/schemas";

interface CryptoChartTemplateProps extends CryptoChart {}

export default function CryptoChartTemplate(props: CryptoChartTemplateProps) {
    const { coinName, symbol, currency, timeRange, priceData } = props;

    // Format data for recharts
    const chartData = priceData.map((point) => ({
        date: new Date(point.timestamp).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
        }),
        price: point.price,
    }));

    // Calculate price range for better Y-axis display
    const prices = priceData.map((p) => p.price);
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    const currentPrice = prices[prices.length - 1];
    const startPrice = prices[0];
    const priceChange = ((currentPrice - startPrice) / startPrice) * 100;
    const isPositive = priceChange >= 0;

    const formatPrice = (value: number) =>
        new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: currency.toUpperCase(),
            minimumFractionDigits: 0,
            maximumFractionDigits: 2,
        }).format(value);

    // Gradient colors based on trend
    const gradientId = `gradient-${symbol}`;
    const strokeColor = isPositive ? "#10b981" : "#ef4444";
    const gradientStartColor = isPositive ? "rgba(16, 185, 129, 0.3)" : "rgba(239, 68, 68, 0.3)";
    const gradientEndColor = "rgba(0, 0, 0, 0)";

    return (
        <div className="crypto-card fade-in-up group">
            {/* Gradient Accent Line */}
            <div
                className={`absolute top-0 left-0 right-0 h-1 ${
                    isPositive
                        ? "bg-gradient-to-r from-emerald-500 via-green-400 to-teal-500"
                        : "bg-gradient-to-r from-red-500 via-rose-400 to-pink-500"
                }`}
            />

            <div className="p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <div className="absolute inset-0 rounded-xl blur-md bg-indigo-500/30" />
                            <div className="relative p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/30">
                                <LineChart className="w-6 h-6 text-indigo-400" />
                            </div>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                {coinName}
                                <Sparkles className="w-4 h-4 text-yellow-400" />
                            </h3>
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">
                                    {symbol}
                                </span>
                                <span className="text-gray-600">|</span>
                                <span className="text-sm text-gray-400 flex items-center gap-1">
                                    <Clock className="w-3.5 h-3.5" />
                                    {timeRange}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Price Change Badge */}
                    <div
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl ${
                            isPositive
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
                            className={`text-lg font-bold ${
                                isPositive ? "text-emerald-400" : "text-red-400"
                            }`}
                        >
                            {isPositive ? "+" : ""}
                            {priceChange.toFixed(2)}%
                        </span>
                    </div>
                </div>

                {/* Price Summary */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                            Current
                        </p>
                        <p className="text-lg font-bold text-white">{formatPrice(currentPrice)}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                            High
                        </p>
                        <p className="text-lg font-bold text-emerald-400">{formatPrice(maxPrice)}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                            Low
                        </p>
                        <p className="text-lg font-bold text-red-400">{formatPrice(minPrice)}</p>
                    </div>
                </div>

                {/* Chart Container */}
                <div className="chart-container">
                    <div className="h-72 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData}>
                                <defs>
                                    <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor={gradientStartColor} />
                                        <stop offset="100%" stopColor={gradientEndColor} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    stroke="rgba(255, 255, 255, 0.05)"
                                    vertical={false}
                                />
                                <XAxis
                                    dataKey="date"
                                    tick={{ fontSize: 11, fill: "#71717a" }}
                                    stroke="rgba(255, 255, 255, 0.1)"
                                    tickLine={false}
                                    axisLine={false}
                                    dy={10}
                                />
                                <YAxis
                                    domain={[minPrice * 0.98, maxPrice * 1.02]}
                                    tick={{ fontSize: 11, fill: "#71717a" }}
                                    stroke="rgba(255, 255, 255, 0.1)"
                                    tickFormatter={(value) => formatPrice(value)}
                                    tickLine={false}
                                    axisLine={false}
                                    dx={-10}
                                    width={80}
                                />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: "rgba(20, 20, 35, 0.95)",
                                        border: "1px solid rgba(255, 255, 255, 0.1)",
                                        borderRadius: "12px",
                                        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.4)",
                                        backdropFilter: "blur(10px)",
                                    }}
                                    labelStyle={{
                                        color: "#a1a1aa",
                                        fontSize: "12px",
                                        marginBottom: "4px",
                                    }}
                                    itemStyle={{
                                        color: "#ffffff",
                                        fontSize: "14px",
                                        fontWeight: "600",
                                    }}
                                    formatter={(value: number | undefined) => [
                                        formatPrice(value ?? 0),
                                        "Price",
                                    ]}
                                    cursor={{
                                        stroke: "rgba(99, 102, 241, 0.3)",
                                        strokeWidth: 2,
                                    }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="price"
                                    stroke={strokeColor}
                                    strokeWidth={2.5}
                                    fill={`url(#${gradientId})`}
                                    dot={false}
                                    activeDot={{
                                        r: 6,
                                        fill: strokeColor,
                                        stroke: "#ffffff",
                                        strokeWidth: 2,
                                    }}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Hover Glow Effect */}
            <div className="absolute inset-0 rounded-[20px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none shadow-[inset_0_0_40px_rgba(99,102,241,0.1)]" />
        </div>
    );
}
