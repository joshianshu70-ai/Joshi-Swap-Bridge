import { useAccount, useChainId } from "wagmi";
import { useAppKit } from "@reown/appkit/react";
import { motion } from "framer-motion";
import { Clock, ExternalLink, Wallet } from "lucide-react";
import { CHAIN_METADATA } from "@/lib/chains";

export default function HistoryPage() {
  const { address, isConnected } = useAccount();
  const { open } = useAppKit();
  const chainId = useChainId();

  const explorerBase =
    chainId === 8453 ? "https://basescan.org" :
    chainId === 109 ? "https://shibariumscan.io" :
    chainId === 25 ? "https://cronoscan.com" :
    "https://etherscan.io";

  return (
    <div className="relative z-10 min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="text-center mb-8">
            <h1 className="font-royal text-3xl font-bold text-gold-gradient mb-2">Transaction History</h1>
            <p className="text-amber-100/40 text-sm">Your on-chain swap and bridge activity</p>
          </div>

          {!isConnected ? (
            <div className="glass-card rounded-2xl p-12 text-center">
              <Wallet size={48} className="text-gold/30 mx-auto mb-4" />
              <h2 className="font-royal text-xl text-amber-100/60 mb-2">No wallet connected</h2>
              <p className="text-amber-100/35 text-sm mb-6">Connect your wallet to view your transaction history</p>
              <button onClick={() => open()} className="btn-gold px-8 py-3 rounded-xl font-bold font-royal">
                Connect Wallet
              </button>
            </div>
          ) : (
            <>
              {/* Current tx link */}
              <div className="glass-card rounded-2xl p-5 mb-6 flex items-center justify-between">
                <div>
                  <div className="text-xs text-gold/50 uppercase tracking-wider font-royal mb-1">Your Address</div>
                  <div className="font-mono text-sm text-amber-100/80">{address?.slice(0, 10)}...{address?.slice(-8)}</div>
                  <div className="text-xs text-amber-100/35 mt-0.5">{CHAIN_METADATA[chainId]?.name}</div>
                </div>
                <a
                  href={`${explorerBase}/address/${address}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 btn-gold px-4 py-2 rounded-lg text-sm font-semibold"
                >
                  View on Explorer
                  <ExternalLink size={14} />
                </a>
              </div>

              {/* Explanation */}
              <div className="glass-card rounded-2xl p-6 text-center">
                <Clock size={40} className="text-gold/25 mx-auto mb-4" />
                <h2 className="font-royal text-lg text-amber-100/60 mb-2">Transaction History</h2>
                <p className="text-amber-100/35 text-sm max-w-md mx-auto leading-relaxed mb-5">
                  Your full transaction history — including all swaps, bridges, approvals, and transfers — 
                  is available on-chain and can be viewed on the block explorer for your current network.
                </p>
                <a
                  href={`${explorerBase}/address/${address}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 btn-gold px-6 py-2.5 rounded-xl font-semibold font-royal text-sm"
                >
                  Open {CHAIN_METADATA[chainId]?.name} Explorer
                  <ExternalLink size={14} />
                </a>
              </div>

              {/* Explorer links for all chains */}
              <div className="mt-6">
                <h2 className="font-royal text-base text-gold/60 mb-3">View on All Networks</h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { chainId: 1, name: "Ethereum", url: "https://etherscan.io", icon: "⟠" },
                    { chainId: 8453, name: "Base", url: "https://basescan.org", icon: "🔵" },
                    { chainId: 109, name: "Shibarium", url: "https://shibariumscan.io", icon: "🐕" },
                    { chainId: 25, name: "Cronos", url: "https://cronoscan.com", icon: "🪙" },
                  ].map((c) => (
                    <a
                      key={c.chainId}
                      href={`${c.url}/address/${address}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass-card glass-card-hover rounded-xl p-4 text-center group"
                    >
                      <div className="text-2xl mb-2">{c.icon}</div>
                      <div className="text-xs font-medium text-amber-100/60 group-hover:text-amber-100/90 transition-colors">{c.name}</div>
                    </a>
                  ))}
                </div>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}
