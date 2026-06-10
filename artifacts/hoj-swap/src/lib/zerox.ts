import { ZEROX_API_KEY, FEE_RECIPIENT, PLATFORM_FEE_BPS } from "./constants";

// Chain-specific base URLs for 0x API v1
const ZEROX_ENDPOINTS: Record<number, string> = {
  1:    "https://api.0x.org",
  8453: "https://base.api.0x.org",
  109:  "https://api.0x.org", // Shibarium — falls back to ETH endpoint
  25:   "https://api.0x.org", // Cronos — limited support
};

// Chains where 0x actually has liquidity
export const ZEROX_SUPPORTED_CHAINS = new Set([1, 8453]);

export interface SwapQuote {
  price: string;
  guaranteedPrice: string;
  to: string;
  data: string;
  value: string;
  gasPrice: string;
  gas: string;
  estimatedGas: string;
  buyAmount: string;
  sellAmount: string;
  buyTokenAddress: string;
  sellTokenAddress: string;
  allowanceTarget: string;
  estimatedPriceImpact: string;
  sources: Array<{ name: string; proportion: string }>;
}

export interface PriceResponse {
  price: string;
  buyAmount: string;
  sellAmount: string;
  estimatedGas: string;
  estimatedPriceImpact: string;
  allowanceTarget?: string;
  sources: Array<{ name: string; proportion: string }>;
}

function zeroxHeaders(): HeadersInit {
  return {
    "0x-api-key": ZEROX_API_KEY,
    Accept: "application/json",
  };
}

export async function getSwapPrice(params: {
  chainId: number;
  sellToken: string;
  buyToken: string;
  sellAmount: string;
  taker?: string;
  slippagePercentage?: number;
}): Promise<PriceResponse> {
  const base = ZEROX_ENDPOINTS[params.chainId] ?? ZEROX_ENDPOINTS[1];
  const url = new URL(`${base}/swap/v1/price`);

  url.searchParams.set("sellToken", params.sellToken);
  url.searchParams.set("buyToken", params.buyToken);
  url.searchParams.set("sellAmount", params.sellAmount);
  url.searchParams.set("feeRecipient", FEE_RECIPIENT);
  url.searchParams.set("buyTokenPercentageFee", (PLATFORM_FEE_BPS / 10000).toString());
  url.searchParams.set("slippagePercentage", (params.slippagePercentage ?? 0.005).toString());

  // takerAddress is optional for price; only add when provided
  if (params.taker && params.taker !== "0x0000000000000000000000000000000000000000") {
    url.searchParams.set("takerAddress", params.taker);
  }

  const response = await fetch(url.toString(), { headers: zeroxHeaders() });

  if (!response.ok) {
    let errMsg = "Failed to fetch price";
    try {
      const err = await response.json();
      errMsg = err.reason
        ?? err.validationErrors?.[0]?.reason
        ?? err.message
        ?? errMsg;
    } catch { /* keep default */ }
    throw new Error(errMsg);
  }

  return response.json();
}

export async function getSwapQuote(params: {
  chainId: number;
  sellToken: string;
  buyToken: string;
  sellAmount: string;
  taker: string;
  slippagePercentage?: number;
}): Promise<SwapQuote> {
  const base = ZEROX_ENDPOINTS[params.chainId] ?? ZEROX_ENDPOINTS[1];
  const url = new URL(`${base}/swap/v1/quote`);

  url.searchParams.set("sellToken", params.sellToken);
  url.searchParams.set("buyToken", params.buyToken);
  url.searchParams.set("sellAmount", params.sellAmount);
  url.searchParams.set("takerAddress", params.taker);
  url.searchParams.set("feeRecipient", FEE_RECIPIENT);
  url.searchParams.set("buyTokenPercentageFee", (PLATFORM_FEE_BPS / 10000).toString());
  url.searchParams.set("slippagePercentage", (params.slippagePercentage ?? 0.005).toString());

  const response = await fetch(url.toString(), { headers: zeroxHeaders() });

  if (!response.ok) {
    let errMsg = "Failed to fetch quote";
    try {
      const err = await response.json();
      errMsg = err.reason
        ?? err.validationErrors?.[0]?.reason
        ?? err.message
        ?? errMsg;
    } catch { /* keep default */ }
    throw new Error(errMsg);
  }

  return response.json();
}

export function getTopSources(sources: Array<{ name: string; proportion: string }>): string {
  return sources
    .filter((s) => parseFloat(s.proportion) > 0)
    .sort((a, b) => parseFloat(b.proportion) - parseFloat(a.proportion))
    .slice(0, 3)
    .map((s) => `${s.name} (${(parseFloat(s.proportion) * 100).toFixed(0)}%)`)
    .join(", ");
}
