import { Badge } from "@/components/ui/badge";
import type React from "react";

const ACTIVITIES = [
  {
    id: 1,
    pair: "EUR/USD",
    flags: "🇪🇺🇺🇸",
    type: "BUY" as const,
    amount: "50,000",
    price: "1.09012",
    time: "2m ago",
    pl: "+$127.40",
  },
  {
    id: 2,
    pair: "GBP/USD",
    flags: "🇬🇧🇺🇸",
    type: "SELL" as const,
    amount: "25,000",
    price: "1.28104",
    time: "15m ago",
    pl: "-$43.20",
  },
  {
    id: 3,
    pair: "USD/JPY",
    flags: "🇺🇸🇯🇵",
    type: "BUY" as const,
    amount: "100,000",
    price: "148.812",
    time: "1h ago",
    pl: "+$289.60",
  },
  {
    id: 4,
    pair: "AUD/USD",
    flags: "🇦🇺🇺🇸",
    type: "SELL" as const,
    amount: "30,000",
    price: "0.64931",
    time: "2h ago",
    pl: "+$66.30",
  },
  {
    id: 5,
    pair: "USD/CHF",
    flags: "🇺🇸🇨🇭",
    type: "BUY" as const,
    amount: "20,000",
    price: "0.89178",
    time: "3h ago",
    pl: "-$18.90",
  },
];

export const RecentActivity: React.FC = () => {
  return (
    <div className="rounded-lg border border-border bg-card">
      <div className="px-4 py-3 border-b border-border">
        <h3 className="text-xs font-semibold text-text-primary uppercase tracking-wider">
          Recent Activity
        </h3>
      </div>
      <div className="divide-y divide-border">
        {ACTIVITIES.map((a, i) => {
          const isProfit = a.pl.startsWith("+");
          return (
            <div
              key={a.id}
              data-ocid={`activity.item.${i + 1}`}
              className="px-4 py-2.5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm">{a.flags}</span>
                  <span className="text-xs font-semibold text-text-primary">
                    {a.pair}
                  </span>
                  <Badge
                    variant="outline"
                    className={`text-[9px] px-1 py-0 h-3.5 border-0 font-bold ${
                      a.type === "BUY"
                        ? "bg-positive/20 text-positive"
                        : "bg-negative/20 text-negative"
                    }`}
                  >
                    {a.type}
                  </Badge>
                </div>
                <span
                  className={`text-xs font-mono font-semibold ${isProfit ? "text-positive" : "text-negative"}`}
                >
                  {a.pl}
                </span>
              </div>
              <div className="flex items-center justify-between mt-0.5">
                <span className="text-[10px] text-text-secondary">
                  {a.amount} @ {a.price}
                </span>
                <span className="text-[10px] text-text-secondary">
                  {a.time}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
