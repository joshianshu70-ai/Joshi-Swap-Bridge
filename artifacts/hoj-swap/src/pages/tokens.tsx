import { useState } from "react";
import { useChainId } from "wagmi";
import { motion } from "framer-motion";
import { Search, CheckCircle, ExternalLink, Copy } from "lucide-react";
import { TOKEN_LIST } from "@/lib/tokens";
import { CHAIN_METADATA } from "@/lib/chains";

const CHAINS = [0, 1, 8453, 109, 25]; // 0 = All

export default function TokensPage() {
  const chainId = useChainId();
  const [filter, setFilter] = useState(0);
  const [search, setSearch] = useState("");
  const [copied, setCopied] = useState<string | null>(null);

  const activeChain = filter === 0 ? null : filter;
  const tokens = TOKEN_LIST.filter((t) => {
    if (activeChain && t.chainId !== activeChain) return false;
    if (search) {
      const q = search.toLowerCase();
      return t.symbol.toLowerCase().includes(q) || t.name.toLowerCase().includes(q) || t.address.toLowerCase().includes(q);
    }
    return true;
  });

  function copyAddress(addr: string) {
    navigator.clipboard.writeText(addr);
    setCopied(addr);
    setTimeout(() => setCopied(null), 2000);
  }

  function getExplorerUrl(chainId: number, address: string) {
    const base = chainId === 8453 ? "https://basescan.org" : chainId === 109 ? "https://shibariumscan.io" : chainId === 25 ? "https://cronoscan.com" : "https://etherscan.io";
    return `${base}/token/${address}`;
  }

  return (
    <div className="relative z-10 min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="text-center mb-10">
            <h1 className="font-royal text-3xl font-bold text-gold-gradient mb-2">Supported Tokens</h1>
            <p className="text-white/40 text-sm">All tokens supported on House of Joshi Swap</p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-6">
            {CHAINS.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                  filter === c
                    ? "border-gold/60 bg-gold/10 text-gold"
                    : "border-gold/15 text-white/50 hover:border-gold/30 hover:text-white/80"
                }`}
              >
                {c === 0 ? "All Chains" : CHAIN_METADATA[c]?.name}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative mb-6">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/40" />
            <input
              type="text"
              placeholder="Search tokens by name, symbol, or contract address..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-black/30 border border-gold/20 rounded-xl pl-10 pr-4 py-3 text-sm text-white/90 placeholder-amber-100/30 focus:outline-none focus:border-gold/50"
            />
          </div>

          {/* HOJ Featured */}
          {!search && filter === 0 && (
            <div className="glass-card rounded-2xl p-5 mb-6">
              <div className="text-xs text-gold/50 font-royal uppercase tracking-wider mb-4">HOJ Ecosystem Tokens</div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {[
                  { symbol: "QUEENJOSHI", chain: 8453, address: "0x1f2f727f043e5f92371f853084242a3584c70aa5" },
                  { symbol: "KINGJOSHI", chain: 8453, address: "0x8a668278adb0638df48411dc9971e1ad29516483" },
                  { symbol: "OSCAR", chain: 8453, address: "0xeBb66a88cEdd12bfE3a289df6DFEe377F2963F12" },
                  { symbol: "BONE", chain: 1, address: "0x9813037ee2218799597d83D4a5B6F3b6778218d9" },
                  { symbol: "TREAT", chain: 1, address: "0xfbd5fd3f85e9f4c5e8b40eec9f8b8ab1caaa146b" },
                  { symbol: "SHIB", chain: 1, address: "0x95aD61b0a150d79219dCF64E1E6Cc01f0B64C4cE" },
                ].map((t) => (
                  <div key={t.symbol + t.chain} className="flex items-center gap-2 p-3 rounded-xl bg-gold/5 border border-gold/10 hover:border-gold/25 transition-colors">
                    <div className="w-7 h-7 rounded-full bg-gold/15 border border-gold/20 flex items-center justify-center text-gold font-bold text-xs flex-shrink-0">{t.symbol.slice(0, 2)}</div>
                    <div>
                      <div className="text-xs font-bold text-gold/90">{t.symbol}</div>
                      <div className="text-xs text-white/35">{CHAIN_METADATA[t.chain]?.name}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Token List */}
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="grid grid-cols-12 px-5 py-3 border-b border-gold/10 text-xs text-white/35 font-royal uppercase tracking-wider">
              <div className="col-span-4">Token</div>
              <div className="col-span-2 hidden sm:block">Network</div>
              <div className="col-span-5 hidden md:block">Contract</div>
              <div className="col-span-1 text-right">Links</div>
            </div>

            {tokens.length === 0 ? (
              <div className="text-center py-16 text-white/30 text-sm">No tokens found</div>
            ) : (
              tokens.map((token) => (
                <div
                  key={`${token.chainId}-${token.address}`}
                  className="grid grid-cols-12 px-5 py-4 border-b border-gold/5 last:border-0 hover:bg-gold/3 transition-colors items-center"
                >
                  <div className="col-span-4 sm:col-span-4 flex items-center gap-3">
                    <div className="relative flex-shrink-0">
                      {token.logoURI ? (
                        <img
                          src={token.logoURI}
                          alt={token.symbol}
                          className="w-8 h-8 rounded-full object-cover"
                          onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                        />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-gold/15 flex items-center justify-center text-xs font-bold text-gold">
                          {token.symbol.slice(0, 2)}
                        </div>
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold text-sm text-white/90">{token.symbol}</span>
                        {token.verified && <CheckCircle size={10} className="text-blue-400" />}
                        {token.isNative && <span className="text-xs text-gold/50">Native</span>}
                      </div>
                      <div className="text-xs text-white/35">{token.name}</div>
                    </div>
                  </div>

                  <div className="col-span-2 hidden sm:flex items-center gap-1.5">
                    <span className="text-lg">{CHAIN_METADATA[token.chainId]?.icon}</span>
                    <span className="text-xs text-white/50">{CHAIN_METADATA[token.chainId]?.shortName}</span>
                  </div>

                  <div className="col-span-5 hidden md:flex items-center gap-2">
                    <span className="font-mono text-xs text-white/35">
                      {token.isNative ? "Native Asset" : `${token.address.slice(0, 8)}...${token.address.slice(-6)}`}
                    </span>
                    {!token.isNative && (
                      <button
                        onClick={() => copyAddress(token.address)}
                        className="p-1 rounded text-white/20 hover:text-gold/60 transition-colors"
                      >
                        <Copy size={11} />
                      </button>
                    )}
                  </div>

                  <div className="col-span-8 sm:col-span-6 md:col-span-1 flex items-center justify-end gap-1">
                    {!token.isNative && (
                      <a
                        href={getExplorerUrl(token.chainId, token.address)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg text-white/25 hover:text-gold/60 transition-colors"
                      >
                        <ExternalLink size={13} />
                      </a>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

          <p className="text-center text-xs text-white/25 mt-4">
            Showing {tokens.length} token{tokens.length !== 1 ? "s" : ""}. Custom token import available in the Swap interface.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
