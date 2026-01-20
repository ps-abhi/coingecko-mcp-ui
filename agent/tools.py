# """
# Custom tools for CoinGecko Generative UI Agent

# This module contains hardcoded tools for testing purposes, especially for chart data
# Initially written to check if the agent was working properly
# """

# import time
# from typing import Optional
# import random


# def get_sample_chart_data(
#     coin_id: str = "bitcoin",
#     days: int = 7,
#     currency: str = "usd"
# ) -> dict:
#     """
#     Get sample price chart data for a cryptocurrency.
    
#     This is a hardcoded tool that returns realistic-looking sample price data
#     for testing the CryptoChart UI component. Use this tool when the user asks
#     for price charts, historical price data, or price trends.
    
#     Args:
#         coin_id: The CoinGecko ID of the cryptocurrency (e.g., 'bitcoin', 'ethereum', 'solana')
#         days: Number of days of historical data (7, 14, 30, 90, 365)
#         currency: The currency for price values (default: 'usd')
    
#     Returns:
#         A dictionary containing chart data with coinId, coinName, symbol, currency,
#         timeRange, and priceData array.
#     """
    
#     # Sample coin metadata
#     coin_metadata = {
#         "bitcoin": {"name": "Bitcoin", "symbol": "BTC", "base_price": 105000},
#         "ethereum": {"name": "Ethereum", "symbol": "ETH", "base_price": 3500},
#         "solana": {"name": "Solana", "symbol": "SOL", "base_price": 220},
#         "cardano": {"name": "Cardano", "symbol": "ADA", "base_price": 1.05},
#         "dogecoin": {"name": "Dogecoin", "symbol": "DOGE", "base_price": 0.42},
#         "ripple": {"name": "XRP", "symbol": "XRP", "base_price": 2.35},
#         "polkadot": {"name": "Polkadot", "symbol": "DOT", "base_price": 7.50},
#         "avalanche": {"name": "Avalanche", "symbol": "AVAX", "base_price": 42.00},
#     }
    
#     # Get coin info or use defaults
#     coin_info = coin_metadata.get(coin_id.lower(), {
#         "name": coin_id.capitalize(),
#         "symbol": coin_id[:4].upper(),
#         "base_price": 100.0
#     })
    
#     # Format time range display
#     if days <= 7:
#         time_range = f"{days}d"
#     elif days <= 30:
#         time_range = f"{days}d"
#     elif days <= 90:
#         time_range = f"{days // 30}m" if days >= 30 else f"{days}d"
#     else:
#         time_range = "1y"
    
#     # Generate realistic-looking price data
#     # Use deterministic seed for consistent results per coin
#     random.seed(hash(coin_id) % 1000)
    
#     current_time = int(time.time() * 1000)  # Current time in milliseconds
#     ms_per_day = 24 * 60 * 60 * 1000
    
#     base_price = coin_info["base_price"]
#     price_data = []
    
#     # Generate data points (one per day for simplicity)
#     for i in range(days + 1):
#         # Calculate timestamp for this data point
#         timestamp = current_time - (days - i) * ms_per_day
        
#         # Generate price with some volatility
#         # Create a realistic trend with some random walk
#         volatility = base_price * 0.03  # 3% daily volatility
#         trend = (i / days) * base_price * 0.1 * random.choice([-1, 1])  # Overall trend
#         noise = random.gauss(0, volatility)
        
#         price = base_price + trend + noise
#         price = max(price, base_price * 0.7)  # Don't go below 70% of base
#         price = min(price, base_price * 1.3)  # Don't go above 130% of base
        
#         price_data.append({
#             "timestamp": timestamp,
#             "price": round(price, 2 if price > 10 else 6)
#         })
    
#     # Reset random seed
#     random.seed()
    
#     return {
#         "coinId": coin_id.lower(),
#         "coinName": coin_info["name"],
#         "symbol": coin_info["symbol"],
#         "currency": currency.lower(),
#         "timeRange": time_range,
#         "priceData": price_data
#     }


# def get_sample_price_data(coin_id: str = "bitcoin", currency: str = "usd") -> dict:
#     """
#     Get sample current price data for a cryptocurrency.
    
#     This is a hardcoded tool that returns realistic-looking sample price data
#     for testing purposes.
    
#     Args:
#         coin_id: The CoinGecko ID of the cryptocurrency (e.g., 'bitcoin', 'ethereum')
#         currency: The currency for price values (default: 'usd')
    
