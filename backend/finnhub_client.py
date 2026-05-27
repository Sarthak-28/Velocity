import asyncio
import websockets
import json
import logging
import os
from dotenv import load_dotenv

load_dotenv()
FINNHUB_KEY = os.getenv("FINNHUB_API_KEY", "")

async def finnhub_connection_manager():
    if not FINNHUB_KEY or FINNHUB_KEY == "your_mock_or_real_finnhub_key_here":
        logging.warning("Finnhub integration skipped due to missing API key in .env")
        return
        
    uri = f"wss://ws.finnhub.io?token={FINNHUB_KEY}"
    while True:
        try:
            async with websockets.connect(uri) as websocket:
                logging.info("Finnhub WebSocket connected successfully.")
                
                # Subscribe Payload for high volume testing targets
                subscribe_payload = [
                    {"type": "subscribe", "symbol": "BINANCE:BTCUSDT"},
                    {"type": "subscribe", "symbol": "BINANCE:ETHUSDT"}
                ]
                
                for sub in subscribe_payload:
                    await websocket.send(json.dumps(sub))
                
                while True:
                    message = await websocket.recv()
                    data = json.loads(message)
                    if data.get('type') == 'trade':
                        # To be linked into Market Data Aggregation later in Phase 3
                        pass 
                        
        except asyncio.CancelledError:
            logging.info("Finnhub task cancelled.")
            break
        except Exception as e:
            logging.error(f"Finnhub connection collapsed: {e}. Attempting reconnect in 5s...")
            await asyncio.sleep(5)
