# House of Joshi Swap

A production-ready multi-chain DEX and cross-chain bridge for the House of Joshi community — luxury black/gold glassmorphism design with real wallet connections and live 0x API swaps.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- Required env: `DATABASE_URL` — Postgres connection string (not required for swap/bridge frontend)

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + TailwindCSS + Framer Motion
- Wallet: wagmi v2 + viem + @reown/appkit (WalletConnect Reown)
- Swap: 0x Protocol API
- Bridge: Across Protocol, cBridge, Shibarium Bridge
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Build: Vite (static)

## Where things live

- `artifacts/hoj-swap/` — Frontend React app (Swap, Bridge, Portfolio, all pages)
- `artifacts/hoj-swap/src/lib/constants.ts` — API keys, fee recipient, chain configs
- `artifacts/hoj-swap/src/lib/web3config.ts` — wagmi + Reown AppKit setup
- `artifacts/hoj-swap/src/lib/zerox.ts` — 0x API integration
- `artifacts/hoj-swap/src/lib/tokens.ts` — token list (HOJ tokens + major tokens)
- `artifacts/hoj-swap/src/lib/chains.ts` — chain definitions (Shibarium custom chain)
- `artifacts/hoj-swap/public/joshi-logo.png` — HOJ logo asset
- `artifacts/hoj-swap/vercel.json` — Vercel deployment config with SPA rewrites
- `lib/api-spec/openapi.yaml` — API contract

## Architecture decisions

- Pure frontend DApp — no backend required for swap/bridge functionality
- Reown AppKit (WalletConnect v3) handles wallet modal, mobile deep links, and WalletConnect
- 0x API v1 with `feeRecipient` + `buyTokenPercentageFee` params for 1% automatic platform fee
- Shibarium defined as custom chain (ID 109) since not in wagmi defaults
- vercel.json rewrites all routes to index.html for SPA routing

## Product

- **Swap**: Token swaps on Ethereum, Base, Shibarium, Cronos via 0x Protocol (50+ DEX sources)
- **Bridge**: Cross-chain bridges via Across Protocol, cBridge, Shibarium Bridge
- **Portfolio**: Wallet balances and on-chain explorer links
- **Tokens**: All supported tokens including 7 HOJ ecosystem tokens
- **History**: On-chain transaction history via block explorers
- **About/FAQ/Contact**: Community pages with Discord, X, website links

## User preferences

- Luxury black + royal gold glassmorphism design always
- Cinzel font for headings, Inter for body
- Dark mode always (no light mode toggle)
- No emojis in code output

## Gotchas

- Vercel deployment: set `outputDirectory` to `dist/public` in Vercel project settings, or use the vercel.json provided
- For custom subdomain (swap.thehouseofjoshi.com): add domain in Vercel project settings → Domains
- Mobile wallets: use the wallet app's built-in browser OR the WalletConnect modal — the Reown AppKit handles mobile deep links automatically
- The metadata URL in web3config.ts is set to the production domain — the dev-mode warning about URL mismatch is expected and harmless
- 0x API: Shibarium (chain 109) routing falls back to Ethereum API endpoint — may have limited liquidity

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
- Reown Project ID: stored in `artifacts/hoj-swap/src/lib/constants.ts`
- Fee recipient: `0x6736d2eA9807297F0e56967361B9410854B86a5f` (1% auto-collected on all swaps/bridges)
