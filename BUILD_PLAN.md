**To the Antigravity Agent:** 
You are tasked with building a localized, high-frequency trading signal application for Forex and Indian markets (1-minute timeframe). Read through this entire document to understand the architecture. **Do not build the entire app at once.** Wait for the user to command "Execute Phase X" before proceeding to the next step. Ensure you are in "Planning Mode" to create task lists before writing code.

## Phase 1: Autonomous UI Frontend Generation
**Objective:** Ingest the Google Stitch UI design and generate a clean, state-decoupled React frontend.
1. **Connect to Stitch:** Ensure the Stitch MCP server is installed and authenticated.[1] 
2. **Fetch Design Context:** Use the Stitch MCP to fetch the specific project URL: `https://stitch.withgoogle.com/projects/11142199142222011507`.
3. **Generate Design DNA:** Use the `design-md` skill from the `google-labs-code/stitch-skills` repository to generate a `DESIGN.md` file in the root directory.[2]
4. **Build React Components:** Execute the `react:components` skill to translate the extracted design into production-ready React components.[2] 
5. **State Decoupling:** Modify the root React components to ensure incoming WebSocket data does not trigger full-page re-renders. Use `React.memo` and localized state hooks for the signal alert boxes.
**Pause and wait for user review.**

## Phase 2: Local Python Backend & Authentication
**Objective:** Set up a highly concurrent FastAPI backend and establish automated broker connections.
1. **Initialize Backend:** Create a local Python environment and initialize a FastAPI server.
2. **Forex Connection (Finnhub):** Implement an asynchronous WebSocket connection to Finnhub for global Forex pairs.
3. **Indian Market Connection (Shoonya):** Implement the Shoonya API connection. Since Shoonya requires a mandatory Time-Based One-Time Password (TOTP), utilize the `pyotp` library to automate the login sequence. 
   - *Logic:* Parse the TOTP secret key from local `.env` variables and generate the token programmatically using `pyotp.TOTP(secret_key).now()` before passing it to the `api.login()` function.
4. **Secret Management:** Ensure all API keys and TOTP secrets are strictly loaded from a `.env` file that is placed on the Antigravity Deny-List to prevent credential leakage.
**Pause and wait for user review.**

## Phase 3: Ultra-Low Latency Market Data Aggregation
**Objective:** Convert raw streaming WebSocket ticks into localized 1-minute OHLCV candles.
1. **Memory Buffer:** Create an active, in-memory dictionary to buffer incoming ticks for subscribed symbols.
2. **Tick-to-Candle Math:** As each tick arrives with a UNIX timestamp in milliseconds, floor the timestamp to the nearest minute using the formula: `timestamp_s = timestamp_ms // 1000` and `floored_time = timestamp_s - (timestamp_s % 60)`.
3. **Candle Construction:** Continually update the "High" and "Low" fields, overwrite the "Close" field with the latest price, and incrementally add to the "Volume" field. When a tick's floored timestamp rolls over to a new minute, finalize the current candle and pass it to the strategy engine.
**Pause and wait for user review.**

## Phase 4: High-Speed Incremental Strategy Engine
**Objective:** Evaluate closed 1-minute candles for trading signals using $O(1)$ calculations.
1. **Incremental Indicators:** Install and implement the `talipp` library. *Do not use standard vectorized libraries like Pandas-TA*, as they calculate the entire history on every tick and will introduce massive latency.[3]
2. **Strategy Parameters:** Implement the following highly sensitive 1-minute indicators using `talipp`:
   - MACD: Set to fast parameters `(5, 13, 6)` or `(8, 17, 9)` to capture rapid momentum shifts.[4]
   - RSI: Set to a compressed length of `4` with strict overbought/oversold boundaries at `80` and `20`.[4]
   - Bollinger Bands: Set to a 20-period simple moving average with a standard deviation of 2.0.[4]
   - VWAP: Session-based cumulative Volume Weighted Average Price for mean-reversion baseline tracking.[4]
3. **Signal Logic:** Write the heuristic logic to trigger a "BUY" or "SELL" JSON payload when these indicators align (e.g., RSI drops below 20 while price pierces the lower Bollinger Band).
**Pause and wait for user review.**

## Phase 5: Machine Learning Validation (XGBoost)
**Objective:** Filter false signals from the heuristic engine using a trained ensemble model.
1. **Model Implementation:** Integrate an XGBoost Classifier (`xgboost` library) into the FastAPI backend.
2. **Feature Engineering:** Pass the calculated indicator values (MACD histogram, RSI value, distance from VWAP, and ATR) as features to the model.
3. **Confidence Scoring:** Configure the XGBoost model to output a continuous confidence score (scaled from 0.0 to 10.0 or a percentage) instead of a binary output.[5] 
4. **Validation Gate:** Only allow the backend to transmit a trading signal to the frontend if the heuristic logic triggers *and* the XGBoost confidence score exceeds a predefined threshold (e.g., > 80%).
**Pause and wait for user review.**

## Phase 6: Localized Frontend-Backend Intercommunication
**Objective:** Push validated signals to the React dashboard instantly.
1. **Backend Broadcasting:** Configure FastAPI to host a local WebSocket server on a dedicated port. Upon passing the XGBoost validation gate, serialize the signal data (Symbol, Direction, Price, Entry Time, Stop Loss) into a JSON payload and push it through the socket.
2. **React Ingestion:** In the React frontend, implement a `useEffect` lifecycle hook to manage the client-side WebSocket connection (opening the connection on mount, closing on unmount to prevent memory leaks).
3. **Real-Time Display:** Feed the incoming JSON signal data into the decoupled alert components so the user sees the generated signal in fractions of a second without blocking the main UI thread.
**Pause and wait for user review.**
