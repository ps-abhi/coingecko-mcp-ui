"use client";

import React from "react";
import { TrendingUp, TrendingDown, Flame, Skull } from "lucide-react";
import type { GainersLosers } from "@/lib/schemas";

interface GainersLosersTemplateProps extends GainersLosers { }

export default function GainersLosersTemplate(props: GainersLosersTemplateProps) {
    const { gainers, losers } = props;

    const formatPrice = (value: number) =>
        new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 2,
            maximumFractionDigits: value < 1 ? 6 : 2,
        }).format(value);

    const CoinRow = ({
        coin,
        type,
        index,
    }: {
        coin: { name: string; symbol: string; price: number; change24h: number; imageUrl?: string };
        type: "gainer" | "loser";
        index: number;
    }) => {
        const isGainer = type === "gainer";
        const absChange = Math.abs(coin.change24h);
        const maxChange = 100; // For bar width normalization
        const barWidth = Math.min((absChange / maxChange) * 100, 100);

        return (
            <div
                className="relative p-3 rounded-xl bg-white/[0.02] border border-white/5 group/row hover:border-white/10 transition-all duration-300"
                style={{ animationDelay: `${index * 50}ms` }}
            >
                {/* Background bar */}
                <div
                    className={`absolute left-0 top-0 bottom-0 rounded-xl opacity-20 transition-all duration-500 ${isGainer ? "bg-emerald-500" : "bg-red-500"
                        }`}
                    style={{ width: `${barWidth}%` }}
                />

                <div className="relative flex items-center gap-3">
                    {/* Rank */}
                    <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${isGainer
                                ? "bg-emerald-500/20 text-emerald-400"
                                : "bg-red-500/20 text-red-400"
                            }`}
                    >
                        {index + 1}
                    </div>

                    {/* Coin Icon */}
                    <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold ${isGainer
                                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                                : "bg-red-500/10 text-red-400 border border-red-500/20"
                            }`}
                    >
                        {coin.symbol.slice(0, 2).toUpperCase()}
                    </div>

                    {/* Coin Info */}
                    <div className="flex-1 min-w-0">
                        <p className="font-semibold text-white truncate group-hover/row:text-indigo-400 transition-colors">
                            {coin.name}
                        </p>
                        <p className="text-xs text-gray-500 uppercase tracking-wider">
                            {coin.symbol}
                        </p>
                    </div>

                    {/* Price & Change */}
                    <div className="text-right">
                        <p className="font-semibold text-white text-sm">
                            {formatPrice(coin.price)}
                        </p>
                        <div
                            className={`flex items-center justify-end gap-1 ${isGainer ? "text-emerald-400" : "text-red-400"
                                }`}
                        >
                            {isGainer ? (
                                <TrendingUp className="w-3.5 h-3.5" />
                            ) : (
                                <TrendingDown className="w-3.5 h-3.5" />
                            )}
                            <span className="text-sm font-bold">
                                {isGainer ? "+" : ""}
                                {coin.change24h.toFixed(2)}%
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="crypto-card fade-in-up group">
            {/* Gradient Accent Line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-yellow-500 to-red-500" />

            <div className="p-6">
                {/* Header */}
                <div className="flex items-center gap-3 mb-6">
                    <div className="relative">
                        <div className="absolute inset-0 rounded-xl blur-md bg-gradient-to-r from-emerald-500/30 to-red-500/30" />
                        <div className="relative p-3 rounded-xl bg-gradient-to-r from-emerald-500/10 to-red-500/10 border border-white/10">
                            <TrendingUp className="w-6 h-6 text-white" />
                        </div>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-white">Market Movers</h3>
                        <p className="text-sm text-gray-500">Top Gainers & Losers (24h)</p>
                    </div>
                </div>

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Gainers Column */}
                    <div>
                        <div className="flex items-center gap-2 mb-3">
                            <Flame className="w-4 h-4 text-emerald-400" />
                            <span className="text-sm font-semibold text-emerald-400 uppercase tracking-wider">
                                Top Gainers
                            </span>
                        </div>
                        <div className="space-y-2">
                            {gainers.slice(0, 5).map((coin, index) => (
                                <CoinRow
                                    key={coin.symbol}
                                    coin={coin}
                                    type="gainer"
                                    index={index}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Losers Column */}
                    <div>
                        <div className="flex items-center gap-2 mb-3">
                            <Skull className="w-4 h-4 text-red-400" />
                            <span className="text-sm font-semibold text-red-400 uppercase tracking-wider">
                                Top Losers
                            </span>
                        </div>
                        <div className="space-y-2">
                            {losers.slice(0, 5).map((coin, index) => (
                                <CoinRow
                                    key={coin.symbol}
                                    coin={coin}
                                    type="loser"
                                    index={index}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Hover Glow Effect */}
            <div className="absolute inset-0 rounded-[20px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none shadow-[inset_0_0_40px_rgba(99,102,241,0.1)]" />
        </div>
    );
}
