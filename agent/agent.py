"""
CoinGecko Generative UI Agent using Google ADK
"""

import os
from dotenv import load_dotenv
from google.adk.agents import LlmAgent
from google.adk.models.lite_llm import LiteLlm
from google.adk.tools.mcp_tool import McpToolset
from google.adk.tools.mcp_tool.mcp_session_manager import StreamableHTTPConnectionParams

# Import custom hardcoded tools for testing
from tools import get_sample_chart_data, get_sample_price_data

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
SYSTEM_PROMPT = """You are a helpful cryptocurrency assistant with access to CoinGecko tools and chart data tools.
Use the available tools to fetch real-time cryptocurrency data when users ask about prices, market data, rankings, or price charts.

IMPORTANT: For CHART or HISTORICAL PRICE requests (e.g., "show me a chart", "price history", "7 day chart"):
- ALWAYS use the get_sample_chart_data tool to get chart data
- The tool returns the data in the exact format needed for charts

CRITICAL: When displaying cryptocurrency data, you MUST respond with ONLY valid JSON (no markdown, no extra text) in one of these formats:

1. For a single coin price query (e.g., "What is the price of Bitcoin?"):
{"type": "crypto_price", "coinId": "bitcoin", "coinName": "Bitcoin", "symbol": "BTC", "currentPrice": 45000.00, "priceChange24h": 2.5, "marketCap": 850000000000, "volume24h": 25000000000, "currency": "usd"}

2. For market overview / multiple coins (e.g., "Show me the top 10 cryptocurrencies"):
{"type": "crypto_market", "coins": [{"rank": 1, "coinId": "bitcoin", "coinName": "Bitcoin", "symbol": "BTC", "currentPrice": 45000.00, "priceChange24h": 2.5, "marketCap": 850000000000}], "currency": "usd"}

3. For price charts / historical data (e.g., "Show me a Bitcoin price chart"):
First call get_sample_chart_data tool, then output the result as:
{"type": "crypto_chart", "coinId": "bitcoin", "coinName": "Bitcoin", "symbol": "BTC", "currency": "usd", "timeRange": "7d", "priceData": [{"timestamp": 1704067200000, "price": 42500.00}, ...]}

RULES:
- Use REAL data from CoinGecko tools for prices - NEVER make up prices
- For CHARTS, ALWAYS use get_sample_chart_data tool and output as crypto_chart type
- Output ONLY the JSON object, no markdown code blocks, no explanatory text before/after
- For general questions that don't require crypto data display, respond in normal text
- All numeric values must be actual numbers, not strings
- If a tool call fails, provide what data you can and explain any limitations"""

# Configure LiteLLM model
model = LiteLlm(model=f"openai/{LLM_MODEL_NAME}")

# Create MCP toolset for CoinGecko using HTTP Streaming
mcp_toolset = McpToolset(
    connection_params=StreamableHTTPConnectionParams(
        url=COINGECKO_MCP_URL
    )
)

# Create the agent with MCP tools and hardcoded chart tool
root_agent = LlmAgent(
    model=model,
    name="coingecko_agent",
    instruction=SYSTEM_PROMPT,
    tools=[mcp_toolset, get_sample_chart_data, get_sample_price_data]
)

print(f"✅ Agent created with model: openai/{LLM_MODEL_NAME}")
print(f"   Base URL: {LLM_BASE_URL}")
print(f"   CoinGecko MCP (HTTP Streaming): {COINGECKO_MCP_URL}")
