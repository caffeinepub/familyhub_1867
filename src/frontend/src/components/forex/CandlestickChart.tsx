import type React from "react";
import { useMemo } from "react";
import type { OHLCCandle } from "../../hooks/useForexData";

interface Props {
  candles: OHLCCandle[];
  width?: number;
  height?: number;
}

export const CandlestickChart: React.FC<Props> = ({
  candles,
  width = 700,
  height = 280,
}) => {
  const padding = { top: 16, right: 16, bottom: 48, left: 64 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;
  const volHeight = 48;
  const mainHeight = chartHeight - volHeight - 8;

  const { minPrice, maxPrice, maxVol, candleWidth } = useMemo(() => {
    if (!candles.length)
      return { minPrice: 0, maxPrice: 1, maxVol: 1, candleWidth: 16 };
    const prices = candles.flatMap((c) => [c.high, c.low]);
    const minP = Math.min(...prices);
    const maxP = Math.max(...prices);
    const pad = (maxP - minP) * 0.1;
    const maxV = Math.max(...candles.map((c) => c.volume));
    const cw = Math.max(4, Math.floor(chartWidth / candles.length) - 2);
    return {
      minPrice: minP - pad,
      maxPrice: maxP + pad,
      maxVol: maxV,
      candleWidth: cw,
    };
  }, [candles, chartWidth]);

  const toY = (price: number) =>
    padding.top +
    mainHeight -
    ((price - minPrice) / (maxPrice - minPrice)) * mainHeight;

  const toVolY = (vol: number) =>
    padding.top + mainHeight + 8 + volHeight - (vol / maxVol) * volHeight;

  const priceRange = maxPrice - minPrice;
  const tickCount = 5;
  const priceTicks = Array.from(
    { length: tickCount },
    (_, i) => minPrice + (priceRange * i) / (tickCount - 1),
  );

  const formatPrice = (price: number) => {
    if (price >= 100) return price.toFixed(3);
    return price.toFixed(5);
  };

  return (
    <svg
      role="img"
      aria-label="Candlestick chart"
      viewBox={`0 0 ${width} ${height}`}
      width="100%"
      height="100%"
      style={{ fontFamily: "Inter, sans-serif" }}
    >
      {/* Background */}
      <rect x={0} y={0} width={width} height={height} fill="#0A1220" rx={0} />

      {/* Grid lines */}
      {priceTicks.map((tick, i) => {
        const y = toY(tick);
        const key = `tick-${i}`;
        return (
          <g key={key}>
            <line
              x1={padding.left}
              y1={y}
              x2={padding.left + chartWidth}
              y2={y}
              stroke="#22324A"
              strokeWidth={0.5}
              strokeDasharray="4 4"
            />
            <text
              x={padding.left - 6}
              y={y + 4}
              textAnchor="end"
              fill="#8EA3B8"
              fontSize={9}
            >
              {formatPrice(tick)}
            </text>
          </g>
        );
      })}

      {/* Volume bars */}
      {candles.map((c, i) => {
        const x = padding.left + i * (candleWidth + 2);
        const y = toVolY(c.volume);
        const barH = padding.top + mainHeight + 8 + volHeight - y;
        return (
          <rect
            key={c.time}
            x={x}
            y={y}
            width={candleWidth}
            height={barH}
            fill={
              c.close >= c.open ? "rgba(34,197,94,0.3)" : "rgba(239,68,68,0.3)"
            }
            rx={1}
          />
        );
      })}

      {/* Volume label */}
      <text
        x={padding.left}
        y={padding.top + mainHeight + 8 + 10}
        fill="#8EA3B8"
        fontSize={8}
      >
        VOL
      </text>

      {/* Candles */}
      {candles.map((c, i) => {
        const x = padding.left + i * (candleWidth + 2);
        const isBull = c.close >= c.open;
        const color = isBull ? "#22C55E" : "#EF4444";
        const bodyTop = toY(Math.max(c.open, c.close));
        const bodyBot = toY(Math.min(c.open, c.close));
        const bodyH = Math.max(1, bodyBot - bodyTop);
        const wickX = x + candleWidth / 2;

        return (
          <g key={`candle-${c.time}`}>
            {/* High-Low wick */}
            <line
              x1={wickX}
              y1={toY(c.high)}
              x2={wickX}
              y2={toY(c.low)}
              stroke={color}
              strokeWidth={1}
            />
            {/* Body */}
            <rect
              x={x}
              y={bodyTop}
              width={candleWidth}
              height={bodyH}
              fill={color}
              fillOpacity={isBull ? 0.9 : 0.8}
              rx={0.5}
            />
          </g>
        );
      })}

      {/* Axis bottom border */}
      <line
        x1={padding.left}
        y1={padding.top + mainHeight}
        x2={padding.left + chartWidth}
        y2={padding.top + mainHeight}
        stroke="#22324A"
        strokeWidth={1}
      />
    </svg>
  );
};
