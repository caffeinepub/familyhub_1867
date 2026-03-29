# ForexHub

## Current State
New project, no existing code.

## Requested Changes (Diff)

### Add
- Full Forex trading dashboard UI
- Watchlist with major currency pairs (EUR/USD, GBP/USD, USD/JPY, AUD/USD, etc.)
- Live-style candlestick chart (simulated data) with timeframe selectors
- Market Overview table with 24h price, change %, high/low, and sparklines
- Currency Converter with BUY/SELL actions
- Open Positions panel
- Recent Activity feed
- Market News section
- Header with navigation (Dashboard, Markets, Tools, Analytics, Profile)
- Footer with links and risk warning

### Modify
- N/A (new project)

### Remove
- N/A

## Implementation Plan
1. Backend: Store watchlist, open positions, recent activity, and market news data. Expose APIs for reading/writing positions and activity.
2. Frontend: Dark navy trading dashboard matching the design preview. Use simulated/seeded forex rate data with small random fluctuations to simulate live updates. Implement candlestick chart using a canvas-based approach or recharts. All panels as described in design.
