"use client";

import type { Message } from "@crayonai/react-core";
import dynamic from "next/dynamic";
import {
  CryptoPriceTemplate,
  CryptoChartTemplate,
  CryptoMarketTemplate,
  TextTemplate,
  MarketDominanceTemplate,
  GainersLosersTemplate,
  CoinInsightsTemplate,
  SparklineCarouselTemplate,
  FollowUpSuggestionsTemplate,
} from "@/components/templates";
import { Sparkles, TrendingUp, Coins } from "lucide-react";

// Dynamic import CrayonChat to prevent hydration mismatch
const CrayonChat = dynamic(
  () => import("@crayonai/react-ui").then((mod) => mod.CrayonChat),
  {
    ssr: false,
    loading: () => (
      <div className="flex items-center justify-center h-full">
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 animate-spin opacity-20" />
            <div className="absolute inset-2 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 animate-pulse" />
          </div>
          <p className="text-gray-400 font-medium">Initializing...</p>
        </div>
      </div>
    ),
  }
);

// Process messages by calling the API endpoint
const processMessage = async ({
  threadId,
  messages,
  abortController,
}: {
  threadId: string;
  messages: Message[];
  abortController: AbortController;
}) => {
  const response = await fetch("/api/chat", {
    method: "POST",
    body: JSON.stringify({ threadId, messages }),
    headers: {
      "Content-Type": "application/json",
      Accept: "text/event-stream",
    },
    signal: abortController.signal,
  });

  return response;
};

// Response templates configuration
const responseTemplates = [
  {
    name: "crypto_price",
    Component: CryptoPriceTemplate,
  },
  {
    name: "crypto_chart",
    Component: CryptoChartTemplate,
  },
  {
    name: "crypto_market",
    Component: CryptoMarketTemplate,
  },
  {
    name: "text",
    Component: TextTemplate,
  },
  {
    name: "market_dominance",
    Component: MarketDominanceTemplate,
  },
  {
    name: "gainers_losers",
    Component: GainersLosersTemplate,
  },
  {
    name: "coin_insights",
    Component: CoinInsightsTemplate,
  },
  {
    name: "sparkline_carousel",
    Component: SparklineCarouselTemplate,
  },
  {
    name: "follow_up_suggestions",
    Component: FollowUpSuggestionsTemplate,
  },
];

// Custom theme for glassmorphism look
const customTheme = {
  backgroundFills: "transparent",
  containerFills: "rgba(20, 20, 35, 0.95)",
  sunkFills: "rgba(30, 30, 50, 0.8)",
  overlayFills: "rgba(0, 0, 0, 0.6)",
  chatContainerBg: "transparent",
  chatAssistantResponseBg: "transparent",
  chatAssistantResponseText: "rgba(255, 255, 255, 0.95)",
  chatUserResponseBg: "rgba(99, 102, 241, 0.2)",
  chatUserResponseText: "rgba(255, 255, 255, 1)",
  primaryText: "rgba(255, 255, 255, 1)",
  secondaryText: "rgba(161, 161, 170, 1)",
  disabledText: "rgba(113, 113, 122, 1)",
  strokeDefault: "rgba(255, 255, 255, 0.1)",
  strokeEmphasis: "rgba(99, 102, 241, 0.5)",
  interactiveAccent: "rgba(99, 102, 241, 1)",
};

export default function Home() {
  return (
    <>
      {/* Animated Background */}
      <div className="animated-bg" />

      {/* Floating Orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      <main className="relative h-screen flex flex-col overflow-hidden">
        {/* Glassmorphism Header */}
        <header className="header-glass relative z-20 shrink-0">
          <div className="max-w-6xl mx-auto px-6 py-4">
            <div className="flex items-center justify-center gap-4">
              {/* Logo Section */}
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-xl blur-lg opacity-50" />
                  <div className="relative p-2.5 rounded-xl bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-pink-500/20 border border-white/10">
                    <Coins className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gradient flex items-center gap-2">
                    CoinGecko Assistant
                    <Sparkles className="w-4 h-4 text-yellow-400 animate-pulse" />
                  </h1>
                  <p className="text-xs text-gray-400 flex items-center gap-1.5">
                    <TrendingUp className="w-3 h-3" />
                    Real-time crypto insights powered by AI
                  </p>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
          </div>
        </header>

        {/* Chat Container */}
        <div className="flex-1 min-h-0 relative z-10">
          <CrayonChat
            processMessage={processMessage}
            responseTemplates={responseTemplates}
            theme={customTheme}
          />
        </div>
      </main>
    </>
  );
}
