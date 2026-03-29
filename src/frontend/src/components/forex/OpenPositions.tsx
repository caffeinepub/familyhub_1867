import { Badge } from "@/components/ui/badge";
import type React from "react";
import type { Position } from "../../hooks/useForexData";

interface Props {
  positions: Position[];
}

export const OpenPositions: React.FC<Props> = ({ positions }) => {
  const totalPL = positions.reduce((s, p) => s + p.pl, 0);

  return (
    <div className="rounded-lg border border-border bg-card">
      <div className="px-4 py-3 border-b border-border flex items-center justify-between">
        <h3 className="text-xs font-semibold text-text-primary uppercase tracking-wider">
          Open Positions
        </h3>
        <span
          className={`text-xs font-semibold font-mono ${
            totalPL >= 0 ? "text-positive" : "text-negative"
          }`}
        >
          {totalPL >= 0 ? "+" : ""}${totalPL.toFixed(2)}
        </span>
      </div>
      <div className="divide-y divide-border">
        {positions.map((pos, i) => {
          const isProfit = pos.pl >= 0;
          return (
            <div
              key={pos.id}
              data-ocid={`positions.item.${i + 1}`}
              className="px-4 py-3"
            >
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-sm leading-none">{pos.flags}</span>
                  <span className="text-xs font-semibold text-text-primary">
                    {pos.pair}
                  </span>
                  <Badge
                    variant="outline"
                    className={`text-[9px] px-1.5 py-0 h-4 border-0 font-bold ${
                      pos.type === "BUY"
                        ? "bg-positive/20 text-positive"
                        : "bg-negative/20 text-negative"
                    }`}
                  >
                    {pos.type}
                  </Badge>
                </div>
                <div
                  className={`text-xs font-mono font-semibold ${
                    isProfit ? "text-positive" : "text-negative"
                  }`}
                >
                  {isProfit ? "+" : ""}${pos.pl.toFixed(2)}
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="text-[10px] text-text-secondary">
                  {pos.lots} lots @{" "}
                  {pos.openPrice >= 10
                    ? pos.openPrice.toFixed(3)
                    : pos.openPrice.toFixed(5)}
                </div>
                <div
                  className={`text-[10px] font-medium ${isProfit ? "text-positive" : "text-negative"}`}
                >
                  {isProfit ? "+" : ""}
                  {pos.plPct.toFixed(3)}%
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
