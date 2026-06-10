import { ZEROX_API_KEY, FEE_RECIPIENT, PLATFORM_FEE_BPS } from "./constants";

const ZEROX_ENDPOINTS: Record<number, string> = {
  1: "https://api.0x.org",
  8453: "https://base.api.0x.org",
  109: "https://api.0x.org",
  25: "https://api.0x.org",
};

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
  sources: Array<{ name: string; proportion: string }>;
}

export async function getSwapPrice(params: {
  chainId: number;
  sellToken: string;
  buyToken: string;
  sellAmount: string;
  taker?: string;
  slippagePercentage?: number;
}): Promise<PriceResponse> {
  const base = ZEROX_ENDPOINTS[params.chainId] || ZEROX_ENDPOINTS[1];
  const url = new URL(`${base}/swap/v1/price`);
  url.searchParams.set("sellToken", params.sellToken);
  url.searchParams.set("buyToken", params.buyToken);
  url.searchParams.set("sellAmount", params.sellAmount);
  url.searchParams.set("feeRecipient", FEE_RECIPIENT);
  url.searchParams.set("buyTokenPercentageFee", (PLATFORM_FEE_BPS / 10000).toString());
  if (params.slippagePercentage !== undefined) {
    url.searchParams.set("slippagePercentage", params.slippagePercentage.toString());
  }
  if (params.taker) {
    url.searchParams.set("takerAddress", params.taker);
  }

  const response = await fetch(url.toString(), {
    headers: {
      "0x-api-key": ZEROX_API_KEY,
      "0x-version": "v2",
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ reason: "Unknown error" }));
    throw new Error(error.reason || error.validationErrors?.[0]?.reason || "Failed to fetch price");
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
  const base = ZEROX_ENDPOINTS[params.chainId] || ZEROX_ENDPOINTS[1];
  const url = new URL(`${base}/swap/v1/quote`);
  url.searchParams.set("sellToken", params.sellToken);
  url.searchParams.set("buyToken", params.buyToken);
  url.searchParams.set("sellAmount", params.sellAmount);
  url.searchParams.set("takerAddress", params.taker);
  url.searchParams.set("feeRecipient", FEE_RECIPIENT);
  url.searchParams.set("buyTokenPercentageFee", (PLATFORM_FEE_BPS / 10000).toString());
  if (params.slippagePercentage !== undefined) {
    url.searchParams.set("slippagePercentage", params.slippagePercentage.toString());
  }

  const response = await fetch(url.toString(), {
    headers: {
      "0x-api-key": ZEROX_API_KEY,
      "0x-version": "v2",
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ reason: "Unknown error" }));
    throw new Error(error.reason || error.validationErrors?.[0]?.reason || "Failed to fetch quote");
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
