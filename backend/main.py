import asyncio
import logging
from fastapi import FastAPI
from contextlib import asynccontextmanager

from finnhub_client import finnhub_connection_manager
from shoonya_client import init_shoonya_background

logging.basicConfig(
    format="%(asctime)s [%(levelname)s] %(message)s",
    level=logging.INFO
)

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup Sequence
    logging.info("Booting up Velocity High-Frequency Trading Core...")
    
    # 1. Automate Shoonya Indian Market REST authentication in a daemon thread 
    # to avoid blocking FastAPI workers synchronously.
    _ = init_shoonya_background()
    
    # 2. Fire up Finnhub continuous websockets stream async task 
    finnhub_task = asyncio.create_task(finnhub_connection_manager())
    
    yield
    
    # Shutdown Sequence
    logging.info("Severing Finnhub asynchronous loops...")
    finnhub_task.cancel()
    

app = FastAPI(lifespan=lifespan, title="Velocity HFT Engine")

@app.get("/health")
def health_check():
    return {
        "status": "online", 
        "architecture": "FastAPI + WebSockets + PyOTP",
        "message": "Waiting for internal streams to stabilize."
    }
