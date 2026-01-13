# CoinGecko Generative UI

A generative UI application that retrieves cryptocurrency data from CoinGecko MCP and presents it with dynamic UI including charts.

## Tech Stack

- **Frontend**: Next.js + Crayonai (Generative UI)
- **Backend**: Python + Google ADK + LiteLLM
- **Data Source**: CoinGecko MCP

## Quick Start

### 1. Setup the Backend (Python Agent)

```bash
cd agent

# Create virtual environment with uv
uv venv
.venv\Scripts\activate  # Windows
# or: source .venv/bin/activate  # Linux/Mac

# Install dependencies
uv sync

# Create .env file
cp ../.env.sample .env
# Edit .env with your LLM API key and configuration

# Run the server
uv run uvicorn server:app --reload --port 8000
```

### 2. Setup the Frontend (Next.js)

```bash
cd ui

# Install dependencies
npm install

# Create .env.local file
echo "NEXT_PUBLIC_AGENT_URL=http://localhost:8000" > .env.local

# Run the development server
npm run dev
```

### 3. Open the Application

Visit [http://localhost:3000](http://localhost:3000) in your browser.

## Configuration

Create a `.env` file in the `agent` directory with:

```bash
# LLM Configuration
LLM_API_KEY=your_api_key_here
LLM_BASE_URL=https://api.openai.com/v1
LLM_MODEL_NAME=gpt-4o
```

## Example Queries

- "What is the current price of Bitcoin?"
- "Show me the top 10 cryptocurrencies by market cap"
- "Display the Ethereum price chart for the last 7 days"

## Project Structure

```
├── agent/              # Python Backend
│   ├── agent.py        # ADK Agent with CoinGecko MCP
│   ├── server.py       # FastAPI server with SSE
│   └── pyproject.toml  # Dependencies
├── ui/                 # Next.js Frontend
│   ├── src/app/        # App router pages
│   ├── src/components/ # React components
│   │   └── templates/  # Crayonai response templates
│   └── src/lib/        # Zod schemas
├── .env.sample         # Environment template
└── README.md           # This file
```
