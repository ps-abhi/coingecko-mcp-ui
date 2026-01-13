"use client";

import type { Message } from "@crayonai/react-core";
import dynamic from "next/dynamic";
import "@crayonai/react-ui/styles/index.css";
import {
  CryptoPriceTemplate,
  CryptoChartTemplate,
  CryptoMarketTemplate,
  TextTemplate,
} from "@/components/templates";

// Dynamic import CrayonChat to prevent hydration mismatch
const CrayonChat = dynamic(
  () => import("@crayonai/react-ui").then((mod) => mod.CrayonChat),
  {
    ssr: false,
    loading: () => (
      <div className="flex items-center justify-center h-full">
        <p className="text-gray-400">Loading chat...</p>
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

  // Return the response directly - CrayonChat parses the SSE stream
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
];

export default function Home() {
  return (
    <main className="h-screen bg-gray-950 text-white flex flex-col">
      <header className="p-4 border-b border-gray-800 shrink-0">
        <h1 className="text-xl font-bold text-center">
          🪙 CoinGecko Assistant
        </h1>
        <p className="text-sm text-gray-400 text-center mt-1">
          Ask about cryptocurrency prices, charts, and market data
        </p>
      </header>
      <div className="flex-1 min-h-0">
        <CrayonChat
          processMessage={processMessage}
          responseTemplates={responseTemplates}
        />
      </div>
    </main>
  );
}
