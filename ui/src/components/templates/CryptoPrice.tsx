"use client";

import React from "react";
import { TrendingUp, TrendingDown, Coins, Activity, BarChart3 } from "lucide-react";
import type { CryptoPrice } from "@/lib/schemas";

interface CryptoPriceTemplateProps extends CryptoPrice {}

export default function CryptoPriceTemplate(props: CryptoPriceTemplateProps) {
    const {
        coinName,
        symbol,
        currentPrice,
        priceChange24h,
        marketCap,
        volume24h,
        currency,
    } = props;

    const isPositive = priceChange24h >= 0;
    const formattedPrice = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: currency.toUpperCase(),
        minimumFractionDigits: 2,
        maximumFractionDigits: 6,
    }).format(currentPrice);

    const formattedMarketCap = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: currency.toUpperCase(),
        notation: "compact",
        maximumFractionDigits: 2,
    }).format(marketCap);

    const formattedVolume = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: currency.toUpperCase(),
        notation: "compact",
        maximumFractionDigits: 2,
    }).format(volume24h);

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

            {/* Card Content */}
            <div className="p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <div
                                className={`absolute inset-0 rounded-xl blur-md ${
                                    isPositive ? "bg-emerald-500/30" : "bg-red-500/30"
                                }`}
                            />
                            <div
                                className={`relative p-3 rounded-xl border ${
                                    isPositive
                                        ? "bg-emerald-500/10 border-emerald-500/30"
                                        : "bg-red-500/10 border-red-500/30"
                                }`}
                            >
                                <Coins
                                    className={`w-6 h-6 ${
                                        isPositive ? "text-emerald-400" : "text-red-400"
                                    }`}
                                />
                            </div>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white">{coinName}</h3>
                            <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">
                                {symbol}
                            </span>
                        </div>
                    </div>

                    {/* Live Indicator */}
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                        <span className="relative flex h-2.5 w-2.5">
                            <span
                                className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                                    isPositive ? "bg-emerald-400" : "bg-red-400"
                                }`}
                            />
                            <span
                                className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                                    isPositive ? "bg-emerald-500" : "bg-red-500"
                                }`}
                            />
                        </span>
                        <span className="text-xs font-medium text-gray-400">Live</span>
                    </div>
                </div>

                {/* Price Section */}
                <div className="mb-6">
                    <div className="flex items-baseline gap-3 mb-2">
                        <span className="text-4xl font-bold text-white tracking-tight">
                            {formattedPrice}
                        </span>
                        <div
                            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg ${
                                isPositive
                                    ? "bg-emerald-500/15 border border-emerald-500/30"
                                    : "bg-red-500/15 border border-red-500/30"
                            }`}
                        >
                            {isPositive ? (
                                <TrendingUp className="w-4 h-4 text-emerald-400" />
                            ) : (
                                <TrendingDown className="w-4 h-4 text-red-400" />
                            )}
                            <span
                                className={`text-sm font-semibold ${
                                    isPositive ? "text-emerald-400" : "text-red-400"
                                }`}
                            >
                                {isPositive ? "+" : ""}
                                {priceChange24h.toFixed(2)}%
                            </span>
                        </div>
                    </div>
                    <p className="text-sm text-gray-500">24 hour change</p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 group-hover:border-white/10 transition-colors">
                        <div className="flex items-center gap-2 mb-2">
                            <BarChart3 className="w-4 h-4 text-indigo-400" />
                            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Market Cap
                            </p>
                        </div>
                        <p className="text-lg font-bold text-white">{formattedMarketCap}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 group-hover:border-white/10 transition-colors">
                        <div className="flex items-center gap-2 mb-2">
                            <Activity className="w-4 h-4 text-purple-400" />
                            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                                24h Volume
                            </p>
                        </div>
                        <p className="text-lg font-bold text-white">{formattedVolume}</p>
                    </div>
                </div>
            </div>

            {/* Hover Glow Effect */}
            <div
                className={`absolute inset-0 rounded-[20px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none ${
                    isPositive
                        ? "shadow-[inset_0_0_40px_rgba(16,185,129,0.1)]"
                        : "shadow-[inset_0_0_40px_rgba(239,68,68,0.1)]"
                }`}
            />
        </div>
    );
}
