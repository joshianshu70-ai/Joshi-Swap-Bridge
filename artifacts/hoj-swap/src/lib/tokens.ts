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

// Official Trust Wallet CDN base
const TW = "https://assets.trustwallet.com/blockchains";
// CoinGecko CDN base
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
    address: "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2",
    symbol: "WETH", name: "Wrapped Ether", decimals: 18, chainId: 1,
    logoURI: `${TW}/ethereum/assets/0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2/logo.png`,
    coingeckoId: "weth", verified: true,
  },
  {
    address: "0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599",
    symbol: "WBTC", name: "Wrapped Bitcoin", decimals: 8, chainId: 1,
    logoURI: `${TW}/ethereum/assets/0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599/logo.png`,
    coingeckoId: "wrapped-bitcoin", verified: true,
  },
  {
    address: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
    symbol: "USDC", name: "USD Coin", decimals: 6, chainId: 1,
    logoURI: `${TW}/ethereum/assets/0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48/logo.png`,
    coingeckoId: "usd-coin", verified: true,
  },
  {
    address: "0xdAC17F958D2ee523a2206206994597C13D831ec7",
    symbol: "USDT", name: "Tether USD", decimals: 6, chainId: 1,
    logoURI: `${TW}/ethereum/assets/0xdAC17F958D2ee523a2206206994597C13D831ec7/logo.png`,
    coingeckoId: "tether", verified: true,
  },
  {
    address: "0x6B175474E89094C44Da98b954EedeAC495271d0F",
    symbol: "DAI", name: "Dai Stablecoin", decimals: 18, chainId: 1,
    logoURI: `${TW}/ethereum/assets/0x6B175474E89094C44Da98b954EedeAC495271d0F/logo.png`,
    coingeckoId: "dai", verified: true,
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
    logoURI: `${TW}/ethereum/assets/0x9813037ee2218799597d83D4a5B6F3b6778218d9/logo.png`,
    coingeckoId: "bone-shibaswap", verified: true,
  },
  {
    address: "0xfbd5fd3f85e9f4c5e8b40eec9f8b8ab1caaa146b",
    symbol: "TREAT", name: "TREAT", decimals: 18, chainId: 1,
    logoURI: `${CG}/18765/small/treat.png`,
    verified: true,
  },
  {
    address: "0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984",
    symbol: "UNI", name: "Uniswap", decimals: 18, chainId: 1,
    logoURI: `${TW}/ethereum/assets/0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984/logo.png`,
    coingeckoId: "uniswap", verified: true,
  },
  {
    address: "0x7D1AfA7B718fb893dB30A3aBc0Cfc608AaCfeBB0",
    symbol: "MATIC", name: "Polygon", decimals: 18, chainId: 1,
    logoURI: `${TW}/ethereum/assets/0x7D1AfA7B718fb893dB30A3aBc0Cfc608AaCfeBB0/logo.png`,
    coingeckoId: "matic-network", verified: true,
  },

  // ─── Base (chainId 8453) ────────────────────────────────────────────────────
  {
    address: NATIVE_TOKEN_ADDRESS,
    symbol: "ETH", name: "Ethereum", decimals: 18, chainId: 8453,
    logoURI: `${TW}/base/info/logo.png`,
    coingeckoId: "ethereum", isNative: true, verified: true,
  },
  {
    address: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
    symbol: "USDC", name: "USD Coin", decimals: 6, chainId: 8453,
    logoURI: `${TW}/base/assets/0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913/logo.png`,
    coingeckoId: "usd-coin", verified: true,
  },
  {
    address: "0x50c5725949A6F0c72E6C4a641F24049A917DB0Cb",
    symbol: "DAI", name: "Dai Stablecoin", decimals: 18, chainId: 8453,
    logoURI: `${TW}/base/assets/0x50c5725949A6F0c72E6C4a641F24049A917DB0Cb/logo.png`,
    coingeckoId: "dai", verified: true,
  },
  {
    address: "0x4200000000000000000000000000000000000006",
    symbol: "WETH", name: "Wrapped Ether", decimals: 18, chainId: 8453,
    logoURI: `${TW}/base/assets/0x4200000000000000000000000000000000000006/logo.png`,
    coingeckoId: "weth", verified: true,
  },
  // HOJ ecosystem tokens on Base
  {
    address: "0x1f2f727f043e5f92371f853084242a3584c70aa5",
    symbol: "QUEENJOSHI", name: "Queen Joshi", decimals: 18, chainId: 8453,
    logoURI: "/joshi-logo.png", verified: true,
  },
  {
    address: "0x8a668278adb0638df48411dc9971e1ad29516483",
    symbol: "KINGJOSHI", name: "King Joshi", decimals: 18, chainId: 8453,
    logoURI: "/joshi-logo.png", verified: true,
  },
  {
    address: "0xeBb66a88cEdd12bfE3a289df6DFEe377F2963F12",
    symbol: "OSCAR", name: "Oscar", decimals: 9, chainId: 8453,
    logoURI: "/joshi-logo.png", verified: true,
  },
  {
    address: "0xFCa95aeb5bF44aE355806A5ad14659c940dC6BF7",
    symbol: "SHIB", name: "Shiba Inu (Base)", decimals: 18, chainId: 8453,
    logoURI: `${CG}/11939/small/shiba.png`,
    coingeckoId: "shiba-inu", verified: true,
  },

  // ─── Shibarium (chainId 109) ────────────────────────────────────────────────
  {
    address: NATIVE_TOKEN_ADDRESS,
    symbol: "BONE", name: "Bone", decimals: 18, chainId: 109,
    logoURI: `${CG}/16916/small/bone_icon.png`,
    coingeckoId: "bone-shibaswap", isNative: true, verified: true,
  },
  {
    address: "0x495eea66B0f8b636D441dC6a98d8F5C3D455C4c0",
    symbol: "SHIB", name: "Shiba Inu (Shibarium)", decimals: 18, chainId: 109,
    logoURI: `${CG}/11939/small/shiba.png`,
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
    address: "0xc21223249CA28397B4B6541dfFaEcC539BfF0c59",
    symbol: "USDC", name: "USD Coin (Cronos)", decimals: 6, chainId: 25,
    logoURI: `${TW}/cronos/assets/0xc21223249CA28397B4B6541dfFaEcC539BfF0c59/logo.png`,
    coingeckoId: "usd-coin", verified: true,
  },
  {
    address: "0x66e428c3f67a68878562e79A0234c1F83c208770",
    symbol: "USDT", name: "Tether (Cronos)", decimals: 6, chainId: 25,
    logoURI: `${TW}/cronos/assets/0x66e428c3f67a68878562e79A0234c1F83c208770/logo.png`,
    coingeckoId: "tether", verified: true,
  },
  {
    address: "0x062E66477Faf219F25D27dCED647BF57C3107d52",
    symbol: "WBTC", name: "Wrapped Bitcoin (Cronos)", decimals: 8, chainId: 25,
    logoURI: `${TW}/cronos/assets/0x062E66477Faf219F25D27dCED647BF57C3107d52/logo.png`,
    coingeckoId: "wrapped-bitcoin", verified: true,
  },
  {
    address: "0xe44Fd7fCb2b1581822D0c862B68222998a0c299a",
    symbol: "WETH", name: "Wrapped Ether (Cronos)", decimals: 18, chainId: 25,
    logoURI: `${TW}/cronos/assets/0xe44Fd7fCb2b1581822D0c862B68222998a0c299a/logo.png`,
    coingeckoId: "weth", verified: true,
  },
  // HOJ ecosystem tokens on Cronos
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
