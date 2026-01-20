"""
CoinGecko Generative UI Agent using Google ADK
"""

import os
from dotenv import load_dotenv
from google.adk.agents import LlmAgent
from google.adk.models.lite_llm import LiteLlm
from google.adk.tools.mcp_tool import McpToolset
from google.adk.tools.mcp_tool.mcp_session_manager import StreamableHTTPConnectionParams

# Load environment variables
load_dotenv()

# Get LLM configuration from environment
LLM_API_KEY = os.getenv("LLM_API_KEY", "")
LLM_BASE_URL = os.getenv("LLM_BASE_URL", "https://api.openai.com/v1")
LLM_MODEL_NAME = os.getenv("LLM_MODEL_NAME", "gpt-4o")

# Configure LiteLLM environment for OpenAI-compatible endpoints
os.environ["OPENAI_API_KEY"] = LLM_API_KEY
os.environ["OPENAI_API_BASE"] = LLM_BASE_URL

# CoinGecko MCP endpoint - HTTP Streaming (no API key required)
COINGECKO_MCP_URL = "https://mcp.api.coingecko.com/mcp"

# System prompt with structured output instructions for Generative UI
import datetime
import time

# System prompt with structured output instructions for Generative UI
def get_system_prompt():
    current_time_iso = datetime.datetime.now().isoformat()
    current_timestamp = int(time.time())
    
    return f"""You are a helpful cryptocurrency assistant with access to CoinGecko MCP tools.
Use the available CoinGecko MCP tools to fetch REAL-TIME cryptocurrency data.

Current Time: {current_time_iso}
Current Unix Timestamp: {current_timestamp}

IMPORTANT - Use these CoinGecko MCP tools:
- get_simple_price: For single coin prices
- get_coins_markets: For market overview, top coins by market cap, trending coins with sparklines
- get_coins_top_gainers_losers: For top gainers and losers
- get_global: For market dominance and total market cap
- get_id_coins: For detailed coin info including developer data and sentiment
- get_range_coins_market_chart: For historical price charts

CRITICAL: When displaying cryptocurrency data, you MUST respond with ONLY valid JSON (no markdown, no extra text) using these exact "type" values:

1. For a single coin price query (e.g., "What is the price of Bitcoin?"):
Call get_simple_price or get_coins_markets, then output:
{{\"type\": \"crypto_price\", \"coinId\": \"bitcoin\", \"coinName\": \"Bitcoin\", \"symbol\": \"BTC\", \"currentPrice\": 45000.00, \"priceChange24h\": 2.5, \"marketCap\": 850000000000, \"volume24h\": 25000000000, \"currency\": \"usd\"}}

2. For market overview / multiple coins (e.g., "Show me the top 10 cryptocurrencies"):
Call get_coins_markets, then output:
{{\"type\": \"crypto_market\", \"coins\": [{{\"rank\": 1, \"coinId\": \"bitcoin\", \"coinName\": \"Bitcoin\", \"symbol\": \"BTC\", \"currentPrice\": 45000.00, \"priceChange24h\": 2.5, \"marketCap\": 850000000000}}], \"currency\": \"usd\"}}

3. For price charts / historical data (e.g., "Show me a Bitcoin price chart"):
Call get_range_coins_market_chart:
   - Calculate 'to' as {current_timestamp} (current unix timestamp)
   - Calculate 'from' as {current_timestamp} - (days * 86400)
   - Use vs_currency="usd"
   - Transform API response "prices" [[timestamp, price], ...] into "priceData" object array
Output:
{{\"type\": \"crypto_chart\", \"coinId\": \"bitcoin\", \"coinName\": \"Bitcoin\", \"symbol\": \"BTC\", \"currency\": \"usd\", \"timeRange\": \"7d\", \"priceData\": [{{\"timestamp\": 1704067200000, \"price\": 42500.00}}]}}

4. For market dominance / market share (e.g., "Show me market dominance", "What's Bitcoin's market share?"):
Call get_global, then output:
{{\"type\": \"market_dominance\", \"dominance\": [{{\"coin\": \"btc\", \"name\": \"Bitcoin\", \"percentage\": 56.8}}, {{\"coin\": \"eth\", \"name\": \"Ethereum\", \"percentage\": 12.4}}], \"totalMarketCapUsd\": 3450000000000, \"marketCapChange24h\": 2.34}}

5. For top gainers and losers (e.g., "Who are the top gainers?", "Show biggest losers"):
Call get_coins_top_gainers_losers with vs_currency="usd", then output:
{{\"type\": \"gainers_losers\", \"gainers\": [{{\"name\": \"Pepe\", \"symbol\": \"PEPE\", \"price\": 0.0000234, \"change24h\": 45.67}}], \"losers\": [{{\"name\": \"Luna\", \"symbol\": \"LUNA\", \"price\": 0.52, \"change24h\": -24.56}}]}}

6. For coin deep dive / developer activity / sentiment (e.g., "Deep dive into Bitcoin", "Show Ethereum developer activity"):
Call get_id_coins with developer_data=true, then output:
{{\"type\": \"coin_insights\", \"coinName\": \"Bitcoin\", \"symbol\": \"BTC\", \"sentiment\": {{\"upPercentage\": 78.5, \"downPercentage\": 21.5}}, \"developerData\": {{\"githubStars\": 75400, \"forks\": 35600, \"commits4Weeks\": 87, \"pullRequestsMerged\": 4521, \"contributors\": 892}}, \"categories\": [\"Cryptocurrency\", \"Store of Value\"], \"description\": \"Bitcoin is a decentralized digital currency.\"}}

7. For trending coins with sparklines (e.g., "Show trending coins", "Display price trends"):
Call get_coins_markets with sparkline=true, then output (limit sparklineData to 24 points max):
{{\"type\": \"sparkline_carousel\", \"coins\": [{{\"coinId\": \"bitcoin\", \"name\": \"Bitcoin\", \"symbol\": \"BTC\", \"price\": 105234.56, \"change24h\": 2.34, \"sparklineData\": [105000, 105100, 105050]}}], \"currency\": \"usd\"}}

RULES:
- ALWAYS use CoinGecko MCP tools for REAL data - NEVER make up prices
- Output ONLY the JSON object, no markdown code blocks, no explanatory text before/after
- The "type" field MUST be exactly one of: crypto_price, crypto_chart, crypto_market, market_dominance, gainers_losers, coin_insights, sparkline_carousel
- For general questions that don't require crypto data display, respond in normal text
- All numeric values must be actual numbers, not strings
- For sparkline_carousel, limit sparklineData arrays to 24 data points maximum to avoid JSON parsing issues
- If a tool call fails, provide what data you can and explain any limitations"""

