import { useState, useMemo } from "react";
import { Search, X, CheckCircle, AlertTriangle } from "lucide-react";
import { TOKEN_LIST, NATIVE_TOKEN_ADDRESS, type Token } from "@/lib/tokens";
import { motion, AnimatePresence } from "framer-motion";

interface TokenSelectorProps {
  chainId: number;
  selected: Token | null;
  onSelect: (token: Token) => void;
  onClose: () => void;
}

export default function TokenSelector({ chainId, selected, onSelect, onClose }: TokenSelectorProps) {
  const [search, setSearch] = useState("");
  const [customAddress, setCustomAddress] = useState("");

  const tokens = useMemo(() => {
    const list = TOKEN_LIST.filter((t) => t.chainId === chainId);
    if (!search) return list;
    const q = search.toLowerCase();
    return list.filter(
      (t) =>
        t.symbol.toLowerCase().includes(q) ||
        t.name.toLowerCase().includes(q) ||
        t.address.toLowerCase().includes(q)
    );
  }, [chainId, search]);

  const isAddress = /^0x[0-9a-fA-F]{40}$/.test(search);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
      <motion.div
        initial={{ scale: 0.95, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 20 }}
        className="relative glass-card rounded-2xl w-full max-w-md max-h-[80vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-gold/10">
          <h3 className="font-royal text-gold font-semibold">Select Token</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg text-gold/40 hover:text-gold transition-colors">
            <X size={18} />
          </button>
        </div>

        {/* Search */}
        <div className="p-4 border-b border-gold/10">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gold/40" />
            <input
              type="text"
              placeholder="Search name, symbol, or paste address"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-black/30 border border-gold/20 rounded-xl pl-9 pr-4 py-2.5 text-sm text-amber-100/90 placeholder-amber-100/30 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20"
              autoFocus
            />
          </div>
          {isAddress && (
            <div className="mt-2 flex items-center gap-2 text-xs text-amber-400/60">
              <AlertTriangle size={12} />
              <span>Contract address detected — verify before trading</span>
            </div>
          )}
        </div>

        {/* Popular tokens */}
        <div className="px-4 py-3 border-b border-gold/10">
          <div className="text-xs text-gold/40 mb-2 uppercase tracking-wider font-royal">Popular</div>
          <div className="flex flex-wrap gap-2">
            {TOKEN_LIST.filter((t) => t.chainId === chainId && t.verified).slice(0, 5).map((t) => (
              <button
                key={t.address}
                onClick={() => { onSelect(t); onClose(); }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                  selected?.address === t.address
                    ? "border-gold/60 bg-gold/10 text-gold"
                    : "border-gold/15 text-amber-100/60 hover:border-gold/30 hover:text-amber-100/80"
                }`}
              >
                {t.logoURI && (
                  <img
                    src={t.logoURI}
                    alt={t.symbol}
                    className="w-4 h-4 rounded-full object-cover"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                  />
                )}
                {t.symbol}
              </button>
            ))}
          </div>
        </div>

        {/* Token list */}
        <div className="flex-1 overflow-y-auto">
          {tokens.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="text-4xl mb-3">🔍</div>
              <div className="text-amber-100/40 text-sm">No tokens found</div>
              {isAddress && (
                <div className="mt-2 text-xs text-amber-400/50">
                  You can add custom tokens by their contract address
                </div>
              )}
            </div>
          ) : (
            tokens.map((token) => (
              <button
                key={token.address}
                onClick={() => { onSelect(token); onClose(); }}
                className={`w-full flex items-center gap-3 px-5 py-3.5 hover:bg-gold/5 transition-colors border-b border-gold/5 last:border-0 ${
                  selected?.address === token.address ? "bg-gold/8" : ""
                }`}
              >
                <div className="relative flex-shrink-0">
                  {token.logoURI ? (
                    <img
                      src={token.logoURI}
                      alt={token.symbol}
                      className="w-9 h-9 rounded-full object-cover"
                      onError={(e) => {
                        const el = e.target as HTMLImageElement;
                        el.style.display = "none";
                        el.nextElementSibling?.classList.remove("hidden");
                      }}
                    />
                  ) : null}
                  <div className={`w-9 h-9 rounded-full bg-gold/20 flex items-center justify-center text-xs font-bold text-gold ${token.logoURI ? "hidden" : ""}`}>
                    {token.symbol.slice(0, 2)}
                  </div>
                </div>
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-amber-100/90 text-sm">{token.symbol}</span>
                    {token.verified && (
                      <CheckCircle size={12} className="text-blue-400" />
                    )}
                    {token.isNative && (
                      <span className="text-xs px-1.5 py-0.5 rounded bg-gold/10 text-gold/70">Native</span>
                    )}
                  </div>
                  <div className="text-xs text-amber-100/40">{token.name}</div>
                </div>
                {token.address !== NATIVE_TOKEN_ADDRESS && (
                  <div className="text-xs text-amber-100/20 font-mono hidden sm:block">
                    {token.address.slice(0, 6)}...{token.address.slice(-4)}
                  </div>
                )}
              </button>
            ))
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
