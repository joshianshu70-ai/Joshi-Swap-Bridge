import { useState } from "react";
import { useAccount, useChainId, useSwitchChain } from "wagmi";
import { motion } from "framer-motion";
import { Settings2, ChevronRight } from "lucide-react";
import { CHAIN_METADATA, SUPPORTED_CHAINS } from "@/lib/chains";

export default function SettingsPage() {
  const { isConnected } = useAccount();
  const chainId = useChainId();
  const { switchChain } = useSwitchChain();
  const [slippage, setSlippage] = useState(0.5);
  const [deadline, setDeadline] = useState(20);
  const [expertMode, setExpertMode] = useState(false);
  const [autoSwitch, setAutoSwitch] = useState(true);
  const [currency, setCurrency] = useState("USD");

  return (
    <div className="relative z-10 min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center">
              <Settings2 size={20} className="text-gold" />
            </div>
            <div>
              <h1 className="font-royal text-2xl font-bold text-gold-gradient">Settings</h1>
              <p className="text-xs text-amber-100/40">Customize your trading experience</p>
            </div>
          </div>

          <div className="space-y-4">
            {/* Transaction */}
            <div className="glass-card rounded-2xl p-6">
              <h2 className="font-royal text-sm text-gold/70 uppercase tracking-wider mb-4">Transaction</h2>

              <div className="space-y-4">
                {/* Slippage */}
                <div className="flex items-center justify-between py-3 border-b border-gold/8">
                  <div>
                    <div className="text-sm font-medium text-amber-100/80">Slippage Tolerance</div>
                    <div className="text-xs text-amber-100/35 mt-0.5">Max price difference you accept</div>
                  </div>
                  <div className="flex items-center gap-2">
                    {[0.1, 0.5, 1.0].map((s) => (
                      <button
                        key={s}
                        onClick={() => setSlippage(s)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-all ${
                          slippage === s ? "border-gold/60 bg-gold/10 text-gold" : "border-gold/15 text-amber-100/50 hover:border-gold/30"
                        }`}
                      >
                        {s}%
                      </button>
                    ))}
                  </div>
                </div>

                {/* Deadline */}
                <div className="flex items-center justify-between py-3 border-b border-gold/8">
                  <div>
                    <div className="text-sm font-medium text-amber-100/80">Transaction Deadline</div>
                    <div className="text-xs text-amber-100/35 mt-0.5">Minutes until tx reverts</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={deadline}
                      onChange={(e) => setDeadline(parseInt(e.target.value) || 20)}
                      className="w-16 text-right bg-black/30 border border-gold/15 rounded-lg px-2 py-1 text-sm text-amber-100/80 focus:outline-none focus:border-gold/40"
                      min="1"
                      max="120"
                    />
                    <span className="text-xs text-amber-100/40">min</span>
                  </div>
                </div>

                {/* Expert Mode */}
                <div className="flex items-center justify-between py-3">
                  <div>
                    <div className="text-sm font-medium text-amber-100/80">Expert Mode</div>
                    <div className="text-xs text-amber-100/35 mt-0.5">Allows high slippage trades</div>
                  </div>
                  <button
                    onClick={() => setExpertMode((e) => !e)}
                    className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${expertMode ? "bg-gold" : "bg-amber-100/10"}`}
                  >
                    <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-black transition-all duration-200 ${expertMode ? "left-5.5" : "left-0.5"}`} style={{ left: expertMode ? "22px" : "2px" }} />
                  </button>
                </div>
              </div>
            </div>

            {/* Network */}
            <div className="glass-card rounded-2xl p-6">
              <h2 className="font-royal text-sm text-gold/70 uppercase tracking-wider mb-4">Network</h2>

              <div className="space-y-2">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-sm font-medium text-amber-100/80">Auto Network Switch</div>
                  <button
                    onClick={() => setAutoSwitch((s) => !s)}
                    className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${autoSwitch ? "bg-gold" : "bg-amber-100/10"}`}
                  >
                    <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-black transition-all duration-200`} style={{ left: autoSwitch ? "22px" : "2px" }} />
                  </button>
                </div>

                <div className="text-xs text-amber-100/35 mb-3">Switch network manually</div>
                <div className="grid grid-cols-2 gap-2">
                  {SUPPORTED_CHAINS.map((chain) => (
                    <button
                      key={chain.id}
                      onClick={() => isConnected && switchChain({ chainId: chain.id })}
                      disabled={!isConnected}
                      className={`flex items-center gap-2 p-3 rounded-xl border transition-all text-left ${
                        chainId === chain.id
                          ? "border-gold/50 bg-gold/10 text-amber-100/90"
                          : "border-gold/10 text-amber-100/50 hover:border-gold/25 hover:text-amber-100/70 disabled:opacity-40 disabled:cursor-not-allowed"
                      }`}
                    >
                      <span className="text-lg">{CHAIN_METADATA[chain.id]?.icon}</span>
                      <div>
                        <div className="text-xs font-medium">{CHAIN_METADATA[chain.id]?.name}</div>
                        <div className="text-xs opacity-50">ID: {chain.id}</div>
                      </div>
                      {chainId === chain.id && (
                        <div className="ml-auto w-2 h-2 rounded-full bg-green-400" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Display */}
            <div className="glass-card rounded-2xl p-6">
              <h2 className="font-royal text-sm text-gold/70 uppercase tracking-wider mb-4">Display</h2>

              <div className="space-y-3">
                <div className="flex items-center justify-between py-2">
                  <div className="text-sm font-medium text-amber-100/80">Theme</div>
                  <div className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-black/30 border border-gold/15 text-xs text-gold/60">
                    Dark Mode Always
                  </div>
                </div>

                <div className="flex items-center justify-between py-2">
                  <div className="text-sm font-medium text-amber-100/80">Currency</div>
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className="bg-black/30 border border-gold/15 rounded-lg px-3 py-1.5 text-sm text-amber-100/70 focus:outline-none focus:border-gold/40"
                  >
                    <option value="USD">USD $</option>
                    <option value="EUR">EUR €</option>
                    <option value="GBP">GBP £</option>
                    <option value="ETH">ETH ⟠</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Fee Info */}
            <div className="p-4 rounded-xl bg-gold/5 border border-gold/15 text-xs text-amber-100/40 leading-relaxed">
              <strong className="text-gold/60">Platform Fee:</strong> 1% is automatically deducted from all swaps and bridges 
              and sent to the HOJ treasury. The fee address can be updated by HOJ admins.
              Current treasury: <code className="text-gold/50">0x6736d2eA9807297F0e56967361B9410854B86a5f</code>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
