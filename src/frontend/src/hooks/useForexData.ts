import { useEffect, useRef, useState } from "react";

export interface CurrencyPair {
  id: string;
  pair: string;
  flags: string;
  baseCurrency: string;
  quoteCurrency: string;
  rate: number;
  prevRate: number;
  change: number;
  changePct: number;
  high24h: number;
  low24h: number;
  volume: string;
}

export interface OHLCCandle {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface Position {
  id: string;
  pair: string;
  flags: string;
  type: "BUY" | "SELL";
  lots: number;
  openPrice: number;
  currentPrice: number;
  pl: number;
  plPct: number;
}

const SEED_PAIRS: Omit<
  CurrencyPair,
  "prevRate" | "change" | "changePct" | "high24h" | "low24h"
>[] = [
  {
    id: "EURUSD",
    pair: "EUR/USD",
    flags: "🇪🇺🇺🇸",
    baseCurrency: "EUR",
    quoteCurrency: "USD",
    rate: 1.09245,
    volume: "12.4B",
  },
  {
    id: "GBPUSD",
    pair: "GBP/USD",
    flags: "🇬🇧🇺🇸",
    baseCurrency: "GBP",
    quoteCurrency: "USD",
    rate: 1.27813,
    volume: "8.1B",
  },
  {
    id: "USDJPY",
    pair: "USD/JPY",
    flags: "🇺🇸🇯🇵",
    baseCurrency: "USD",
    quoteCurrency: "JPY",
    rate: 149.234,
    volume: "10.8B",
  },
  {
    id: "AUDUSD",
    pair: "AUD/USD",
    flags: "🇦🇺🇺🇸",
    baseCurrency: "AUD",
    quoteCurrency: "USD",
    rate: 0.64821,
    volume: "4.2B",
  },
  {
    id: "USDCAD",
    pair: "USD/CAD",
    flags: "🇺🇸🇨🇦",
    baseCurrency: "USD",
    quoteCurrency: "CAD",
    rate: 1.35612,
    volume: "5.3B",
  },
  {
    id: "USDCHF",
    pair: "USD/CHF",
    flags: "🇺🇸🇨🇭",
    baseCurrency: "USD",
    quoteCurrency: "CHF",
    rate: 0.89234,
    volume: "3.9B",
  },
];

function initPairs(): CurrencyPair[] {
  return SEED_PAIRS.map((p) => {
    const change = (Math.random() - 0.5) * 0.012;
    return {
      ...p,
      prevRate: p.rate,
      change,
      changePct: (change / p.rate) * 100,
      high24h: p.rate * (1 + Math.random() * 0.008),
      low24h: p.rate * (1 - Math.random() * 0.008),
    };
  });
}

export function generateCandles(baseRate: number, count = 30): OHLCCandle[] {
  const candles: OHLCCandle[] = [];
  let price = baseRate * (1 - 0.005);
  const now = Date.now();
  for (let i = 0; i < count; i++) {
    const open = price;
    const move = (Math.random() - 0.48) * baseRate * 0.004;
    const close = open + move;
    const high = Math.max(open, close) + Math.random() * baseRate * 0.002;
    const low = Math.min(open, close) - Math.random() * baseRate * 0.002;
    const volume = Math.random() * 1000 + 200;
    candles.push({
      time: now - (count - i) * 60000,
      open,
      high,
      low,
      close,
      volume,
    });
    price = close;
  }
  return candles;
}

const INITIAL_POSITIONS: Omit<Position, "pl" | "plPct" | "currentPrice">[] = [
  {
    id: "p1",
    pair: "EUR/USD",
    flags: "🇪🇺🇺🇸",
    type: "BUY",
    lots: 0.5,
    openPrice: 1.09012,
  },
  {
    id: "p2",
    pair: "GBP/USD",
    flags: "🇬🇧🇺🇸",
    type: "SELL",
    lots: 0.25,
    openPrice: 1.28104,
  },
  {
    id: "p3",
    pair: "USD/JPY",
    flags: "🇺🇸🇯🇵",
    type: "BUY",
    lots: 1.0,
    openPrice: 148.812,
  },
];

export function useForexData() {
  const [pairs, setPairs] = useState<CurrencyPair[]>(initPairs);
  const [positions, setPositions] = useState<Position[]>([]);
  const pairsRef = useRef(pairs);
  pairsRef.current = pairs;

  // Init positions
  useEffect(() => {
    const ps: Position[] = INITIAL_POSITIONS.map((pos) => {
      const found = pairsRef.current.find((p) => p.pair === pos.pair);
      const currentPrice = found ? found.rate : pos.openPrice;
      const pipDiff =
        pos.type === "BUY"
          ? currentPrice - pos.openPrice
          : pos.openPrice - currentPrice;
      const pl = pipDiff * pos.lots * 100000;
      return {
        ...pos,
        currentPrice,
        pl,
        plPct: (pipDiff / pos.openPrice) * 100,
      };
    });
    setPositions(ps);
  }, []);

  // Live updates every 2s
  useEffect(() => {
    const interval = setInterval(() => {
      setPairs((prev) =>
        prev.map((p) => {
          const nudge = p.rate * (Math.random() - 0.5) * 0.0002;
          const newRate = p.rate + nudge;
          const baseRate = SEED_PAIRS.find((s) => s.id === p.id)!.rate;
          const dailyChange = newRate - baseRate;
          return {
            ...p,
            prevRate: p.rate,
            rate: newRate,
            change: dailyChange,
            changePct: (dailyChange / baseRate) * 100,
            high24h: Math.max(p.high24h, newRate),
            low24h: Math.min(p.low24h, newRate),
          };
        }),
      );
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Update positions when rates change
  useEffect(() => {
    setPositions((prev) =>
      prev.map((pos) => {
        const found = pairs.find((p) => p.pair === pos.pair);
        if (!found) return pos;
        const currentPrice = found.rate;
        const pipDiff =
          pos.type === "BUY"
            ? currentPrice - pos.openPrice
            : pos.openPrice - currentPrice;
        const pl = pipDiff * pos.lots * 100000;
        return {
          ...pos,
          currentPrice,
          pl,
          plPct: (pipDiff / pos.openPrice) * 100,
        };
      }),
    );
  }, [pairs]);

  return { pairs, positions };
}
