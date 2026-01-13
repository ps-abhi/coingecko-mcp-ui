"use client";

import React from "react";
import { Card, CardHeader } from "@crayonai/react-ui";
import { TrendingUp, TrendingDown, Coins } from "lucide-react";
import type { CryptoPrice } from "@/lib/schemas";

interface CryptoPriceTemplateProps extends CryptoPrice { }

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
    const formattedPrice = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency.toUpperCase(),
        minimumFractionDigits: 2,
        maximumFractionDigits: 6,
    }).format(currentPrice);

    const formattedMarketCap = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency.toUpperCase(),
        notation: 'compact',
        maximumFractionDigits: 2,
    }).format(marketCap);

    const formattedVolume = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency.toUpperCase(),
        notation: 'compact',
        maximumFractionDigits: 2,
    }).format(volume24h);

    return (
        <Card variant="card" width="standard">
            <CardHeader
                title={
                    <div className="flex items-center gap-2">
                        <span className="font-bold text-lg">{coinName}</span>
                        <span className="text-gray-500 uppercase text-sm">{symbol}</span>
                    </div>
                }
                icon={<Coins size="1.2em" />}
            />
            <div className="p-4 space-y-4">
                <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold">{formattedPrice}</span>
                    <span
                        className={`flex items-center gap-1 text-sm font-medium ${isPositive ? "text-green-500" : "text-red-500"
                            }`}
                    >
                        {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                        {isPositive ? "+" : ""}{priceChange24h.toFixed(2)}%
                    </span>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                        <p className="text-gray-500">Market Cap</p>
                        <p className="font-semibold">{formattedMarketCap}</p>
                    </div>
                    <div>
                        <p className="text-gray-500">24h Volume</p>
                        <p className="font-semibold">{formattedVolume}</p>
                    </div>
                </div>
            </div>
        </Card>
    );
}
