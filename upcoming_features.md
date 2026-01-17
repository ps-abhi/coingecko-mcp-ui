# Upcoming Features - CoinGecko Generative UI

## Implemented Components ✅

### 1. Market Dominance Chart ✅ IMPLEMENTED
**Visual**: Radial/Pie chart showing cryptocurrency market dominance
**Data**: BTC, ETH, USDT, and altcoin market share percentages
**MCP Endpoint**: `get_global` → `market_cap_percentage`

**Example Prompts:**
- "Show me market dominance"
- "What's the market share of Bitcoin?"
- "Display crypto market cap distribution"

---

### 2. Top Gainers & Losers Cards ✅ IMPLEMENTED
**Visual**: Side-by-side cards with horizontal bar charts
**Data**: Top 5 gainers and top 5 losers (24h)
**MCP Endpoint**: `get_coins_top_gainers_losers`

**Example Prompts:**
- "Who are the top gainers today?"
- "Show me the biggest losers"
- "What coins are pumping right now?"

---

### 3. Coin Deep Dive Card ✅ IMPLEMENTED
**Visual**: Radar chart for developer metrics + sentiment gauge
**Data**: GitHub stats, sentiment votes, categories
**MCP Endpoint**: `get_id_coins` with `developer_data=true`

**Example Prompts:**
- "Deep dive into Bitcoin"
- "Show me Ethereum developer activity"
- "What's the sentiment on Solana?"

---

### 4. Trending Mini-Charts Carousel ✅ IMPLEMENTED
**Visual**: Horizontally scrollable cards with embedded sparklines
**Data**: Top coins with 7-day price sparkline data
**MCP Endpoint**: `get_coins_markets` with `sparkline=true`

**Example Prompts:**
- "Show trending coins"
- "Display price trends for top cryptos"
- "Show me sparkline charts"

---

### 5. Follow-Up Suggestions ✅ IMPLEMENTED
**Visual**: Interactive suggestion buttons after responses
**Data**: Context-based query suggestions
**Source**: Agent logic (no API required)

**Example Prompts:**
- (Automatically appears after certain queries)
- Clicking a suggestion triggers the associated query

---

## Design Notes
- All components use glassmorphism theme matching existing templates
- Color palette: Indigo/Purple accents, Emerald for positive, Red for negative
- Animations: `fade-in-up`, hover glow effects
- Icons: Lucide React
