export interface Token {
  address: string;
  symbol: string;
  name: string;
  decimals: number;
  chainId: number;
  logoURI?: string;
  isNative?: boolean;
  verified?: boolean;
}

export const NATIVE_TOKEN_ADDRESS = "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE";

export const TOKEN_LIST: Token[] = [
  // Ethereum
  { address: NATIVE_TOKEN_ADDRESS, symbol: "ETH", name: "Ethereum", decimals: 18, chainId: 1, logoURI: "https://assets.coingecko.com/coins/images/279/small/ethereum.png", isNative: true, verified: true },
  { address: "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2", symbol: "WETH", name: "Wrapped Ether", decimals: 18, chainId: 1, logoURI: "https://assets.coingecko.com/coins/images/2518/small/weth.png", verified: true },
  { address: "0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599", symbol: "WBTC", name: "Wrapped Bitcoin", decimals: 8, chainId: 1, logoURI: "https://assets.coingecko.com/coins/images/7598/small/wrapped_bitcoin_wbtc.png", verified: true },
  { address: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48", symbol: "USDC", name: "USD Coin", decimals: 6, chainId: 1, logoURI: "https://assets.coingecko.com/coins/images/6319/small/usdc.png", verified: true },
  { address: "0xdAC17F958D2ee523a2206206994597C13D831ec7", symbol: "USDT", name: "Tether USD", decimals: 6, chainId: 1, logoURI: "https://assets.coingecko.com/coins/images/325/small/Tether.png", verified: true },
  { address: "0x6B175474E89094C44Da98b954EedeAC495271d0F", symbol: "DAI", name: "Dai Stablecoin", decimals: 18, chainId: 1, logoURI: "https://assets.coingecko.com/coins/images/9956/small/4943.png", verified: true },
  { address: "0x95aD61b0a150d79219dCF64E1E6Cc01f0B64C4cE", symbol: "SHIB", name: "Shiba Inu", decimals: 18, chainId: 1, logoURI: "https://assets.coingecko.com/coins/images/11939/small/shiba.png", verified: true },
  { address: "0x9813037ee2218799597d83D4a5B6F3b6778218d9", symbol: "BONE", name: "Bone ShibaSwap", decimals: 18, chainId: 1, logoURI: "https://assets.coingecko.com/coins/images/16916/small/bone_icon.png", verified: true },
  { address: "0xfbd5fd3f85e9f4c5e8b40eec9f8b8ab1caaa146b", symbol: "TREAT", name: "TREAT", decimals: 18, chainId: 1, logoURI: "/joshi-logo.png", verified: true },
  // Base
  { address: NATIVE_TOKEN_ADDRESS, symbol: "ETH", name: "Ethereum", decimals: 18, chainId: 8453, logoURI: "https://assets.coingecko.com/coins/images/279/small/ethereum.png", isNative: true, verified: true },
  { address: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913", symbol: "USDC", name: "USD Coin", decimals: 6, chainId: 8453, logoURI: "https://assets.coingecko.com/coins/images/6319/small/usdc.png", verified: true },
  { address: "0x1f2f727f043e5f92371f853084242a3584c70aa5", symbol: "QUEENJOSHI", name: "Queen Joshi", decimals: 18, chainId: 8453, logoURI: "/joshi-logo.png", verified: true },
  { address: "0x8a668278adb0638df48411dc9971e1ad29516483", symbol: "KINGJOSHI", name: "King Joshi", decimals: 18, chainId: 8453, logoURI: "/joshi-logo.png", verified: true },
  { address: "0xFCa95aeb5bF44aE355806A5ad14659c940dC6BF7", symbol: "SHIB", name: "Shiba Inu (Base)", decimals: 18, chainId: 8453, logoURI: "https://assets.coingecko.com/coins/images/11939/small/shiba.png", verified: true },
  { address: "0xeBb66a88cEdd12bfE3a289df6DFEe377F2963F12", symbol: "OSCAR", name: "Oscar", decimals: 9, chainId: 8453, logoURI: "/joshi-logo.png", verified: true },
  // Shibarium
  { address: NATIVE_TOKEN_ADDRESS, symbol: "BONE", name: "Bone", decimals: 18, chainId: 109, logoURI: "https://assets.coingecko.com/coins/images/16916/small/bone_icon.png", isNative: true, verified: true },
  // Cronos
  { address: NATIVE_TOKEN_ADDRESS, symbol: "CRO", name: "Cronos", decimals: 18, chainId: 25, logoURI: "https://assets.coingecko.com/coins/images/7310/small/cro_token_logo.png", isNative: true, verified: true },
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
