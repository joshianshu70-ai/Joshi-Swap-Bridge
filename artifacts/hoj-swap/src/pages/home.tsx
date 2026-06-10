import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Shield, Zap, Globe } from "lucide-react";

const STATS = [
  { label: "Chains Supported", value: "5+" },
  { label: "DEX Protocols", value: "50+" },
  { label: "Platform Fee", value: "1%" },
  { label: "HOJ Tokens", value: "7" },
];

const FEATURES = [
  {
    icon: <Zap className="text-gold" size={24} />,
    title: "Best-Route Swaps",
    desc: "0x API routes your trades across 50+ DEX protocols to guarantee the best possible price with minimal slippage.",
  },
  {
    icon: <Globe className="text-gold" size={24} />,
    title: "Multi-Chain Bridge",
    desc: "Seamlessly move assets between Ethereum, Base, Shibarium, Cronos, and XRP Ledger with on-chain execution.",
  },
  {
    icon: <Shield className="text-gold" size={24} />,
    title: "Production Security",
    desc: "Reentrancy protection, approval checks, scam detection, RPC failover, and transaction simulation before execution.",
  },
];

export default function HomePage() {
  return (
    <div className="relative z-10 min-h-screen">
      {/* Hero */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/25 bg-gold/5 text-gold/80 text-xs font-medium mb-8">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Live on Ethereum · Base · Shibarium · Cronos
            </div>

            <div className="float-animation inline-block mb-8">
              <img
                src="/joshi-logo.png"
                alt="House of Joshi"
                className="w-24 h-24 mx-auto object-contain"
                style={{ filter: "drop-shadow(0 0 30px rgba(201, 162, 39, 0.5))" }}
              />
            </div>

            <h1 className="font-royal text-5xl sm:text-6xl lg:text-7xl font-black mb-6 leading-tight">
              <span className="text-gold-gradient">House of Joshi</span>
              <br />
              <span className="text-amber-100/80 text-4xl sm:text-5xl lg:text-6xl">Swap</span>
            </h1>

            <p className="text-lg sm:text-xl text-amber-100/50 max-w-2xl mx-auto mb-12 leading-relaxed">
              The official multi-chain decentralized exchange and bridge for the House of Joshi ecosystem.
              Swap tokens and bridge assets across 5 chains with the best routes and lowest fees.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/swap">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-gold px-8 py-4 rounded-xl text-base font-bold font-royal tracking-wide flex items-center gap-2"
                >
                  Start Trading
                  <ArrowRight size={18} />
                </motion.button>
              </Link>
              <Link href="/bridge">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-8 py-4 rounded-xl text-base font-semibold border border-gold/25 text-gold/80 hover:border-gold/50 hover:text-gold transition-all"
                >
                  Bridge Assets
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="px-4 pb-16">
        <div className="max-w-4xl mx-auto">
          <div className="glass-card rounded-2xl p-8 grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i, duration: 0.5 }}
                className="text-center"
              >
                <div className="font-royal text-3xl font-black text-gold-gradient mb-1">{s.value}</div>
                <div className="text-xs text-amber-100/40 uppercase tracking-wider">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-4 pb-20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-royal text-3xl font-bold text-gold-gradient mb-3">Royal DeFi Infrastructure</h2>
            <p className="text-amber-100/40">Built for the House of Joshi community with production-grade security</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 * i, duration: 0.5 }}
                className="glass-card glass-card-hover rounded-2xl p-6"
              >
                <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center mb-4">
                  {f.icon}
                </div>
                <h3 className="font-royal text-lg font-semibold text-amber-100/90 mb-2">{f.title}</h3>
                <p className="text-sm text-amber-100/45 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HOJ Tokens */}
      <section className="px-4 pb-20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-royal text-3xl font-bold text-gold-gradient mb-3">HOJ Token Ecosystem</h2>
            <p className="text-amber-100/40">Native tokens of the House of Joshi community</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              { symbol: "QUEENJOSHI", network: "Base", address: "0x1f2f...aa5" },
              { symbol: "KINGJOSHI", network: "Base", address: "0x8a66...483" },
              { symbol: "OSCAR", network: "Base", address: "0xeBb6...f12" },
              { symbol: "BONE", network: "Ethereum", address: "0x9813...8d9" },
              { symbol: "SHIB", network: "ETH + Base", address: "0x95aD...cE" },
              { symbol: "TREAT", network: "Ethereum", address: "0xfbd5...46b" },
            ].map((t) => (
              <motion.div
                key={t.symbol}
                whileHover={{ scale: 1.02 }}
                className="glass-card glass-card-hover rounded-xl p-4 text-center"
              >
                <img src="/joshi-logo.png" alt={t.symbol} className="w-10 h-10 mx-auto mb-3 object-contain opacity-80" />
                <div className="font-bold text-sm text-amber-100/90">{t.symbol}</div>
                <div className="text-xs text-gold/60 mt-1">{t.network}</div>
                <div className="text-xs text-amber-100/25 font-mono mt-1">{t.address}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-24">
        <div className="max-w-3xl mx-auto">
          <div
            className="glass-card rounded-2xl p-10 text-center"
            style={{ borderColor: "rgba(201, 162, 39, 0.25)" }}
          >
            <img src="/joshi-logo.png" alt="HOJ" className="w-16 h-16 mx-auto mb-6 object-contain opacity-80" />
            <h2 className="font-royal text-3xl font-bold text-gold-gradient mb-4">
              Join the Royal Ecosystem
            </h2>
            <p className="text-amber-100/45 mb-8 max-w-xl mx-auto">
              Connect your wallet and start trading with zero compromises. 
              Real liquidity, real execution, real DeFi.
            </p>
            <Link href="/swap">
              <button className="btn-gold px-10 py-4 rounded-xl font-bold font-royal tracking-wide text-base">
                Launch App
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
