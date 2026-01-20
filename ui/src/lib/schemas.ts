import { z } from "zod";

/**
 * Schema for displaying a single cryptocurrency price card
 */
export const CryptoPriceSchema = z.object({
    coinId: z.string().describe("The CoinGecko ID of the cryptocurrency"),
    coinName: z.string().describe("The name of the cryptocurrency"),
    symbol: z.string().describe("The symbol/ticker of the cryptocurrency"),
    currentPrice: z.number().describe("The current price in the specified currency"),
    priceChange24h: z.number().describe("The 24-hour price change percentage"),
    marketCap: z.number().describe("The market capitalization"),
    volume24h: z.number().describe("The 24-hour trading volume"),
    currency: z.string().default("usd").describe("The currency for price values"),
});

export type CryptoPrice = z.infer<typeof CryptoPriceSchema>;

/**
 * Schema for displaying cryptocurrency price chart
 */
export const CryptoChartSchema = z.object({
    coinId: z.string().describe("The CoinGecko ID of the cryptocurrency"),
    coinName: z.string().describe("The name of the cryptocurrency"),
    symbol: z.string().describe("The symbol/ticker of the cryptocurrency"),
    currency: z.string().default("usd").describe("The currency for price values"),
    timeRange: z.string().describe("The time range for the chart (e.g., '7d', '30d', '1y')"),
    priceData: z.array(z.object({
        timestamp: z.number().describe("Unix timestamp in milliseconds"),
        price: z.number().describe("Price at this timestamp"),
    })).describe("Array of price data points"),
});

export type CryptoChart = z.infer<typeof CryptoChartSchema>;

/**
 * Schema for displaying multiple cryptocurrencies in a table
 */
export const CryptoMarketSchema = z.object({
    coins: z.array(z.object({
        rank: z.number().describe("Market cap rank"),
        coinId: z.string().describe("The CoinGecko ID"),
        coinName: z.string().describe("The name of the cryptocurrency"),
        symbol: z.string().describe("The symbol/ticker"),
        currentPrice: z.number().describe("Current price"),
        priceChange24h: z.number().describe("24h price change percentage"),
        marketCap: z.number().describe("Market capitalization"),
    })).describe("Array of cryptocurrency data"),
    currency: z.string().default("usd").describe("The currency for price values"),
});

export type CryptoMarket = z.infer<typeof CryptoMarketSchema>;

/**
 * Schema for text responses
 */
export const TextResponseSchema = z.object({
    text: z.string().describe("The text content with optional markdown formatting"),
});

export type TextResponse = z.infer<typeof TextResponseSchema>;

/**
 * Schema for market dominance pie/radial chart
 */
export const MarketDominanceSchema = z.object({
    dominance: z.array(z.object({
        coin: z.string().describe("Coin symbol (e.g., 'btc', 'eth')"),
        name: z.string().describe("Full coin name"),
        percentage: z.number().describe("Market cap percentage"),
    })).describe("Array of coin dominance data"),
    totalMarketCapUsd: z.number().describe("Total crypto market cap in USD"),
    marketCapChange24h: z.number().describe("24h market cap change percentage"),
});

export type MarketDominance = z.infer<typeof MarketDominanceSchema>;

/**
 * Schema for top gainers and losers display
 */
export const GainersLosersSchema = z.object({
    gainers: z.array(z.object({
        name: z.string().describe("Coin name"),
        symbol: z.string().describe("Coin symbol"),
        price: z.number().describe("Current price in USD"),
        change24h: z.number().describe("24h price change percentage"),
        imageUrl: z.string().optional().describe("Coin image URL"),
    })).describe("Top gaining coins"),
    losers: z.array(z.object({
        name: z.string().describe("Coin name"),
        symbol: z.string().describe("Coin symbol"),
        price: z.number().describe("Current price in USD"),
        change24h: z.number().describe("24h price change percentage"),
        imageUrl: z.string().optional().describe("Coin image URL"),
    })).describe("Top losing coins"),
});

export type GainersLosers = z.infer<typeof GainersLosersSchema>;

/**
 * Schema for coin deep dive with developer and sentiment data
 */
export const CoinInsightsSchema = z.object({
    coinName: z.string().describe("Full coin name"),
    symbol: z.string().describe("Coin symbol"),
    imageUrl: z.string().optional().describe("Coin image URL"),
    sentiment: z.object({
        upPercentage: z.number().describe("Positive sentiment percentage"),
        downPercentage: z.number().describe("Negative sentiment percentage"),
    }).describe("Community sentiment votes"),
    developerData: z.object({
        githubStars: z.number().describe("GitHub repository stars"),
        forks: z.number().describe("GitHub forks"),
        commits4Weeks: z.number().describe("Commits in last 4 weeks"),
        pullRequestsMerged: z.number().describe("Merged pull requests"),
        contributors: z.number().describe("Pull request contributors"),
    }).describe("Developer activity metrics"),
    categories: z.array(z.string()).describe("Coin categories"),
    description: z.string().optional().describe("Short coin description"),
});

export type CoinInsights = z.infer<typeof CoinInsightsSchema>;

/**
 * Schema for trending coins with sparkline data
 */
export const SparklineCarouselSchema = z.object({
    coins: z.array(z.object({
        coinId: z.string().describe("CoinGecko coin ID"),
        name: z.string().describe("Coin name"),
        symbol: z.string().describe("Coin symbol"),
        price: z.number().describe("Current price"),
        change24h: z.number().describe("24h price change percentage"),
        sparklineData: z.array(z.number()).describe("7-day price sparkline data points"),
        imageUrl: z.string().optional().describe("Coin image URL"),
    })).describe("Array of coins with sparkline data"),
    currency: z.string().default("usd").describe("Currency for prices"),
});

export type SparklineCarousel = z.infer<typeof SparklineCarouselSchema>;

/**
 * Schema for follow-up action suggestions
 */
export const FollowUpSuggestionsSchema = z.object({
    context: z.string().describe("Context message explaining the suggestions"),
    suggestions: z.array(z.object({
        label: z.string().describe("Button label text"),
        query: z.string().describe("Query to execute when clicked"),
        icon: z.string().optional().describe("Optional icon name"),
    })).describe("Array of suggested follow-up actions"),
});

export type FollowUpSuggestions = z.infer<typeof FollowUpSuggestionsSchema>;
