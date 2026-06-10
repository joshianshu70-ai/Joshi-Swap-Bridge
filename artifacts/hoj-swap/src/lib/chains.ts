import { mainnet, base, cronos } from "wagmi/chains";
import type { Chain } from "wagmi/chains";

export const shibarium: Chain = {
  id: 109,
  name: "Shibarium",
  nativeCurrency: { name: "BONE", symbol: "BONE", decimals: 18 },
  rpcUrls: {
    default: { http: ["https://www.shibrpc.com"] },
    public: { http: ["https://www.shibrpc.com"] },
  },
  blockExplorers: {
    default: { name: "ShibariumScan", url: "https://shibariumscan.io" },
  },
};

export const SUPPORTED_CHAINS = [mainnet, base, shibarium, cronos] as const;

export const CHAIN_METADATA: Record<number, { name: string; icon: string; color: string; shortName: string }> = {
  1: { name: "Ethereum", icon: "⟠", color: "#627EEA", shortName: "ETH" },
  8453: { name: "Base", icon: "🔵", color: "#0052FF", shortName: "BASE" },
  109: { name: "Shibarium", icon: "🐕", color: "#F5821F", shortName: "SHIB" },
  25: { name: "Cronos", icon: "🪙", color: "#002D74", shortName: "CRO" },
  1440: { name: "XRP Ledger", icon: "✕", color: "#00AAE4", shortName: "XRP" },
};

export { mainnet, base, cronos };
