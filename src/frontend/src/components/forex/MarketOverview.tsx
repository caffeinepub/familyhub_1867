import React from "react";
import type { CurrencyPair } from "../../hooks/useForexData";

interface Props {
  pairs: CurrencyPair[];
  onSelectPair: (id: string) => void;
}

function Sparkline({ history }: { history: number[] }) {
  if (history.length < 2) return null;
  const min = Math.min(...history);
  const max = Math.max(...history);
  const range = max - min || 1;
  const w = 60;
  const h = 24;
  const pts = history
    .map((v, i) => {
      const x = (i / (history.length - 1)) * w;
      const y = h - ((v - min) / range) * h;
      return `${x},${y}`;
    })
    .join(" ");
  const isUp = history[history.length - 1] >= history[0];
  return (
    <svg
      role="img"
      aria-label="Price trend sparkline"
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
    >
      <polyline
        points={pts}
        fill="none"
        stroke={isUp ? "#22C55E" : "#EF4444"}
        strokeWidth={1.5}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

export const MarketOverview: React.FC<Props> = ({ pairs, onSelectPair }) => {
  const [history, setHistory] = React.useState<Record<string, number[]>>(() =>
    Object.fromEntries(pairs.map((p) => [p.id, [p.rate]])),
  );

  React.useEffect(() => {
    setHistory((prev) => {
      const next = { ...prev };
      for (const p of pairs) {
        const arr = [...(prev[p.id] || []), p.rate];
        next[p.id] = arr.slice(-20);
      }
      return next;
    });
  }, [pairs]);

  return (
    <div className="rounded-lg border border-border bg-card">
      <div className="px-4 py-3 border-b border-border">
        <h3 className="text-xs font-semibold text-text-primary uppercase tracking-wider">
          Market Overview
        </h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              {["Pair", "Price", "Change", "24H High", "24H Low", "Trend"].map(
                (h) => (
                  <th
                    key={h}
                    className="px-4 py-2 text-[10px] font-semibold text-text-secondary uppercase tracking-wider text-left"
                  >
                    {h}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {pairs.map((p, i) => {
              const isUp = p.changePct >= 0;
              return (
                <tr
                  key={p.id}
                  data-ocid={`market.item.${i + 1}`}
                  onClick={() => onSelectPair(p.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") onSelectPair(p.id);
                  }}
                  tabIndex={0}
                  className="hover:bg-card-alt cursor-pointer transition-colors"
                >
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <span className="text-sm">{p.flags}</span>
                      <span className="text-xs font-semibold text-text-primary">
                        {p.pair}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-2.5 font-mono text-xs font-semibold text-text-primary">
                    {p.rate >= 10 ? p.rate.toFixed(3) : p.rate.toFixed(5)}
                  </td>
                  <td
                    className={`px-4 py-2.5 text-xs font-semibold font-mono ${isUp ? "text-positive" : "text-negative"}`}
                  >
                    {isUp ? "+" : ""}
                    {p.changePct.toFixed(3)}%
                  </td>
                  <td className="px-4 py-2.5 font-mono text-xs text-text-secondary">
                    {p.high24h >= 10
                      ? p.high24h.toFixed(3)
                      : p.high24h.toFixed(5)}
                  </td>
                  <td className="px-4 py-2.5 font-mono text-xs text-text-secondary">
                    {p.low24h >= 10 ? p.low24h.toFixed(3) : p.low24h.toFixed(5)}
                  </td>
                  <td className="px-4 py-2.5">
                    <Sparkline history={history[p.id] || [p.rate]} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
