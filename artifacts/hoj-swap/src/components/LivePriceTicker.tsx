import { useLivePrices, formatPrice, formatChange } from "@/hooks/useLivePrices";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, TrendingDown, RefreshCw } from "lucide-react";

const TICKER_TOKENS = [
  { symbol: "ETH", name: "Ethereum", logo: "https://assets.coingecko.com/coins/images/279/small/ethereum.png" },
  { symbol: "SHIB", name: "Shiba Inu", logo: "https://assets.coingecko.com/coins/images/11939/small/shiba.png" },
  { symbol: "BONE", name: "Bone", logo: "https://assets.coingecko.com/coins/images/16916/small/bone_icon.png" },
  { symbol: "XRP", name: "XRP", logo: "https://assets.coingecko.com/coins/images/44/small/xrp-symbol-white-128.png" },
  { symbol: "CRO", name: "Cronos", logo: "https://assets.coingecko.com/coins/images/7310/small/cro_token_logo.png" },
  { symbol: "USDC", name: "USD Coin", logo: "https://assets.coingecko.com/coins/images/6319/small/usdc.png" },
  { symbol: "OSCAR", name: "Oscar", logo: "/joshi-logo.png" },
  { symbol: "QUEENJOSHI", name: "QueenJoshi", logo: "/joshi-logo.png" },
];

export default function LivePriceTicker() {
  const prices = useLivePrices();

  return (
    <div className="w-full overflow-hidden border-y border-gold/10 bg-black/40 backdrop-blur-sm py-2.5 relative">
      <div className="flex animate-scroll gap-8 whitespace-nowrap">
        {[...TICKER_TOKENS, ...TICKER_TOKENS].map((t, i) => {
          const p = prices[t.symbol];
          const pos = (p?.usd_24h_change ?? 0) >= 0;
          return (
            <div key={`${t.symbol}-${i}`} className="inline-flex items-center gap-2 flex-shrink-0">
              <img src={t.logo} alt={t.symbol} className="w-4 h-4 rounded-full" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
              <span className="text-xs font-semibold text-amber-100/80">{t.symbol}</span>
              <span className="text-xs font-mono text-amber-100/90">
                {p?.loading ? "..." : formatPrice(p?.usd ?? 0)}
              </span>
              {!p?.loading && p?.usd_24h_change !== undefined && (
                <span className={`text-xs font-medium ${pos ? "text-green-400" : "text-red-400"}`}>
                  {formatChange(p.usd_24h_change)}
                </span>
              )}
              <span className="text-gold/20 text-xs">•</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface PriceTagProps {
  symbol: string;
  compact?: boolean;
}

export function PriceTag({ symbol, compact = false }: PriceTagProps) {
  const prices = useLivePrices();
  const p = prices[symbol];

  if (!p) return null;

  const pos = (p.usd_24h_change ?? 0) >= 0;

  if (p.loading) {
    return (
      <span className="inline-flex items-center gap-1 text-xs text-amber-100/30">
        <RefreshCw size={10} className="animate-spin" />
        Loading...
      </span>
    );
  }

  if (compact) {
    return (
      <span className="text-xs text-amber-100/60 font-mono">
        {formatPrice(p.usd)}
      </span>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-mono font-semibold text-amber-100/90">{formatPrice(p.usd)}</span>
      <span className={`inline-flex items-center gap-0.5 text-xs font-medium ${pos ? "text-green-400" : "text-red-400"}`}>
        {pos ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
        {formatChange(p.usd_24h_change)}
      </span>
    </div>
  );
}
