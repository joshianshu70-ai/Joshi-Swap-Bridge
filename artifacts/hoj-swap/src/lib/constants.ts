export const REOWN_PROJECT_ID = "804fd92cee82146454ccc0a3c75a55f4";
export const ZEROX_API_KEY = "52442651-eebd-4090-9b2f-17607e1376d8";
export const FEE_RECIPIENT = "0x6736d2eA9807297F0e56967361B9410854B86a5f";
export const PLATFORM_FEE_BPS = 100; // 1% = 100 bps

// Virtual chain ID for XRP Ledger (non-EVM — used only for bridge UI routing)
export const XRP_CHAIN_ID = 1440;

export const HOJ_TOKENS = {
  QUEENJOSHI: {
    address: "0x1f2f727f043e5f92371f853084242a3584c70aa5",
    symbol: "QUEENJOSHI", name: "Queen Joshi", decimals: 18, chainId: 8453, logoURI: "/joshi-logo.png",
  },
  KINGJOSHI: {
    address: "0x8a668278adb0638df48411dc9971e1ad29516483",
    symbol: "KINGJOSHI", name: "King Joshi", decimals: 18, chainId: 8453, logoURI: "/joshi-logo.png",
  },
  SHIB_BASE: {
    address: "0xFCa95aeb5bF44aE355806A5ad14659c940dC6BF7",
    symbol: "SHIB", name: "Shiba Inu (Base)", decimals: 18, chainId: 8453,
    logoURI: "https://assets.coingecko.com/coins/images/11939/small/shiba.png",
  },
  SHIB_ETH: {
    address: "0x95aD61b0a150d79219dCF64E1E6Cc01f0B64C4cE",
    symbol: "SHIB", name: "Shiba Inu", decimals: 18, chainId: 1,
    logoURI: "https://assets.coingecko.com/coins/images/11939/small/shiba.png",
  },
  BONE: {
    address: "0x9813037ee2218799597d83D4a5B6F3b6778218d9",
    symbol: "BONE", name: "Bone ShibaSwap", decimals: 18, chainId: 1,
    logoURI: "https://assets.coingecko.com/coins/images/16916/small/bone_icon.png",
  },
  TREAT: {
    address: "0xfbd5fd3f85e9f4c5e8b40eec9f8b8ab1caaa146b",
    symbol: "TREAT", name: "TREAT", decimals: 18, chainId: 1, logoURI: "/joshi-logo.png",
  },
  OSCAR: {
    address: "0xeBb66a88cEdd12bfE3a289df6DFEe377F2963F12",
    symbol: "OSCAR", name: "Oscar", decimals: 9, chainId: 8453, logoURI: "/joshi-logo.png",
  },
};

export const BRIDGE_ROUTES = [
  // ── Ethereum ↔ Base ──────────────────────────────────────
  { from: 1,    to: 8453, label: "Ethereum → Base",      provider: "Across Protocol" },
  { from: 8453, to: 1,    label: "Base → Ethereum",      provider: "Across Protocol" },
  // ── Ethereum ↔ Cronos ────────────────────────────────────
  { from: 1,    to: 25,   label: "Ethereum → Cronos",    provider: "cBridge" },
  { from: 25,   to: 1,    label: "Cronos → Ethereum",    provider: "cBridge" },
  // ── Base ↔ Cronos ─────────────────────────────────────────
  { from: 8453, to: 25,   label: "Base → Cronos",        provider: "cBridge" },
  { from: 25,   to: 8453, label: "Cronos → Base",        provider: "cBridge" },
  // ── Ethereum ↔ Shibarium ─────────────────────────────────
  { from: 1,    to: 109,  label: "Ethereum → Shibarium", provider: "Shibarium Bridge" },
  { from: 109,  to: 1,    label: "Shibarium → Ethereum", provider: "Shibarium Bridge" },
  // ── Base ↔ Shibarium ─────────────────────────────────────
  { from: 8453, to: 109,  label: "Base → Shibarium",     provider: "Shibarium Bridge" },
  { from: 109,  to: 8453, label: "Shibarium → Base",     provider: "Shibarium Bridge" },
  // ── XRP Ledger ↔ Ethereum ────────────────────────────────
  { from: 1,    to: 1440, label: "Ethereum → XRP Ledger", provider: "Wanchain Bridge" },
  { from: 1440, to: 1,    label: "XRP Ledger → Ethereum", provider: "Wanchain Bridge" },
  // ── XRP Ledger ↔ Base ────────────────────────────────────
  { from: 8453, to: 1440, label: "Base → XRP Ledger",     provider: "Wanchain Bridge" },
  { from: 1440, to: 8453, label: "XRP Ledger → Base",     provider: "Wanchain Bridge" },
  // ── XRP Ledger ↔ Cronos ──────────────────────────────────
  { from: 25,   to: 1440, label: "Cronos → XRP Ledger",   provider: "Allbridge" },
  { from: 1440, to: 25,   label: "XRP Ledger → Cronos",   provider: "Allbridge" },
];

export const BRIDGE_PROVIDERS: Record<string, { url: string; estimatedTime: string; description: string }> = {
  "Across Protocol":  { url: "https://across.to",                 estimatedTime: "~2 min",  description: "Fast optimistic bridge for EVM chains" },
  "cBridge":          { url: "https://cbridge.celer.network",      estimatedTime: "~5 min",  description: "Celer network's multi-chain bridge" },
  "Shibarium Bridge": { url: "https://bridge.shibariumtech.com",   estimatedTime: "~15 min", description: "Official Shibarium ↔ Ethereum bridge" },
  "Wanchain Bridge":  { url: "https://bridge.wanchain.org",        estimatedTime: "~10 min", description: "Cross-chain bridge supporting XRP Ledger" },
  "Allbridge":        { url: "https://app.allbridge.io",           estimatedTime: "~8 min",  description: "Multi-chain bridge including XRP Ledger" },
};
