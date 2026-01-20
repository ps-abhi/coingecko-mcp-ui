# CoinGecko Generative UI Assistant

A powerful AI-driven application that combines a Python agent (Google ADK) with a modern Next.js 16 frontend to provide real-time cryptocurrency insights, charts, and data visualizations using the CoinGecko MCP.

## Key Features

- **Generative UI**: Dynamically renders charts, price cards, and market tables based on user queries.
- **Real-Time Data**: Directly connected to CoinGecko's massive crypto database via MCP (Model Context Protocol).
  > **Note**: For performance and simplicity, the agent selectively uses only 6 key tools from the available CoinGecko suite:
  > - `get_simple_price`: Single coin prices
  > - `get_coins_markets`: Market overview, sparklines
  > - `get_coins_top_gainers_losers`: Top gainers/losers
  > - `get_global`: Market dominance
  > - `get_id_coins`: Detailed coin info
  > - `get_range_coins_market_chart`: Historical charts
- **Smart Charts**: Interactive Area Charts with gradient fills and trend-aware styling.
- **Deep Insights**: Sentiment analysis, developer stats, and market dominance visuals.

## Tech Stack

- **Frontend**: 
  - Next.js (App Router)
  - @crayonai/react-ui (Chat Interface)
  - Tailwind CSS v4 (Styling)
  - Recharts (Data Visualization)
  - Lucide React (Icons)

- **Backend (Agent)**: 
  - Google ADK (Agent Development Kit)
  - LiteLLM (Model Agnostic LLM Interface)
  - FastAPI + SSE (Server-Sent Events)
  - CoinGecko MCP (Data Source)

## Quick Start

### 1. Backend Setup (Python Agent)

The agent uses `uv` for fast package management.

**A. Installation**
```bash
cd agent

# Create virtual environment 
uv venv
source .venv/bin/activate  # Mac/Linux
# .venv\Scripts\activate   # Windows

# Install dependencies
uv sync
```

**B. Configuration**
Create a `.env` file in the `agent` directory:
```bash
cp .env.sample .env
```

Edit `agent/.env` with your API keys:
```ini
LLM_API_KEY=sk-... (Your OpenAI/Anthropic/Gemini Key)
LLM_BASE_URL=https://api.openai.com/v1  (Any OpenAI compatible URL)
LLM_MODEL_NAME=gpt-4o
```

**C. Run Server**
```bash
uv run uvicorn server:app --reload --port 8000
```
> **NOTE**: Ensure the backend startup has completed (you should see "[STARTUP]" logs) before sending messages from the UI.

### 2. Frontend Setup (Next.js)

```bash
cd ui

# Install dependencies
npm install

# Configure Environment
echo "NEXT_PUBLIC_AGENT_URL=http://localhost:8000" > .env.local

# Run Development Server
npm run dev
```

Visit **http://localhost:3000** to launch the app.

## Project Structure

```
├── agent/                  # Python Backend & ADK Agent
│   ├── agent.py            # Agent Logic & MCP Tool Configuration
│   ├── server.py           # FastAPI SSE Server
│   └── pyproject.toml      # Python Dependencies
├── ui/                     # Next.js Frontend
│   ├── src/app/            # App Router & Global Styles
│   ├── src/components/     # React Components
│   │   └── templates/      # Generative UI Templates (Charts, Cards)
    └── package.json        # Frontend Dependencies

```

## Example Queries

Try these queries to see the Generative UI in action:

- *"What is the price of Bitcoin?"* (Renders a Price Card)
- *"Show me the past 7 days chart for Ethereum"* (Renders an Area Chart)
- *"Top 10 cryptos by market cap"* (Renders a Market Table)
- *"Deep dive into Solana"* (Renders detailed insights)


