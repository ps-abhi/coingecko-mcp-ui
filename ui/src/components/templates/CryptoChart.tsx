"use client";

import React from "react";
import { Card, CardHeader } from "@crayonai/react-ui";
import { LineChart } from "lucide-react";
import {
    LineChart as RechartsLineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";
import type { CryptoChart } from "@/lib/schemas";

interface CryptoChartTemplateProps extends CryptoChart { }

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
    const priceChange = ((prices[prices.length - 1] - prices[0]) / prices[0]) * 100;
    const isPositive = priceChange >= 0;

    const formatPrice = (value: number) =>
        new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: currency.toUpperCase(),
            minimumFractionDigits: 0,
            maximumFractionDigits: 2,
        }).format(value);

    return (
        <Card variant="card" width="standard">
            <CardHeader
                title={
                    <div className="flex items-center gap-2">
                        <span className="font-bold">{coinName}</span>
                        <span className="text-gray-500 uppercase text-sm">{symbol}</span>
                        <span className="text-gray-400 text-sm">({timeRange})</span>
                    </div>
                }
                icon={<LineChart size="1.2em" />}
            />
            <div className="p-4">
                <div className="mb-2">
                    <span
                        className={`text-sm font-medium ${isPositive ? "text-green-500" : "text-red-500"
                            }`}
                    >
                        {isPositive ? "+" : ""}{priceChange.toFixed(2)}%
                    </span>
                    <span className="text-gray-500 text-sm"> over {timeRange}</span>
                </div>

                <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <RechartsLineChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                            <XAxis
                                dataKey="date"
                                tick={{ fontSize: 12, fill: "#9CA3AF" }}
                                stroke="#374151"
                            />
                            <YAxis
                                domain={[minPrice * 0.98, maxPrice * 1.02]}
                                tick={{ fontSize: 12, fill: "#9CA3AF" }}
                                stroke="#374151"
                                tickFormatter={(value) => formatPrice(value)}
                            />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: "#1F2937",
                                    border: "1px solid #374151",
                                    borderRadius: "8px",
                                }}
                                labelStyle={{ color: "#9CA3AF" }}
                                formatter={(value: number | undefined) => [
                                    formatPrice(value ?? 0),
                                    "Price",
                                ]}
                            />
                            <Line
                                type="monotone"
                                dataKey="price"
                                stroke={isPositive ? "#10B981" : "#EF4444"}
                                strokeWidth={2}
                                dot={false}
                                activeDot={{ r: 4, fill: isPositive ? "#10B981" : "#EF4444" }}
                            />
                        </RechartsLineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </Card>
    );
}
