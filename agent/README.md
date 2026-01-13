# CoinGecko Agent

## Setup

1. Create and activate virtual environment with uv:
```bash
cd agent
uv venv
.venv\Scripts\activate  # Windows
# or
source .venv/bin/activate  # Linux/Mac
```

2. Install dependencies:
```bash
uv sync
```

3. Copy `.env.sample` to `.env` and configure:
```bash
cp ../.env.sample .env
# Edit .env with your LLM configuration
```

4. Run the server:
```bash
uv run uvicorn server:app --reload --port 8000
```
