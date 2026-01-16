"use client";

import React from "react";
import { BarChart3, TrendingUp, TrendingDown, Crown, Medal, Award } from "lucide-react";
import type { CryptoMarket } from "@/lib/schemas";

interface CryptoMarketTemplateProps extends CryptoMarket {}

export default function CryptoMarketTemplate(props: CryptoMarketTemplateProps) {
    const { coins, currency } = props;

    const formatPrice = (value: number) =>
        new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: currency.toUpperCase(),
            minimumFractionDigits: 2,
            maximumFractionDigits: 6,
        }).format(value);

    const formatMarketCap = (value: number) =>
        new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: currency.toUpperCase(),
            notation: "compact",
            maximumFractionDigits: 2,
        }).format(value);

    const getRankIcon = (rank: number) => {
        switch (rank) {
            case 1:
                return <Crown className="w-4 h-4 text-yellow-400" />;
            case 2:
                return <Medal className="w-4 h-4 text-gray-300" />;
            case 3:
                return <Award className="w-4 h-4 text-amber-600" />;
            default:
                return null;
        }
    };

    return (
        <div className="crypto-card fade-in-up">
            {/* Gradient Accent Line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />

            <div className="p-6">
                {/* Header */}
                <div className="flex items-center gap-3 mb-6">
                    <div className="relative">
                        <div className="absolute inset-0 rounded-xl blur-md bg-purple-500/30" />
                        <div className="relative p-3 rounded-xl bg-purple-500/10 border border-purple-500/30">
                            <BarChart3 className="w-6 h-6 text-purple-400" />
                        </div>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-white">
                            Top Cryptocurrencies
                        </h3>
                        <p className="text-sm text-gray-500">
                            Ranked by Market Capitalization
                        </p>
                    </div>
                </div>

                {/* Table */}
                <div className="glass-table overflow-hidden">
                    <table className="w-full">
                        <thead>
                            <tr>
                                <th className="text-left py-4 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                    #
                                </th>
                                <th className="text-left py-4 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                    Asset
                                </th>
                                <th className="text-right py-4 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                    Price
                                </th>
                                <th className="text-right py-4 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                    24h Change
                                </th>
                                <th className="text-right py-4 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                    Market Cap
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {coins.map((coin, index) => {
                                const isPositive = coin.priceChange24h >= 0;
                                return (
                                    <tr
                                        key={coin.coinId}
                                        className="group transition-all duration-300"
                                        style={{
                                            animationDelay: `${index * 50}ms`,
                                        }}
                                    >
                                        <td className="py-4 px-4">
                                            <div className="flex items-center gap-2">
                                                {getRankIcon(coin.rank)}
                                                <span
                                                    className={`text-sm font-medium ${
                                                        coin.rank <= 3
                                                            ? "text-white"
                                                            : "text-gray-500"
                                                    }`}
                                                >
                                                    {coin.rank}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="py-4 px-4">
                                            <div className="flex items-center gap-3">
                                                <div
                                                    className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold ${
                                                        isPositive
                                                            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                                                            : "bg-red-500/10 text-red-400 border border-red-500/20"
                                                    }`}
                                                >
                                                    {coin.symbol.slice(0, 2).toUpperCase()}
                                                </div>
                                                <div>
                                                    <p className="font-semibold text-white group-hover:text-indigo-400 transition-colors">
                                                        {coin.coinName}
                                                    </p>
                                                    <p className="text-xs text-gray-500 uppercase tracking-wider">
                                                        {coin.symbol}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-4 px-4 text-right">
                                            <span className="font-semibold text-white">
                                                {formatPrice(coin.currentPrice)}
                                            </span>
                                        </td>
                                        <td className="py-4 px-4 text-right">
                                            <div
                                                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg ${
                                                    isPositive
                                                        ? "bg-emerald-500/10 border border-emerald-500/20"
                                                        : "bg-red-500/10 border border-red-500/20"
                                                }`}
                                            >
                                                {isPositive ? (
                                                    <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                                                ) : (
                                                    <TrendingDown className="w-3.5 h-3.5 text-red-400" />
                                                )}
                                                <span
                                                    className={`text-sm font-semibold ${
                                                        isPositive
                                                            ? "text-emerald-400"
                                                            : "text-red-400"
                                                    }`}
                                                >
                                                    {isPositive ? "+" : ""}
                                                    {coin.priceChange24h.toFixed(2)}%
                                                </span>
                                            </div>
                                        </td>
                                        <td className="py-4 px-4 text-right">
                                            <span className="text-gray-300 font-medium">
                                                {formatMarketCap(coin.marketCap)}
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                {/* Footer Stats */}
                <div className="mt-6 pt-4 border-t border-white/5">
                    <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">
                            Showing {coins.length} assets
                        </span>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                                <span className="text-gray-400">
                                    {coins.filter((c) => c.priceChange24h >= 0).length} gaining
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-red-500" />
                                <span className="text-gray-400">
                                    {coins.filter((c) => c.priceChange24h < 0).length} losing
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