#     Returns:
#         A dictionary containing price data with coinId, coinName, symbol, 
#         currentPrice, priceChange24h, marketCap, volume24h, and currency.
#     """
    
#     # Sample coin data with realistic values
#     coin_data = {
#         "bitcoin": {
#             "coinName": "Bitcoin",
#             "symbol": "BTC",
#             "currentPrice": 105234.56,
#             "priceChange24h": 2.34,
#             "marketCap": 2050000000000,
#             "volume24h": 45000000000,
#         },
#         "ethereum": {
#             "coinName": "Ethereum",
#             "symbol": "ETH",
#             "currentPrice": 3456.78,
#             "priceChange24h": -1.23,
#             "marketCap": 420000000000,
#             "volume24h": 18000000000,
#         },
#         "solana": {
#             "coinName": "Solana",
#             "symbol": "SOL",
#             "currentPrice": 218.45,
#             "priceChange24h": 5.67,
#             "marketCap": 98000000000,
#             "volume24h": 5200000000,
#         },
#         "cardano": {
#             "coinName": "Cardano",
#             "symbol": "ADA",
#             "currentPrice": 1.05,
#             "priceChange24h": -0.45,
#             "marketCap": 37000000000,
#             "volume24h": 850000000,
#         },
#         "dogecoin": {
#             "coinName": "Dogecoin",
#             "symbol": "DOGE",
#             "currentPrice": 0.42,
#             "priceChange24h": 8.90,
#             "marketCap": 58000000000,
#             "volume24h": 4200000000,
#         },
#     }
    
#     # Get data for requested coin or generate default
#     if coin_id.lower() in coin_data:
#         data = coin_data[coin_id.lower()]
#         return {
#             "coinId": coin_id.lower(),
#             "coinName": data["coinName"],
#             "symbol": data["symbol"],
#             "currentPrice": data["currentPrice"],
#             "priceChange24h": data["priceChange24h"],
#             "marketCap": data["marketCap"],
#             "volume24h": data["volume24h"],
#             "currency": currency.lower(),
#         }
#     else:
#         # Return generic data for unknown coins
#         return {
#             "coinId": coin_id.lower(),
#             "coinName": coin_id.capitalize(),
#             "symbol": coin_id[:4].upper(),
#             "currentPrice": 100.00,
#             "priceChange24h": 0.0,
#             "marketCap": 1000000000,
#             "volume24h": 50000000,
#             "currency": currency.lower(),
#         }


# def get_market_dominance_data() -> dict:
#     """
#     Get market dominance data showing cryptocurrency market share percentages.
    
#     This tool returns market cap dominance for major cryptocurrencies.
#     Use this when the user asks about market dominance, market share, or overall crypto market stats.
    
#     Returns:
#         A dictionary containing dominance data, total market cap, and 24h change.
#     """
#     return {
#         "dominance": [
#             {"coin": "btc", "name": "Bitcoin", "percentage": 56.8},
#             {"coin": "eth", "name": "Ethereum", "percentage": 12.4},
#             {"coin": "usdt", "name": "Tether", "percentage": 4.2},
#             {"coin": "bnb", "name": "BNB", "percentage": 2.8},
#             {"coin": "sol", "name": "Solana", "percentage": 2.5},
#             {"coin": "xrp", "name": "XRP", "percentage": 2.1},
#             {"coin": "usdc", "name": "USD Coin", "percentage": 1.8},
#             {"coin": "others", "name": "Others", "percentage": 17.4},
#         ],
#         "totalMarketCapUsd": 3450000000000,
#         "marketCapChange24h": 2.34,
#     }


# def get_gainers_losers_data() -> dict:
#     """
#     Get top gaining and losing cryptocurrencies in the last 24 hours.
    
#     This tool returns the top 5 gainers and top 5 losers by 24h price change.
#     Use this when the user asks about best/worst performers, top movers, gainers, or losers.
    
