"""
Custom tools for CoinGecko Generative UI Agent

This module contains hardcoded tools for testing purposes, especially for chart data
that is not available through the CoinGecko MCP API.
"""

import time
from typing import Optional
import random


def get_sample_chart_data(
    coin_id: str = "bitcoin",
    days: int = 7,
    currency: str = "usd"
) -> dict:
    """
    Get sample price chart data for a cryptocurrency.
    
    This is a hardcoded tool that returns realistic-looking sample price data
    for testing the CryptoChart UI component. Use this tool when the user asks
    for price charts, historical price data, or price trends.
    
    Args:
        coin_id: The CoinGecko ID of the cryptocurrency (e.g., 'bitcoin', 'ethereum', 'solana')
        days: Number of days of historical data (7, 14, 30, 90, 365)
        currency: The currency for price values (default: 'usd')
    
    Returns:
        A dictionary containing chart data with coinId, coinName, symbol, currency,
        timeRange, and priceData array.
    """
    
    # Sample coin metadata
    coin_metadata = {
        "bitcoin": {"name": "Bitcoin", "symbol": "BTC", "base_price": 105000},
        "ethereum": {"name": "Ethereum", "symbol": "ETH", "base_price": 3500},
        "solana": {"name": "Solana", "symbol": "SOL", "base_price": 220},
        "cardano": {"name": "Cardano", "symbol": "ADA", "base_price": 1.05},
        "dogecoin": {"name": "Dogecoin", "symbol": "DOGE", "base_price": 0.42},
        "ripple": {"name": "XRP", "symbol": "XRP", "base_price": 2.35},
        "polkadot": {"name": "Polkadot", "symbol": "DOT", "base_price": 7.50},
        "avalanche": {"name": "Avalanche", "symbol": "AVAX", "base_price": 42.00},
    }
    
    # Get coin info or use defaults
    coin_info = coin_metadata.get(coin_id.lower(), {
        "name": coin_id.capitalize(),
        "symbol": coin_id[:4].upper(),
        "base_price": 100.0
    })
    
    # Format time range display
    if days <= 7:
        time_range = f"{days}d"
    elif days <= 30:
        time_range = f"{days}d"
    elif days <= 90:
        time_range = f"{days // 30}m" if days >= 30 else f"{days}d"
    else:
        time_range = "1y"
    
    # Generate realistic-looking price data
    # Use deterministic seed for consistent results per coin
    random.seed(hash(coin_id) % 1000)
    
    current_time = int(time.time() * 1000)  # Current time in milliseconds
    ms_per_day = 24 * 60 * 60 * 1000
    
    base_price = coin_info["base_price"]
    price_data = []
    
    # Generate data points (one per day for simplicity)
    for i in range(days + 1):
        # Calculate timestamp for this data point
        timestamp = current_time - (days - i) * ms_per_day
        
        # Generate price with some volatility
        # Create a realistic trend with some random walk
        volatility = base_price * 0.03  # 3% daily volatility
        trend = (i / days) * base_price * 0.1 * random.choice([-1, 1])  # Overall trend
        noise = random.gauss(0, volatility)
        
        price = base_price + trend + noise
        price = max(price, base_price * 0.7)  # Don't go below 70% of base
        price = min(price, base_price * 1.3)  # Don't go above 130% of base
        
        price_data.append({
            "timestamp": timestamp,
            "price": round(price, 2 if price > 10 else 6)
        })
    
    # Reset random seed
    random.seed()
    
    return {
        "coinId": coin_id.lower(),
        "coinName": coin_info["name"],
        "symbol": coin_info["symbol"],
        "currency": currency.lower(),
        "timeRange": time_range,
        "priceData": price_data
    }


def get_sample_price_data(coin_id: str = "bitcoin", currency: str = "usd") -> dict:
    """
    Get sample current price data for a cryptocurrency.
    
    This is a hardcoded tool that returns realistic-looking sample price data
    for testing purposes.
    
    Args:
        coin_id: The CoinGecko ID of the cryptocurrency (e.g., 'bitcoin', 'ethereum')
        currency: The currency for price values (default: 'usd')
    
    Returns:
        A dictionary containing price data with coinId, coinName, symbol, 
        currentPrice, priceChange24h, marketCap, volume24h, and currency.
    """
    
    # Sample coin data with realistic values
    coin_data = {
        "bitcoin": {
            "coinName": "Bitcoin",
            "symbol": "BTC",
            "currentPrice": 105234.56,
            "priceChange24h": 2.34,
            "marketCap": 2050000000000,
            "volume24h": 45000000000,
        },
        "ethereum": {
            "coinName": "Ethereum",
            "symbol": "ETH",
            "currentPrice": 3456.78,
            "priceChange24h": -1.23,
            "marketCap": 420000000000,
            "volume24h": 18000000000,
        },
        "solana": {
            "coinName": "Solana",
            "symbol": "SOL",
            "currentPrice": 218.45,
            "priceChange24h": 5.67,
            "marketCap": 98000000000,
            "volume24h": 5200000000,
        },
        "cardano": {
            "coinName": "Cardano",
            "symbol": "ADA",
            "currentPrice": 1.05,
            "priceChange24h": -0.45,
            "marketCap": 37000000000,
            "volume24h": 850000000,
        },
        "dogecoin": {
            "coinName": "Dogecoin",
            "symbol": "DOGE",
            "currentPrice": 0.42,
            "priceChange24h": 8.90,
            "marketCap": 58000000000,
            "volume24h": 4200000000,
        },
    }
    
    # Get data for requested coin or generate default
    if coin_id.lower() in coin_data:
        data = coin_data[coin_id.lower()]
        return {
            "coinId": coin_id.lower(),
            "coinName": data["coinName"],
            "symbol": data["symbol"],
            "currentPrice": data["currentPrice"],
            "priceChange24h": data["priceChange24h"],
            "marketCap": data["marketCap"],
            "volume24h": data["volume24h"],
            "currency": currency.lower(),
        }
    else:
        # Return generic data for unknown coins
        return {
            "coinId": coin_id.lower(),
            "coinName": coin_id.capitalize(),
            "symbol": coin_id[:4].upper(),
            "currentPrice": 100.00,
            "priceChange24h": 0.0,
            "marketCap": 1000000000,
            "volume24h": 50000000,
            "currency": currency.lower(),
        }
