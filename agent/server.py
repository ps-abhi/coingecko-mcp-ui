"""
FastAPI Server for CoinGecko Generative UI Agent

This server provides an SSE streaming endpoint compatible with Crayonai's streaming protocol.
"""

import os
import json
import time
from typing import AsyncGenerator
from contextlib import asynccontextmanager

from dotenv import load_dotenv
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse

from google.adk.runners import InMemoryRunner
from google.genai.types import Content, Part

from agent import root_agent

# Load environment variables
load_dotenv()

# Create runner - session_service is accessed as an attribute
runner = InMemoryRunner(agent=root_agent, app_name="coingecko_genui")


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan handler."""
    print("[STARTUP] CoinGecko Agent Server starting...")
    yield
    print("[SHUTDOWN] CoinGecko Agent Server shutting down...")


app = FastAPI(
    title="CoinGecko Generative UI Agent",
    description="An AI agent that retrieves cryptocurrency data from CoinGecko",
    version="1.0.0",
    lifespan=lifespan
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def format_sse_event(event_type: str, data: str) -> str:
    """Format SSE event with proper multi-line data handling.
    
    SSE spec requires each line of data to be prefixed with 'data:'.
    """
    # Replace newlines so data is on single line, or prefix each line with data:
    data_lines = data.split('\n')
    formatted_data = '\n'.join(f"data: {line}" for line in data_lines)
    return f"event: {event_type}\n{formatted_data}\n\n"


def extract_user_message(messages: list) -> str:
    """Extract the user message from Crayonai message format."""
    for msg in reversed(messages):
        role = msg.get("role", "")
        if role == "user":
            # Crayonai uses "message" field
            message_text = msg.get("message", "")
            if isinstance(message_text, str) and message_text.strip():
                return message_text.strip()
            
            # Fallback: check "content" field
            content = msg.get("content", "")
            if isinstance(content, str) and content.strip():
                return content.strip()
            
            # Array content format
            if isinstance(content, list):
                for part in content:
                    if isinstance(part, dict) and part.get("type") == "text":
                        text = part.get("text", "")
                        if text.strip():
                            return text.strip()
    return ""


async def stream_agent_response(
    messages: list,
    thread_id: str
) -> AsyncGenerator[str, None]:
    """Stream agent responses in Crayonai SSE format."""
    
    # Get or create session
    session_service = runner.session_service
    
    try:
        session = await session_service.get_session(
            app_name="coingecko_genui",
            user_id="default_user",
            session_id=thread_id
        )
    except Exception:
        session = None
    
    if session is None:
        session = await session_service.create_session(
            app_name="coingecko_genui",
            user_id="default_user",
            session_id=thread_id
        )
    
    # Get the user message
    user_message = extract_user_message(messages)
    
    if not user_message:
        yield format_sse_event("text", "I didn't receive a message. Please try again.")
        return
    
    print(f"[USER] Processing: {user_message}")
    
    try:
        # Create Content object for ADK
        new_message = Content(
            role="user",
            parts=[Part(text=user_message)]
        )
        
        # Collect full response first (don't stream incrementally)
        collected_text = ""
        
        start_time = time.time()
        first_event_time = None
        event_count = 0
        
        async for event in runner.run_async(
            user_id="default_user",
            session_id=thread_id,
            new_message=new_message
        ):
            if first_event_time is None:
                first_event_time = time.time()
                print(f"[TIMING] Time to first event: {first_event_time - start_time:.2f}s")
            
            event_count += 1
            if hasattr(event, 'content') and event.content:
                for part in event.content.parts:
                    if hasattr(part, 'text') and part.text:
                        collected_text += part.text
        
        total_time = time.time() - start_time
        print(f"[TIMING] Total LLM/MCP time: {total_time:.2f}s ({event_count} events)")
        
        if not collected_text.strip():
            yield format_sse_event("text", "I couldn't generate a response. Please try again.")
            return
        
        print(f"[RESPONSE] Raw response: {collected_text[:200]}...")
        
        # Try to parse as JSON template response
        try:
            # Find JSON object in the response (handles any leading/trailing whitespace)
            json_start = collected_text.find('{')
            json_end = collected_text.rfind('}') + 1
            
            if json_start != -1 and json_end > json_start:
                json_str = collected_text[json_start:json_end]
                parsed = json.loads(json_str)
                
                # Check if it's a template response (has "type" field)
                if isinstance(parsed, dict) and "type" in parsed:
                    template_type = parsed.pop("type")
                    
                    # Valid template types
                    valid_templates = [
                        "crypto_price", 
                        "crypto_chart", 
                        "crypto_market",
                        "market_dominance",
                        "gainers_losers",
                        "coin_insights",
                        "sparkline_carousel",
                        "follow_up_suggestions",
                    ]
                    
                    if template_type in valid_templates:
                        template_data = {
                            "name": template_type,
                            "templateProps": parsed
                        }
                        print(f"[TEMPLATE] Emitting template: {template_type}")
                        yield format_sse_event("tpl", json.dumps(template_data))
                        return
        except json.JSONDecodeError as e:
            print(f"[WARNING] JSON parse error: {e}")
        except Exception as e:
            print(f"[WARNING] Template parsing error: {e}")
        
        # Fall back to text response for non-template content
        print("[TEXT] Emitting as text response")
        yield format_sse_event("text", collected_text)
                
    except Exception as e:
        print(f"Agent error: {e}")
        import traceback
        traceback.print_exc()
        yield format_sse_event("text", f"An error occurred: {str(e)}")


@app.post("/chat")
async def chat(request: Request):
    """Handle chat requests with SSE streaming response."""
    
    body = await request.json()
    messages = body.get("messages", [])
    thread_id = body.get("threadId", "default_thread")
    
    return StreamingResponse(
        stream_agent_response(messages, thread_id),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache, no-transform",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",
        }
    )


@app.get("/health")
async def health():
    """Health check endpoint."""
    return {"status": "healthy", "agent": "coingecko_genui"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