#     Returns:
#         A dictionary containing arrays of top gainers and top losers.
#     """
#     return {
#         "gainers": [
#             {"name": "Pepe", "symbol": "PEPE", "price": 0.0000234, "change24h": 45.67},
#             {"name": "Bonk", "symbol": "BONK", "price": 0.0000312, "change24h": 38.45},
#             {"name": "Floki", "symbol": "FLOKI", "price": 0.000245, "change24h": 28.90},
#             {"name": "Render", "symbol": "RNDR", "price": 12.45, "change24h": 22.34},
#             {"name": "Injective", "symbol": "INJ", "price": 42.67, "change24h": 18.56},
#         ],
#         "losers": [
#             {"name": "Terra Luna", "symbol": "LUNA", "price": 0.52, "change24h": -24.56},
#             {"name": "Curve DAO", "symbol": "CRV", "price": 0.45, "change24h": -18.90},
#             {"name": "Maker", "symbol": "MKR", "price": 1567.89, "change24h": -12.34},
#             {"name": "Compound", "symbol": "COMP", "price": 67.89, "change24h": -10.23},
#             {"name": "SushiSwap", "symbol": "SUSHI", "price": 1.23, "change24h": -8.67},
#         ],
#     }


# def get_coin_insights_data(coin_id: str = "bitcoin") -> dict:
#     """
#     Get detailed insights for a cryptocurrency including developer activity and sentiment.
    
#     This tool returns developer metrics (GitHub stats), community sentiment, and categories.
#     Use this when the user asks for deep dive info, developer activity, GitHub stats, or sentiment.
    
#     Args:
#         coin_id: The CoinGecko ID of the cryptocurrency (default: 'bitcoin')
    
#     Returns:
#         A dictionary containing coin insights with developer data and sentiment.
#     """
#     insights_data = {
#         "bitcoin": {
#             "coinName": "Bitcoin",
#             "symbol": "BTC",
#             "sentiment": {"upPercentage": 78.5, "downPercentage": 21.5},
#             "developerData": {
#                 "githubStars": 75400,
#                 "forks": 35600,
#                 "commits4Weeks": 87,
#                 "pullRequestsMerged": 4521,
#                 "contributors": 892,
#             },
#             "categories": ["Cryptocurrency", "Store of Value", "Layer 1", "PoW"],
#             "description": "Bitcoin is a decentralized digital currency that enables instant payments to anyone, anywhere in the world.",
#         },
#         "ethereum": {
#             "coinName": "Ethereum",
#             "symbol": "ETH",
#             "sentiment": {"upPercentage": 72.3, "downPercentage": 27.7},
#             "developerData": {
#                 "githubStars": 47800,
#                 "forks": 19500,
#                 "commits4Weeks": 156,
#                 "pullRequestsMerged": 8934,
#                 "contributors": 1245,
#             },
#             "categories": ["Smart Contract Platform", "Layer 1", "DeFi", "PoS"],
#             "description": "Ethereum is a decentralized platform that enables developers to build and deploy smart contracts and dApps.",
#         },
#         "solana": {
#             "coinName": "Solana",
#             "symbol": "SOL",
#             "sentiment": {"upPercentage": 81.2, "downPercentage": 18.8},
#             "developerData": {
#                 "githubStars": 12500,
#                 "forks": 3200,
#                 "commits4Weeks": 234,
#                 "pullRequestsMerged": 2156,
#                 "contributors": 456,
#             },
#             "categories": ["Smart Contract Platform", "Layer 1", "High Performance", "PoS"],
#             "description": "Solana is a high-performance blockchain supporting builders around the world creating crypto apps.",
#         },
#     }
    
#     if coin_id.lower() in insights_data:
#         return insights_data[coin_id.lower()]
    
#     return {
#         "coinName": coin_id.capitalize(),
#         "symbol": coin_id[:4].upper(),
#         "sentiment": {"upPercentage": 50.0, "downPercentage": 50.0},
#         "developerData": {
#             "githubStars": 1000,
#             "forks": 200,
#             "commits4Weeks": 50,
#             "pullRequestsMerged": 100,
#             "contributors": 20,
#         },
#         "categories": ["Cryptocurrency"],
#         "description": f"Information about {coin_id.capitalize()}.",
#     }


# def get_sparkline_carousel_data() -> dict:
#     """
#     Get trending coins with 7-day sparkline price data for mini-charts.
    
#     This tool returns top coins with their sparkline data for visualization.
#     Use this when the user asks about trending coins, price trends, or mini-charts.
    
#     Returns:
#         A dictionary containing an array of coins with sparkline data.
#     """
#     import random
    
