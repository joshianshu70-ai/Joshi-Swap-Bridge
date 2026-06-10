---
name: HOJ Swap Web3 Setup
description: Key decisions for the House of Joshi Swap DApp — wagmi, Reown, 0x API, Shibarium custom chain
---

**Why:** Non-obvious choices that would be hard to rediscover from code alone.

**Key decisions:**

1. Reown AppKit (WalletConnect v3) handles mobile wallet deep links automatically — the metadata URL mismatch warning in dev (between swap.thehouseofjoshi.com and localhost) is expected and harmless. Do not change the metadata URL to fix it.

2. Shibarium (chain ID 109) is a custom chain not in wagmi defaults — defined in `lib/chains.ts` as a custom chain object. Must be passed to both WagmiAdapter and createAppKit.

3. 0x API fee collection: use `feeRecipient` + `buyTokenPercentageFee=0.01` params in the price/quote URL — the fee is automatically deducted during swap execution, no extra contract interaction needed.

4. For Vercel deployment to swap.thehouseofjoshi.com: set outputDirectory to `dist/public` in Vercel project settings. The vercel.json SPA rewrite handles client-side routing.

**How to apply:** When modifying Web3 config or adding chains, always check that the chain is passed to both adapters. When adding new swap routes, pass fee params to every 0x API call.
