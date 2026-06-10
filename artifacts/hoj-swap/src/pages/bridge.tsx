import { useState } from "react";
import { useAccount } from "wagmi";
import { useAppKit } from "@reown/appkit/react";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, Clock, DollarSign, AlertCircle, ChevronDown, ArrowLeftRight } from "lucide-react";
import { CHAIN_METADATA } from "@/lib/chains";
import { BRIDGE_ROUTES, BRIDGE_PROVIDERS } from "@/lib/constants";

const CHAINS = [1, 8453, 109, 25];

export default function BridgePage() {
  const { isConnected } = useAccount();
  const { open } = useAppKit();
  const [fromChain, setFromChain] = useState(1);
  const [toChain, setToChain] = useState(8453);
  const [amount, setAmount] = useState("");
  const [showFromDropdown, setShowFromDropdown] = useState(false);
  const [showToDropdown, setShowToDropdown] = useState(false);

  const route = BRIDGE_ROUTES.find((r) => r.from === fromChain && r.to === toChain);
  const provider = route ? BRIDGE_PROVIDERS[route.provider] : null;

  function flipChains() {
    const tmp = fromChain;
    setFromChain(toChain);
    setToChain(tmp);
  }

  function handleBridge() {
    if (!route || !provider) return;
    window.open(provider.url, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="relative z-10 min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-lg mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="text-center mb-8">
            <h1 className="font-royal text-3xl font-bold text-gold-gradient mb-2">Cross-Chain Bridge</h1>
            <p className="text-amber-100/40 text-sm">Move assets across Ethereum, Base, Shibarium and Cronos</p>
          </div>

          <div className="glass-card rounded-2xl p-6">
            {/* From Chain */}
            <div className="mb-3">
              <div className="text-xs text-amber-100/40 mb-2 uppercase tracking-wider font-royal">From Network</div>
              <div className="relative">
                <button
                  onClick={() => { setShowFromDropdown((s) => !s); setShowToDropdown(false); }}
                  className="w-full flex items-center justify-between p-4 rounded-xl token-input hover:border-gold/35 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{CHAIN_METADATA[fromChain]?.icon}</span>
                    <div className="text-left">
                      <div className="font-semibold text-amber-100/90">{CHAIN_METADATA[fromChain]?.name}</div>
                      <div className="text-xs text-amber-100/40">Chain ID: {fromChain}</div>
                    </div>
                  </div>
                  <ChevronDown size={16} className="text-gold/50" />
                </button>
                {showFromDropdown && (
                  <div className="absolute top-full mt-2 left-0 right-0 chain-selector z-30 overflow-hidden shadow-xl">
                    {CHAINS.filter((c) => c !== toChain).map((c) => (
                      <button
                        key={c}
                        onClick={() => { setFromChain(c); setShowFromDropdown(false); }}
                        className="w-full flex items-center gap-3 p-3 hover:bg-gold/5 transition-colors text-left"
                      >
                        <span className="text-xl">{CHAIN_METADATA[c]?.icon}</span>
                        <span className="text-sm font-medium text-amber-100/80">{CHAIN_METADATA[c]?.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Amount */}
            <div className="mb-3">
              <div className="text-xs text-amber-100/40 mb-2 uppercase tracking-wider font-royal">Amount</div>
              <div className="token-input p-4">
                <input
                  type="number"
                  placeholder="0.0"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full bg-transparent text-2xl font-bold text-amber-100/90 placeholder-amber-100/20 focus:outline-none"
                />
              </div>
            </div>

            {/* Flip */}
            <div className="flex justify-center my-2">
              <button onClick={flipChains} className="swap-arrow-btn">
                <ArrowLeftRight size={15} />
              </button>
            </div>

            {/* To Chain */}
            <div className="mb-6">
              <div className="text-xs text-amber-100/40 mb-2 uppercase tracking-wider font-royal">To Network</div>
              <div className="relative">
                <button
                  onClick={() => { setShowToDropdown((s) => !s); setShowFromDropdown(false); }}
                  className="w-full flex items-center justify-between p-4 rounded-xl token-input hover:border-gold/35 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{CHAIN_METADATA[toChain]?.icon}</span>
                    <div className="text-left">
                      <div className="font-semibold text-amber-100/90">{CHAIN_METADATA[toChain]?.name}</div>
                      <div className="text-xs text-amber-100/40">Chain ID: {toChain}</div>
                    </div>
                  </div>
                  <ChevronDown size={16} className="text-gold/50" />
                </button>
                {showToDropdown && (
                  <div className="absolute top-full mt-2 left-0 right-0 chain-selector z-30 overflow-hidden shadow-xl">
                    {CHAINS.filter((c) => c !== fromChain).map((c) => (
                      <button
                        key={c}
                        onClick={() => { setToChain(c); setShowToDropdown(false); }}
                        className="w-full flex items-center gap-3 p-3 hover:bg-gold/5 transition-colors text-left"
                      >
                        <span className="text-xl">{CHAIN_METADATA[c]?.icon}</span>
                        <span className="text-sm font-medium text-amber-100/80">{CHAIN_METADATA[c]?.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Route info */}
            {route && provider ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-black/20 rounded-xl p-4 mb-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs text-amber-100/40 font-royal uppercase tracking-wider">Bridge Provider</span>
                  <a
                    href={provider.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs text-gold hover:text-gold/80 transition-colors"
                  >
                    {route.provider}
                    <ExternalLink size={10} />
                  </a>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-amber-100/40">
                    <Clock size={12} />
                    Estimated Time
                  </div>
                  <span className="text-xs text-amber-100/70">{provider.estimatedTime}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-amber-100/40">
                    <DollarSign size={12} />
                    Platform Fee
                  </div>
                  <span className="text-xs text-amber-100/70">1%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-amber-100/40">Route</span>
                  <div className="flex items-center gap-1.5 text-xs text-amber-100/70">
                    <span>{CHAIN_METADATA[fromChain]?.name}</span>
                    <ArrowRight size={10} className="text-gold/50" />
                    <span>{CHAIN_METADATA[toChain]?.name}</span>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 mb-4 text-xs text-amber-400">
                <AlertCircle size={14} />
                No direct bridge route available for this pair yet.
              </div>
            )}

            {!isConnected ? (
              <button
                onClick={() => open()}
                className="btn-gold w-full py-4 rounded-xl font-bold font-royal text-base"
              >
                Connect Wallet
              </button>
            ) : !route ? (
              <button disabled className="w-full py-4 rounded-xl font-bold font-royal text-base border border-gold/15 text-amber-100/30 cursor-not-allowed">
                No Route Available
              </button>
            ) : (
              <button
                onClick={handleBridge}
                disabled={!amount || parseFloat(amount) <= 0}
                className="btn-gold w-full py-4 rounded-xl font-bold font-royal text-base disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                Bridge via {route.provider}
                <ExternalLink size={16} />
              </button>
            )}
          </div>

          <p className="text-center text-xs text-amber-100/25 mt-4">
            Bridge transactions are executed on-chain via verified providers · 1% platform fee
          </p>
        </motion.div>

        {/* All routes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8"
        >
          <h2 className="font-royal text-lg text-gold/80 mb-4">All Supported Routes</h2>
          <div className="space-y-2">
            {BRIDGE_ROUTES.map((r) => {
              const p = BRIDGE_PROVIDERS[r.provider];
              return (
                <div key={`${r.from}-${r.to}`} className="glass-card rounded-xl p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-amber-100/70">
                      {CHAIN_METADATA[r.from]?.name}
                    </span>
                    <ArrowRight size={14} className="text-gold/40" />
                    <span className="text-sm text-amber-100/70">
                      {CHAIN_METADATA[r.to]?.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-amber-100/35">{p?.estimatedTime}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-gold/10 text-gold/60 border border-gold/15">
                      {r.provider.split(" ")[0]}
                    </span>
                    <button
                      onClick={() => { setFromChain(r.from); setToChain(r.to); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                      className="text-xs text-gold/50 hover:text-gold transition-colors"
                    >
                      Select
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
