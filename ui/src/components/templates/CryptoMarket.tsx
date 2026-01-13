"use client";

import React from "react";
import { Card, CardHeader } from "@crayonai/react-ui";
import { BarChart3, TrendingUp, TrendingDown } from "lucide-react";
import type { CryptoMarket } from "@/lib/schemas";

interface CryptoMarketTemplateProps extends CryptoMarket { }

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

    return (
        <Card variant="card" width="standard">
            <CardHeader
                title={
                    <span className="font-bold">
                        Top Cryptocurrencies by Market Cap
                    </span>
                }
                icon={<BarChart3 size="1.2em" />}
            />
            <div className="p-4 overflow-x-auto">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-gray-700">
                            <th className="text-left py-2 px-2 text-gray-400">#</th>
                            <th className="text-left py-2 px-2 text-gray-400">Coin</th>
                            <th className="text-right py-2 px-2 text-gray-400">Price</th>
                            <th className="text-right py-2 px-2 text-gray-400">24h %</th>
                            <th className="text-right py-2 px-2 text-gray-400">Market Cap</th>
                        </tr>
                    </thead>
                    <tbody>
                        {coins.map((coin) => {
                            const isPositive = coin.priceChange24h >= 0;
                            return (
                                <tr
                                    key={coin.coinId}
                                    className="border-b border-gray-800 hover:bg-gray-800/50 transition-colors"
                                >
                                    <td className="py-3 px-2 text-gray-500">{coin.rank}</td>
                                    <td className="py-3 px-2">
                                        <div className="flex items-center gap-2">
                                            <span className="font-medium">{coin.coinName}</span>
                                            <span className="text-gray-500 uppercase text-xs">
                                                {coin.symbol}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="py-3 px-2 text-right font-medium">
                                        {formatPrice(coin.currentPrice)}
                                    </td>
                                    <td
                                        className={`py-3 px-2 text-right font-medium ${isPositive ? "text-green-500" : "text-red-500"
                                            }`}
                                    >
                                        <span className="flex items-center justify-end gap-1">
                                            {isPositive ? (
                                                <TrendingUp size={14} />
                                            ) : (
                                                <TrendingDown size={14} />
                                            )}
                                            {isPositive ? "+" : ""}{coin.priceChange24h.toFixed(2)}%
                                        </span>
                                    </td>
                                    <td className="py-3 px-2 text-right text-gray-300">
                                        {formatMarketCap(coin.marketCap)}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </Card>
    );
}
