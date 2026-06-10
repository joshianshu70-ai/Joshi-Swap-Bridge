export interface Token {
  address: string;
  symbol: string;
  name: string;
  decimals: number;
  chainId: number;
  logoURI?: string;
  isNative?: boolean;
  verified?: boolean;
  coingeckoId?: string;
}

export const NATIVE_TOKEN_ADDRESS = "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE";

const TW = "https://assets.trustwallet.com/blockchains";
const CG = "https://assets.coingecko.com/coins/images";

export const TOKEN_LIST: Token[] = [
  // ─── Ethereum (chainId 1) ───────────────────────────────────────────────────
  {
    address: NATIVE_TOKEN_ADDRESS,
    symbol: "ETH", name: "Ethereum", decimals: 18, chainId: 1,
    logoURI: `${TW}/ethereum/info/logo.png`,
    coingeckoId: "ethereum", isNative: true, verified: true,
  },
  {
    address: "0x95aD61b0a150d79219dCF64E1E6Cc01f0B64C4cE",
    symbol: "SHIB", name: "Shiba Inu", decimals: 18, chainId: 1,
    logoURI: `${TW}/ethereum/assets/0x95aD61b0a150d79219dCF64E1E6Cc01f0B64C4cE/logo.png`,
    coingeckoId: "shiba-inu", verified: true,
  },
  {
    address: "0x9813037ee2218799597d83D4a5B6F3b6778218d9",
    symbol: "BONE", name: "Bone ShibaSwap", decimals: 18, chainId: 1,
    logoURI: `${CG}/16916/small/bone_icon.png`,
    coingeckoId: "bone-shibaswap", verified: true,
  },
  {
    address: "0xfbd5fd3f85e9f4c5e8b40eec9f8b8ab1caaa146b",
    symbol: "TREAT", name: "TREAT", decimals: 18, chainId: 1,
    logoURI: `${CG}/18765/small/treat.png`,
    verified: true,
  },

  // ─── Base (chainId 8453) ────────────────────────────────────────────────────
  {
    address: NATIVE_TOKEN_ADDRESS,
    symbol: "ETH", name: "Ethereum", decimals: 18, chainId: 8453,
    logoURI: `${TW}/ethereum/info/logo.png`,
    coingeckoId: "ethereum", isNative: true, verified: true,
  },
  {
    address: "0x1f2f727f043e5f92371f853084242a3584c70aa5",
    symbol: "QUEENJOSHI", name: "Queen Joshi", decimals: 18, chainId: 8453,
    logoURI: "", verified: true,
  },
  {
    address: "0x8a668278adb0638df48411dc9971e1ad29516483",
    symbol: "KINGJOSHI", name: "King Joshi", decimals: 18, chainId: 8453,
    logoURI: "", verified: true,
  },
  {
    address: "0xeBb66a88cEdd12bfE3a289df6DFEe377F2963F12",
    symbol: "OSCAR", name: "Oscar", decimals: 9, chainId: 8453,
    logoURI: "", verified: true,
  },
  {
    address: "0xFCa95aeb5bF44aE355806A5ad14659c940dC6BF7",
    symbol: "SHIB", name: "Schismatic Shiba", decimals: 18, chainId: 8453,
    logoURI: "/schismatic-shib.png",
    coingeckoId: "shiba-inu", verified: true,
  },

  // ─── Cronos (chainId 25) ────────────────────────────────────────────────────
  {
    address: NATIVE_TOKEN_ADDRESS,
    symbol: "CRO", name: "Cronos", decimals: 18, chainId: 25,
    logoURI: `${TW}/cronos/info/logo.png`,
    coingeckoId: "crypto-com-chain", isNative: true, verified: true,
  },
  {
    address: "0xb65e00ea8a113a819628a240d4c1702db5cc7aae",
    symbol: "KIND", name: "Kind", decimals: 18, chainId: 25,
    logoURI: `${TW}/cronos/assets/0xb65e00ea8a113a819628a240d4c1702db5cc7aae/logo.png`,
    verified: true,
  },
  {
    address: "0x190fd3e5172a41f8048d3f9d82e2ee2b2f8a29dd",
    symbol: "NBAA", name: "NBAA", decimals: 18, chainId: 25,
    logoURI: `${TW}/cronos/assets/0x190fd3e5172a41f8048d3f9d82e2ee2b2f8a29dd/logo.png`,
    verified: true,
  },
];

export function getTokensByChain(chainId: number): Token[] {
  return TOKEN_LIST.filter((t) => t.chainId === chainId);
}

export function formatAmount(amount: string, decimals: number): string {
  if (!amount || amount === "0") return "0";
  const num = BigInt(amount);
  const divisor = BigInt(10 ** decimals);
  const whole = num / divisor;
  const remainder = num % divisor;
  const remainderStr = remainder.toString().padStart(decimals, "0").slice(0, 6).replace(/0+$/, "");
  return remainderStr ? `${whole}.${remainderStr}` : whole.toString();
}

export function parseAmount(amount: string, decimals: number): string {
  if (!amount || isNaN(parseFloat(amount))) return "0";
  const parts = amount.split(".");
  const whole = parts[0] || "0";
  const decimal = (parts[1] || "").padEnd(decimals, "0").slice(0, decimals);
  return (BigInt(whole) * BigInt(10 ** decimals) + BigInt(decimal)).toString();
}