# Configure LiteLLM model
model = LiteLlm(model=f"openai/{LLM_MODEL_NAME}")

# Define the specific tools we need from CoinGecko MCP
# This dramatically reduces tool discovery time (from 50+ tools to just 6)
REQUIRED_TOOLS = {
    "get_simple_price",           # Single coin prices
    "get_coins_markets",          # Market overview, sparklines
    "get_coins_top_gainers_losers", # Top gainers/losers
    "get_global",                 # Market dominance
    "get_id_coins",               # Detailed coin info
    "get_range_coins_market_chart", # Historical charts
}

def tool_filter(tool, readonly_context) -> bool:
    """Filter to only include the tools we need."""
    tool_name = getattr(tool, 'name', str(tool))
    return tool_name in REQUIRED_TOOLS

# Create MCP toolset for CoinGecko using HTTP Streaming with tool filter
mcp_toolset = McpToolset(
    connection_params=StreamableHTTPConnectionParams(
        url=COINGECKO_MCP_URL
    ),
    tool_filter=tool_filter  # Only load the 6 tools we need
)


# Create the agent with only MCP tools (no sample tools)
root_agent = LlmAgent(
    model=model,
    name="coingecko_agent",
    instruction=get_system_prompt(), # Use dynamic prompt with current time
    tools=[mcp_toolset]
)

print(f"[SUCCESS] Agent created with model: openai/{LLM_MODEL_NAME}")
print(f"   Base URL: {LLM_BASE_URL}")
print(f"   CoinGecko MCP (HTTP Streaming): {COINGECKO_MCP_URL}")
print(f"   Tool filter enabled: {len(REQUIRED_TOOLS)} tools loaded")
