import type React from "react";
import type { CurrencyPair } from "../../hooks/useForexData";

interface Props {
  pairs: CurrencyPair[];
  selectedPair: string;
  onSelectPair: (id: string) => void;
}

export const Watchlist: React.FC<Props> = ({
  pairs,
  selectedPair,
  onSelectPair,
}) => {
  return (
    <div className="rounded-lg border border-border bg-card">
      <div className="px-4 py-3 border-b border-border">
        <h3 className="text-xs font-semibold text-text-primary uppercase tracking-wider">
          Watchlist
        </h3>
      </div>
      <div className="divide-y divide-border">
        {pairs.map((p, i) => {
          const isUp = p.changePct >= 0;
          const isSelected = p.id === selectedPair;
          const prevDir =
            p.rate > p.prevRate ? "up" : p.rate < p.prevRate ? "down" : "";
          return (
            <button
              type="button"
              key={p.id}
              data-ocid={`watchlist.item.${i + 1}`}
              onClick={() => onSelectPair(p.id)}
              className={`w-full px-4 py-2.5 flex items-center justify-between hover:bg-card-alt transition-colors cursor-pointer ${
                isSelected ? "bg-card-alt" : ""
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-base leading-none">{p.flags}</span>
                <span className="text-xs font-semibold text-text-primary">
                  {p.pair}
                </span>
              </div>
              <div className="text-right">
                <div
                  className={`text-xs font-mono font-semibold ${
                    prevDir === "up"
                      ? "text-positive"
                      : prevDir === "down"
                        ? "text-negative"
                        : "text-text-primary"
                  }`}
                >
                  {p.rate >= 10 ? p.rate.toFixed(3) : p.rate.toFixed(5)}
                </div>
                <div
                  className={`text-[10px] font-medium ${
                    isUp ? "text-positive" : "text-negative"
                  }`}
                >
                  {isUp ? "+" : ""}
                  {p.changePct.toFixed(3)}%
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
