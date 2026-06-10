import { useAccount, useBalance, useChainId } from "wagmi";
import { useAppKit } from "@reown/appkit/react";
import { motion } from "framer-motion";
import { Wallet, TrendingUp, ExternalLink } from "lucide-react";
import { CHAIN_METADATA } from "@/lib/chains";
import { TOKEN_LIST, NATIVE_TOKEN_ADDRESS } from "@/lib/tokens";
import { useEffect, useState } from "react";

export default function PortfolioPage() {
  const { address, isConnected } = useAccount();
  const { open } = useAppKit();
  const chainId = useChainId();
  const { data: balance } = useBalance({ address });
  const [prices, setPrices] = useState<Record<string, number>>({});

  useEffect(() => {
    async function fetchPrices() {
      try {
        const res = await fetch(
          "https://api.coingecko.com/api/v3/simple/price?ids=ethereum,shiba-inu,bone-shibaswap,cronos&vs_currencies=usd"
        );
        const data = await res.json();
        setPrices({
          ETH: data.ethereum?.usd || 0,
          SHIB: data["shiba-inu"]?.usd || 0,
          BONE: data["bone-shibaswap"]?.usd || 0,
          CRO: data.cronos?.usd || 0,
        });
      } catch { /* ignore */ }
    }
    fetchPrices();
  }, []);

  const explorerUrl =
    chainId === 8453
      ? `https://basescan.org/address/${address}`
      : chainId === 109
      ? `https://shibariumscan.io/address/${address}`
      : chainId === 25
      ? `https://cronoscan.com/address/${address}`
      : `https://etherscan.io/address/${address}`;

  const nativePrice = prices[balance?.symbol || "ETH"] || 0;
  const nativeValue = balance ? parseFloat(balance.formatted) * nativePrice : 0;

  return (
    <div className="relative z-10 min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="text-center mb-8">
            <h1 className="font-royal text-3xl font-bold text-gold-gradient mb-2">Portfolio</h1>
            <p className="text-amber-100/40 text-sm">Your on-chain balances and transaction history</p>
          </div>

          {!isConnected ? (
            <div className="glass-card rounded-2xl p-12 text-center">
              <Wallet size={48} className="text-gold/30 mx-auto mb-4" />
              <h2 className="font-royal text-xl text-amber-100/60 mb-2">No wallet connected</h2>
              <p className="text-amber-100/35 text-sm mb-6">Connect your wallet to view your portfolio</p>
              <button onClick={() => open()} className="btn-gold px-8 py-3 rounded-xl font-bold font-royal">
                Connect Wallet
              </button>
            </div>
          ) : (
            <>
              {/* Overview */}
              <div className="glass-card rounded-2xl p-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-royal text-lg text-gold/80">Wallet Overview</h2>
                  {address && (
                    <a
                      href={explorerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs text-amber-100/40 hover:text-gold transition-colors"
                    >
                      View on Explorer <ExternalLink size={12} />
                    </a>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-black/30 rounded-xl p-4 border border-gold/10">
                    <div className="text-xs text-amber-100/40 mb-2 uppercase tracking-wider">Address</div>
                    <div className="font-mono text-sm text-amber-100/80 break-all">{address}</div>
                  </div>
                  <div className="bg-black/30 rounded-xl p-4 border border-gold/10">
                    <div className="text-xs text-amber-100/40 mb-2 uppercase tracking-wider">Network</div>
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{CHAIN_METADATA[chainId]?.icon}</span>
                      <span className="font-semibold text-amber-100/90">{CHAIN_METADATA[chainId]?.name}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Balance */}
              <div className="glass-card rounded-2xl p-6 mb-6">
                <h2 className="font-royal text-lg text-gold/80 mb-4">Native Balance</h2>
                {balance ? (
                  <div className="flex items-center justify-between p-4 bg-black/20 rounded-xl border border-gold/10">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                        <span className="font-bold text-gold text-xs">{balance.symbol}</span>
                      </div>
                      <div>
                        <div className="font-semibold text-amber-100/90">{balance.symbol}</div>
                        <div className="text-xs text-amber-100/40">{CHAIN_METADATA[chainId]?.name}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-amber-100/90">{parseFloat(balance.formatted).toFixed(6)}</div>
                      {nativePrice > 0 && (
                        <div className="text-xs text-gold/60">${nativeValue.toFixed(2)}</div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-center py-6 text-amber-100/30 text-sm">Loading balance...</div>
                )}
              </div>

              {/* HOJ Tokens */}
              <div className="glass-card rounded-2xl p-6 mb-6">
                <h2 className="font-royal text-lg text-gold/80 mb-4">HOJ Ecosystem Tokens</h2>
                <div className="space-y-2">
                  {TOKEN_LIST.filter((t) => t.chainId === chainId && !t.isNative).map((token) => (
                    <div key={token.address} className="flex items-center justify-between p-3.5 bg-black/20 rounded-xl border border-gold/8 hover:border-gold/20 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          {token.logoURI ? (
                            <img src={token.logoURI} alt={token.symbol} className="w-9 h-9 rounded-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                          ) : (
                            <div className="w-9 h-9 rounded-full bg-gold/15 flex items-center justify-center text-xs font-bold text-gold">
                              {token.symbol.slice(0, 2)}
                            </div>
                          )}
                        </div>
                        <div>
                          <div className="font-semibold text-sm text-amber-100/90">{token.symbol}</div>
                          <div className="text-xs text-amber-100/35 font-mono">
                            {token.address.slice(0, 8)}...{token.address.slice(-6)}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <a
                          href={`https://${chainId === 8453 ? "basescan.org" : chainId === 109 ? "shibariumscan.io" : "etherscan.io"}/token/${token.address}?a=${address}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-amber-100/30 hover:text-gold/60 transition-colors"
                        >
                          <ExternalLink size={12} />
                        </a>
                      </div>
                    </div>
                  ))}
                  {TOKEN_LIST.filter((t) => t.chainId === chainId && !t.isNative).length === 0 && (
                    <div className="text-center py-6 text-amber-100/30 text-sm">No tokens found for this network</div>
                  )}
                </div>
              </div>

              {/* Tip */}
              <div className="flex items-center gap-3 p-4 rounded-xl bg-gold/5 border border-gold/15 text-sm text-amber-100/50">
                <TrendingUp size={16} className="text-gold/60 flex-shrink-0" />
                <span>Token balances are fetched directly from the blockchain. Use your explorer link above for full transaction history.</span>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}
