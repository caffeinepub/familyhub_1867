import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowLeftRight } from "lucide-react";
import type React from "react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import type { CurrencyPair } from "../../hooks/useForexData";

interface Props {
  pairs: CurrencyPair[];
}

export const CurrencyConverter: React.FC<Props> = ({ pairs }) => {
  const [amount, setAmount] = useState("1000");
  const [fromCurrency, setFromCurrency] = useState("EUR");
  const [toCurrency, setToCurrency] = useState("USD");

  const allCurrencies = useMemo(() => {
    const set = new Set<string>();
    for (const p of pairs) {
      set.add(p.baseCurrency);
      set.add(p.quoteCurrency);
    }
    return Array.from(set);
  }, [pairs]);

  const getRate = (from: string, to: string): number => {
    if (from === to) return 1;
    const direct = pairs.find(
      (p) => p.baseCurrency === from && p.quoteCurrency === to,
    );
    if (direct) return direct.rate;
    const inverse = pairs.find(
      (p) => p.baseCurrency === to && p.quoteCurrency === from,
    );
    if (inverse) return 1 / inverse.rate;
    const usdBase = pairs.find(
      (p) => p.baseCurrency === "USD" && p.quoteCurrency === from,
    );
    const usdTarget = pairs.find(
      (p) => p.baseCurrency === "USD" && p.quoteCurrency === to,
    );
    if (usdBase && usdTarget) return usdTarget.rate / usdBase.rate;
    return 1;
  };

  const rate = getRate(fromCurrency, toCurrency);
  const result = (Number.parseFloat(amount) || 0) * rate;

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const handleTrade = (type: "BUY" | "SELL") => {
    const pair = `${fromCurrency}/${toCurrency}`;
    const msg =
      type === "BUY"
        ? `BUY order placed: ${amount} ${fromCurrency} @ ${rate.toFixed(5)}`
        : `SELL order placed: ${amount} ${fromCurrency} @ ${rate.toFixed(5)}`;
    if (type === "BUY") {
      toast.success(msg, { description: `${pair} · Executing market order` });
    } else {
      toast.error(msg, { description: `${pair} · Executing market order` });
    }
  };

  return (
    <div className="rounded-lg border border-border bg-card">
      <div className="px-4 py-3 border-b border-border">
        <h3 className="text-xs font-semibold text-text-primary uppercase tracking-wider">
          Currency Converter
        </h3>
      </div>
      <div className="p-4 space-y-3">
        <div>
          <label
            htmlFor="converter-amount"
            className="text-[10px] text-text-secondary mb-1 block"
          >
            Amount
          </label>
          <Input
            id="converter-amount"
            data-ocid="converter.input"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="bg-card-alt border-border text-text-primary text-sm font-mono h-8"
            placeholder="1000"
          />
        </div>
        <div className="flex items-end gap-2">
          <div className="flex-1">
            <p className="text-[10px] text-text-secondary mb-1">From</p>
            <Select value={fromCurrency} onValueChange={setFromCurrency}>
              <SelectTrigger
                data-ocid="converter.select"
                className="bg-card-alt border-border text-text-primary text-xs h-8"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                {allCurrencies.map((c) => (
                  <SelectItem
                    key={c}
                    value={c}
                    className="text-text-primary text-xs"
                  >
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <button
            type="button"
            onClick={swapCurrencies}
            className="mb-0.5 p-1.5 rounded-md bg-card-alt border border-border hover:bg-border transition-colors"
          >
            <ArrowLeftRight className="w-3 h-3 text-text-secondary" />
          </button>
          <div className="flex-1">
            <p className="text-[10px] text-text-secondary mb-1">To</p>
            <Select value={toCurrency} onValueChange={setToCurrency}>
              <SelectTrigger className="bg-card-alt border-border text-text-primary text-xs h-8">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                {allCurrencies.map((c) => (
                  <SelectItem
                    key={c}
                    value={c}
                    className="text-text-primary text-xs"
                  >
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="bg-card-alt rounded-md px-3 py-2.5 border border-border">
          <div className="text-[10px] text-text-secondary mb-0.5">
            Converted Amount
          </div>
          <div className="text-sm font-mono font-semibold text-text-primary">
            {result.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 4,
            })}{" "}
            {toCurrency}
          </div>
          <div className="text-[10px] text-text-secondary mt-0.5">
            1 {fromCurrency} = {rate.toFixed(5)} {toCurrency}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Button
            data-ocid="converter.buy_button"
            onClick={() => handleTrade("BUY")}
            className="h-8 text-xs font-bold bg-positive hover:bg-positive/90 text-white border-0"
          >
            BUY
          </Button>
          <Button
            data-ocid="converter.sell_button"
            onClick={() => handleTrade("SELL")}
            className="h-8 text-xs font-bold bg-negative hover:bg-negative/90 text-white border-0"
          >
            SELL
          </Button>
        </div>
      </div>
    </div>
  );
};
