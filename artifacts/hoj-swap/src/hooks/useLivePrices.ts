import { useEffect, useState, useCallback } from "react";

export interface TokenPriceData {
  usd: number;
  usd_24h_change: number;
  usd_market_cap?: number;
  usd_24h_vol?: number;
  loading: boolean;
  lastUpdated: number;
}

export type PriceMap = Record<string, TokenPriceData>;

const COINGECKO_IDS: Record<string, string> = {
  ETH: "ethereum",
  WETH: "ethereum",
  SHIB: "shiba-inu",
  BONE: "bone-shibaswap",
  TREAT: "shiba-inu", // approximate via shib ecosystem
  USDC: "usd-coin",
  USDT: "tether",
  DAI: "dai",
  WBTC: "wrapped-bitcoin",
  CRO: "crypto-com-chain",
  XRP: "ripple",
};

// DexScreener token addresses on Base
const DEXSCREENER_TOKENS: Record<string, { chain: string; address: string }> = {
  QUEENJOSHI: { chain: "base", address: "0x1f2f727f043e5f92371f853084242a3584c70aa5" },
  KINGJOSHI: { chain: "base", address: "0x8a668278adb0638df48411dc9971e1ad29516483" },
  OSCAR: { chain: "base", address: "0xeBb66a88cEdd12bfE3a289df6DFEe377F2963F12" },
  SHIB_BASE: { chain: "base", address: "0xFCa95aeb5bF44aE355806A5ad14659c940dC6BF7" },
};

async function fetchCoinGeckoPrices(): Promise<Partial<PriceMap>> {
  const ids = [...new Set(Object.values(COINGECKO_IDS))].join(",");
  const url = `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true&include_market_cap=true&include_24hr_vol=true`;
  const res = await fetch(url, { headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error("CoinGecko fetch failed");
  const data = await res.json();

  const result: Partial<PriceMap> = {};
  const now = Date.now();

  for (const [symbol, geckoId] of Object.entries(COINGECKO_IDS)) {
    const d = data[geckoId];
    if (d) {
      result[symbol] = {
        usd: d.usd ?? 0,
        usd_24h_change: d.usd_24h_change ?? 0,
        usd_market_cap: d.usd_market_cap,
        usd_24h_vol: d.usd_24h_vol,
        loading: false,
        lastUpdated: now,
      };
    }
  }
  return result;
}

async function fetchDexScreenerPrice(
  symbol: string,
  chain: string,
  address: string
): Promise<TokenPriceData | null> {
  const url = `https://api.dexscreener.com/latest/dex/tokens/${address}`;
  const res = await fetch(url);
  if (!res.ok) return null;
  const data = await res.json();
  const pairs = data.pairs ?? [];
  if (!pairs.length) return null;

  // Pick the highest liquidity pair
  const best = pairs
    .filter((p: any) => p.chainId === chain)
    .sort((a: any, b: any) => (b.liquidity?.usd ?? 0) - (a.liquidity?.usd ?? 0))[0];

  if (!best) return null;

  const usd = parseFloat(best.priceUsd ?? "0");
  const change24h = best.priceChange?.h24 ?? 0;
  const vol24h = best.volume?.h24 ?? 0;

  return {
    usd,
    usd_24h_change: change24h,
    usd_24h_vol: vol24h,
    loading: false,
    lastUpdated: Date.now(),
  };
}

const REFRESH_INTERVAL = 30_000; // 30 seconds

export function useLivePrices(): PriceMap {
  const [prices, setPrices] = useState<PriceMap>({});

  const fetchAll = useCallback(async () => {
    // Mark all as loading initially only if empty
    setPrices((prev) => {
      if (Object.keys(prev).length > 0) return prev;
      const loading: PriceMap = {};
      for (const sym of [...Object.keys(COINGECKO_IDS), ...Object.keys(DEXSCREENER_TOKENS)]) {
        loading[sym] = { usd: 0, usd_24h_change: 0, loading: true, lastUpdated: 0 };
      }
      return loading;
    });

    const results: Partial<PriceMap> = {};

    // Fetch CoinGecko and DexScreener in parallel
    const [geckoData] = await Promise.allSettled([fetchCoinGeckoPrices()]);
    if (geckoData.status === "fulfilled") {
      Object.assign(results, geckoData.value);
    }

    // DexScreener in parallel
    const dexEntries = Object.entries(DEXSCREENER_TOKENS);
    const dexResults = await Promise.allSettled(
      dexEntries.map(([, { chain, address }]) => fetchDexScreenerPrice("", chain, address))
    );

    dexResults.forEach((res, idx) => {
      const symbol = dexEntries[idx][0];
      if (res.status === "fulfilled" && res.value) {
        results[symbol] = res.value;
      } else if (!results[symbol]) {
        results[symbol] = { usd: 0, usd_24h_change: 0, loading: false, lastUpdated: Date.now() };
      }
    });

    // BONE also from coingecko as backup
    setPrices((prev) => ({ ...prev, ...results }));
  }, []);

  useEffect(() => {
    fetchAll();
    const interval = setInterval(fetchAll, REFRESH_INTERVAL);
    return () => clearInterval(interval);
  }, [fetchAll]);

  return prices;
}

export function formatPrice(usd: number): string {
  if (usd === 0) return "$—";
  if (usd < 0.000001) return `$${usd.toExponential(2)}`;
  if (usd < 0.01) return `$${usd.toFixed(7)}`;
  if (usd < 1) return `$${usd.toFixed(5)}`;
  if (usd < 1000) return `$${usd.toFixed(3)}`;
  return `$${usd.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
}

export function formatChange(change: number): string {
  const sign = change >= 0 ? "+" : "";
  return `${sign}${change.toFixed(2)}%`;
}

export function getPriceForToken(prices: PriceMap, symbol: string): TokenPriceData | null {
  return prices[symbol] ?? null;
}