#     def generate_sparkline(base_price: float, trend: float = 0) -> list:
#         """Generate 7-day sparkline data (24 points - one per 7 hours, compact for JSON)."""
#         data = []
#         price = base_price * 0.95  # Start slightly below current
#         for i in range(24):
#             noise = random.gauss(0, base_price * 0.01)
#             trend_component = (i / 24) * base_price * trend
#             price = price + noise + (trend_component / 24)
#             price = max(price, base_price * 0.8)
#             price = min(price, base_price * 1.2)
#             data.append(round(price, 2 if price > 1 else 6))
#         return data
    
#     random.seed(42)  # For consistent demo data
    
#     result = {
#         "coins": [
#             {
#                 "coinId": "bitcoin",
#                 "name": "Bitcoin",
#                 "symbol": "BTC",
#                 "price": 105234.56,
#                 "change24h": 2.34,
#                 "sparklineData": generate_sparkline(105000, 0.02),
#             },
#             {
#                 "coinId": "ethereum",
#                 "name": "Ethereum",
#                 "symbol": "ETH",
#                 "price": 3456.78,
#                 "change24h": -1.23,
#                 "sparklineData": generate_sparkline(3500, -0.01),
#             },
#             {
#                 "coinId": "solana",
#                 "name": "Solana",
#                 "symbol": "SOL",
#                 "price": 218.45,
#                 "change24h": 5.67,
#                 "sparklineData": generate_sparkline(210, 0.05),
#             },
#             {
#                 "coinId": "cardano",
#                 "name": "Cardano",
#                 "symbol": "ADA",
#                 "price": 1.05,
#                 "change24h": -0.45,
#                 "sparklineData": generate_sparkline(1.05, -0.005),
#             },
#             {
#                 "coinId": "dogecoin",
#                 "name": "Dogecoin",
#                 "symbol": "DOGE",
#                 "price": 0.42,
#                 "change24h": 8.90,
#                 "sparklineData": generate_sparkline(0.40, 0.08),
#             },
#             {
#                 "coinId": "avalanche",
#                 "name": "Avalanche",
#                 "symbol": "AVAX",
#                 "price": 42.67,
#                 "change24h": 3.12,
#                 "sparklineData": generate_sparkline(42, 0.03),
#             },
#         ],
#         "currency": "usd",
#     }
    
#     random.seed()  # Reset seed
#     return result


# def get_follow_up_suggestions(context: str = "general") -> dict:
#     """
#     Get contextual follow-up suggestions based on the current conversation.
    
#     This tool returns suggested follow-up queries that the user might want to explore.
#     Use this after answering a query to provide helpful next steps.
    
#     Args:
#         context: The context type (e.g., 'price', 'chart', 'market', 'general')
    
#     Returns:
#         A dictionary containing context message and array of suggestions.
#     """
#     suggestions = {
#         "price": {
#             "context": "Want to explore more about this coin?",
#             "suggestions": [
#                 {"label": "View price chart", "query": "Show me the price chart", "icon": "chart"},
#                 {"label": "See market dominance", "query": "What's the market dominance?", "icon": "pie"},
#                 {"label": "Developer insights", "query": "Show developer activity", "icon": "sparkles"},
#             ],
#         },
#         "chart": {
#             "context": "Here are some related insights you might find useful:",
#             "suggestions": [
#                 {"label": "Top gainers today", "query": "Who are the top gainers?", "icon": "trending"},
#                 {"label": "Compare with ETH", "query": "Compare with Ethereum", "icon": "chart"},
#                 {"label": "Market overview", "query": "Show market dominance", "icon": "globe"},
#             ],
#         },
#         "market": {
#             "context": "Explore more market data:",
#             "suggestions": [
#                 {"label": "Trending coins", "query": "Show trending coins with charts", "icon": "zap"},
#                 {"label": "Top losers", "query": "Who are the biggest losers?", "icon": "trending"},
#                 {"label": "Bitcoin insights", "query": "Deep dive into Bitcoin", "icon": "search"},
#             ],
#         },
#         "general": {
#             "context": "Here are some things you can explore:",
#             "suggestions": [
#                 {"label": "Bitcoin price", "query": "What's the Bitcoin price?", "icon": "search"},
#                 {"label": "Market dominance", "query": "Show market dominance chart", "icon": "pie"},
#                 {"label": "Top movers", "query": "Show top gainers and losers", "icon": "trending"},
#                 {"label": "Trending coins", "query": "Show trending coins", "icon": "zap"},
#             ],
#         },
#     }
    
#     context_key = context.lower() if context.lower() in suggestions else "general"
#     return suggestions[context_key]

