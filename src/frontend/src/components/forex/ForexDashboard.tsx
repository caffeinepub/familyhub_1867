import { Button } from "@/components/ui/button";
import {
  ChevronDown,
  ChevronUp,
  Globe,
  LogOut,
  TrendingUp,
} from "lucide-react";
import React, { useState, useEffect, useRef } from "react";
import { toast } from "sonner";
import {
  type OHLCCandle,
  generateCandles,
  useForexData,
} from "../../hooks/useForexData";
import { CandlestickChart } from "./CandlestickChart";
import { CurrencyConverter } from "./CurrencyConverter";
import { MarketNews } from "./MarketNews";
import { MarketOverview } from "./MarketOverview";
import { OpenPositions } from "./OpenPositions";
import { RecentActivity } from "./RecentActivity";
import { Watchlist } from "./Watchlist";

const TIMEFRAMES = ["1m", "5m", "15m", "1H", "4H", "1D"] as const;
type Timeframe = (typeof TIMEFRAMES)[number];

const NAV_LINKS = ["Dashboard", "Markets", "Tools", "Analytics", "Profile"];

export default function ForexDashboard() {
  const { pairs, positions } = useForexData();
  const [selectedPairId, setSelectedPairId] = useState("EURUSD");
  const [activeTimeframe, setActiveTimeframe] = useState<Timeframe>("1H");
  const [candles, setCandles] = useState<OHLCCandle[]>([]);
  const [activeNav, setActiveNav] = useState("Dashboard");

  const selectedPair = pairs.find((p) => p.id === selectedPairId) ?? pairs[0];

  // Track the last pair+timeframe that triggered a candle generation
  const lastGeneratedRef = useRef("");

  useEffect(() => {
    const key = `${selectedPairId}-${activeTimeframe}`;
    if (lastGeneratedRef.current !== key && selectedPair) {
      lastGeneratedRef.current = key;
      setCandles(generateCandles(selectedPair.rate, 30));
    }
  });

  const handleDeposit = () => {
    toast.success("Deposit initiated", {
      description: "Redirecting to payment gateway...",
    });
  };

  const handleLogout = () => {
    toast.success("Logged out successfully");
  };

  const isUp = selectedPair && selectedPair.changePct >= 0;
  const year = new Date().getFullYear();

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F2F4F7" }}>
      <div className="max-w-[1440px] mx-auto p-4">
        {/* App Window */}
        <div
          className="rounded-xl overflow-hidden"
          style={{
            backgroundColor: "#0A1220",
            boxShadow:
              "0 24px 80px rgba(0,0,0,0.5), 0 8px 32px rgba(0,0,0,0.4)",
          }}
        >
          {/* Header */}
          <header
            className="flex items-center justify-between px-6 py-3 border-b border-border"
            style={{ backgroundColor: "#0C1626" }}
          >
            {/* Brand */}
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center">
                <Globe className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm font-bold text-text-primary tracking-tight">
                ForexHub
              </span>
            </div>

            {/* Nav */}
            <nav className="flex items-center gap-1" data-ocid="nav.panel">
              {NAV_LINKS.map((link) => (
                <button
                  type="button"
                  key={link}
                  data-ocid="nav.link"
                  onClick={() => setActiveNav(link)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    activeNav === link
                      ? "bg-primary/20 text-primary"
                      : "text-text-secondary hover:text-text-primary hover:bg-white/5"
                  }`}
                >
                  {link}
                </button>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <Button
                data-ocid="header.primary_button"
                onClick={handleDeposit}
                className="h-7 px-4 text-xs font-semibold bg-primary hover:bg-primary/90 text-white rounded-full border-0"
              >
                Deposit
              </Button>
              <Button
                data-ocid="header.secondary_button"
                onClick={handleLogout}
                variant="outline"
                className="h-7 px-3 text-xs font-medium border-border text-text-secondary hover:text-text-primary hover:bg-white/5 bg-transparent"
              >
                <LogOut className="w-3 h-3 mr-1.5" />
                Log Out
              </Button>
            </div>
          </header>

          {/* Main Grid */}
          <div className="flex gap-0">
            {/* Left Sidebar */}
            <aside className="w-[270px] flex-shrink-0 border-r border-border p-3 space-y-3 overflow-y-auto max-h-[calc(100vh-180px)]">
              <Watchlist
                pairs={pairs}
                selectedPair={selectedPairId}
                onSelectPair={setSelectedPairId}
              />
              <OpenPositions positions={positions} />
            </aside>

            {/* Center */}
            <main className="flex-1 min-w-0 p-3 space-y-3">
              {/* Pair selector pills */}
              <div className="flex items-center gap-2 flex-wrap">
                {pairs.map((p) => {
                  const pUp = p.changePct >= 0;
                  const isActive = p.id === selectedPairId;
                  return (
                    <button
                      type="button"
                      key={p.id}
                      data-ocid="pair.tab"
                      onClick={() => setSelectedPairId(p.id)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                        isActive
                          ? "bg-primary text-white border-primary"
                          : "bg-card border-border text-text-secondary hover:text-text-primary hover:border-primary/50"
                      }`}
                    >
                      <span className="text-sm">{p.flags}</span>
                      <span>{p.pair}</span>
                      {!isActive && (
                        <span
                          className={`text-[10px] ${pUp ? "text-positive" : "text-negative"}`}
                        >
                          {pUp ? "+" : ""}
                          {p.changePct.toFixed(2)}%
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Chart Card */}
              <div className="rounded-lg border border-border bg-card overflow-hidden">
                <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-base">{selectedPair?.flags}</span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-text-primary">
                          {selectedPair?.pair}
                        </span>
                        <span className="text-lg font-mono font-bold text-text-primary">
                          {selectedPair &&
                            (selectedPair.rate >= 10
                              ? selectedPair.rate.toFixed(3)
                              : selectedPair.rate.toFixed(5))}
                        </span>
                        {selectedPair && (
                          <span
                            className={`flex items-center gap-0.5 text-xs font-semibold ${
                              isUp ? "text-positive" : "text-negative"
                            }`}
                          >
                            {isUp ? (
                              <ChevronUp className="w-3.5 h-3.5" />
                            ) : (
                              <ChevronDown className="w-3.5 h-3.5" />
                            )}
                            {isUp ? "+" : ""}
                            {selectedPair.changePct.toFixed(3)}%
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 mt-0.5">
                        <span className="text-[10px] text-text-secondary">
                          H:{" "}
                          {selectedPair &&
                            (selectedPair.high24h >= 10
                              ? selectedPair.high24h.toFixed(3)
                              : selectedPair.high24h.toFixed(5))}
                        </span>
                        <span className="text-[10px] text-text-secondary">
                          L:{" "}
                          {selectedPair &&
                            (selectedPair.low24h >= 10
                              ? selectedPair.low24h.toFixed(3)
                              : selectedPair.low24h.toFixed(5))}
                        </span>
                        <span className="text-[10px] text-text-secondary">
                          Vol: {selectedPair?.volume}
                        </span>
                      </div>
                    </div>
                  </div>
                  {/* Timeframe buttons */}
                  <div className="flex items-center gap-1">
                    {TIMEFRAMES.map((tf) => (
                      <button
                        type="button"
                        key={tf}
                        data-ocid="chart.tab"
                        onClick={() => setActiveTimeframe(tf)}
                        className={`px-2 py-1 rounded text-[10px] font-semibold transition-colors ${
                          activeTimeframe === tf
                            ? "bg-primary text-white"
                            : "text-text-secondary hover:text-text-primary hover:bg-white/5"
                        }`}
                      >
                        {tf}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="w-full" style={{ height: 280 }}>
                  <CandlestickChart candles={candles} height={280} />
                </div>
              </div>

              {/* Market Overview */}
              <MarketOverview pairs={pairs} onSelectPair={setSelectedPairId} />
            </main>

            {/* Right Sidebar */}
            <aside className="w-[270px] flex-shrink-0 border-l border-border p-3 space-y-3 overflow-y-auto max-h-[calc(100vh-180px)]">
              <CurrencyConverter pairs={pairs} />
              <RecentActivity />
              <MarketNews />
            </aside>
          </div>

          {/* Footer */}
          <footer
            className="border-t border-border px-6 py-3 flex items-center justify-between"
            style={{ backgroundColor: "#0C1626" }}
          >
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded bg-primary/20 flex items-center justify-center">
                <TrendingUp className="w-3 h-3 text-primary" />
              </div>
              <span className="text-[10px] font-semibold text-text-secondary">
                ForexHub
              </span>
            </div>
            <div className="flex items-center gap-4">
              {["Home", "Markets", "About", "Support", "Legal"].map((link) => (
                <button
                  type="button"
                  key={link}
                  className="text-[10px] text-text-secondary hover:text-text-primary transition-colors"
                >
                  {link}
                </button>
              ))}
            </div>
            <div className="text-right">
              <div className="text-[10px] text-negative font-medium">
                ⚠ Risk Warning: CFDs are complex instruments.
              </div>
              <div className="text-[10px] text-text-secondary">
                © {year} ·{" "}
                <a
                  href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  Built with ♥ using caffeine.ai
                </a>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
