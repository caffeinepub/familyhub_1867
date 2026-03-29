import { ExternalLink } from "lucide-react";
import type React from "react";

const NEWS = [
  {
    id: 1,
    headline: "Fed signals potential rate pause as inflation data cools",
    source: "Reuters",
    time: "12m ago",
    sentiment: "neutral" as const,
    impact: "HIGH",
  },
  {
    id: 2,
    headline: "EUR/USD breaks 1.093 resistance on strong Eurozone PMI",
    source: "Bloomberg",
    time: "34m ago",
    sentiment: "positive" as const,
    impact: "MED",
  },
  {
    id: 3,
    headline: "Bank of Japan maintains ultra-loose monetary policy stance",
    source: "FT",
    time: "1h ago",
    sentiment: "negative" as const,
    impact: "HIGH",
  },
  {
    id: 4,
    headline: "UK CPI surprises to upside, GBP/USD climbs sharply",
    source: "CNBC",
    time: "2h ago",
    sentiment: "positive" as const,
    impact: "MED",
  },
];

const sentimentColors = {
  positive: "text-positive",
  negative: "text-negative",
  neutral: "text-text-secondary",
};

const impactColors: Record<string, string> = {
  HIGH: "bg-negative/20 text-negative",
  MED: "bg-yellow-500/20 text-yellow-400",
  LOW: "bg-text-secondary/20 text-text-secondary",
};

export const MarketNews: React.FC = () => {
  return (
    <div className="rounded-lg border border-border bg-card">
      <div className="px-4 py-3 border-b border-border">
        <h3 className="text-xs font-semibold text-text-primary uppercase tracking-wider">
          Market News
        </h3>
      </div>
      <div className="divide-y divide-border">
        {NEWS.map((n, i) => (
          <div
            key={n.id}
            data-ocid={`news.item.${i + 1}`}
            className="px-4 py-3"
          >
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <p
                className={`text-[11px] font-medium leading-snug ${sentimentColors[n.sentiment]} flex-1`}
              >
                {n.headline}
              </p>
              <ExternalLink className="w-3 h-3 text-text-secondary flex-shrink-0 mt-0.5" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-text-secondary">
                {n.source}
              </span>
              <span className="text-[10px] text-text-secondary">·</span>
              <span className="text-[10px] text-text-secondary">{n.time}</span>
              <span
                className={`text-[9px] font-bold px-1.5 py-0.5 rounded-sm ml-auto ${impactColors[n.impact] || ""}`}
              >
                {n.impact}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
