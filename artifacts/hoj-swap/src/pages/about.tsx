import { motion } from "framer-motion";
import { Shield, Zap, Globe, Users, Cpu, Star } from "lucide-react";

const PILLARS = [
  { icon: <Shield className="text-gold" size={22} />, title: "Security First", desc: "Reentrancy protection, approval revocation, scam detection, and transaction simulation before every execution." },
  { icon: <Zap className="text-gold" size={22} />, title: "Best-Route Engine", desc: "0x Protocol routes trades across 50+ DEX liquidity sources to guarantee optimal pricing with minimal slippage." },
  { icon: <Globe className="text-gold" size={22} />, title: "Multi-Chain Native", desc: "Ethereum, Base, Shibarium, Cronos, and XRP Ledger — one interface for your entire multi-chain portfolio." },
  { icon: <Users className="text-gold" size={22} />, title: "Community Owned", desc: "Built by and for the House of Joshi community, with HOJ tokens at the center of the ecosystem." },
  { icon: <Cpu className="text-gold" size={22} />, title: "AI & Innovation", desc: "Integrating AI products and next-gen DeFi infrastructure for the future of the royal ecosystem." },
  { icon: <Star className="text-gold" size={22} />, title: "Royal Experience", desc: "Premium UX inspired by luxury aesthetics — because DeFi deserves to feel as valuable as the assets it manages." },
];

const ROADMAP = [
  { phase: "Phase 1", title: "DEX & Bridge Launch", desc: "Multi-chain swap engine, cross-chain bridge, wallet integration, and HOJ token listings.", status: "live" },
  { phase: "Phase 2", title: "Portfolio & Analytics", desc: "Real-time portfolio tracking, advanced charting, DeFi position management.", status: "active" },
  { phase: "Phase 3", title: "NFT Integration", desc: "HOJ NFT marketplace integration, royalty tracking, cross-chain NFT bridging.", status: "upcoming" },
  { phase: "Phase 4", title: "Gaming Ecosystem", desc: "Play-to-earn mechanics, HOJ token utility in games, gaming yield strategies.", status: "upcoming" },
  { phase: "Phase 5", title: "AI Products", desc: "AI-powered trading signals, risk analysis, and automated yield optimization.", status: "upcoming" },
  { phase: "Phase 6", title: "Creator Economy", desc: "Creator monetization tools, fan tokens, and community governance.", status: "upcoming" },
];

export default function AboutPage() {
  return (
    <div className="relative z-10 min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {/* Hero */}
          <div className="text-center mb-16">
            <img src="/joshi-logo.png" alt="HOJ" className="w-20 h-20 mx-auto mb-6 object-contain" style={{ filter: "drop-shadow(0 0 20px rgba(201,162,39,0.4))" }} />
            <h1 className="font-royal text-4xl font-black text-gold-gradient mb-4">About House of Joshi Swap</h1>
            <p className="text-amber-100/50 text-lg max-w-2xl mx-auto leading-relaxed">
              The official multi-chain decentralized exchange and bridge ecosystem for the House of Joshi community — 
              where royal aesthetics meet cutting-edge DeFi infrastructure.
            </p>
          </div>

          {/* Mission & Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            <div className="glass-card rounded-2xl p-6">
              <h2 className="font-royal text-xl font-bold text-gold mb-3">Our Mission</h2>
              <p className="text-amber-100/50 leading-relaxed text-sm">
                To provide the House of Joshi community with a premium, production-ready DeFi platform that delivers 
                real liquidity, real execution, and real value — with no compromises on security or user experience.
              </p>
            </div>
            <div className="glass-card rounded-2xl p-6">
              <h2 className="font-royal text-xl font-bold text-gold mb-3">Our Vision</h2>
              <p className="text-amber-100/50 leading-relaxed text-sm">
                To become the go-to multi-chain trading hub for HOJ tokens and beyond — building a royal DeFi 
                ecosystem that expands into NFTs, gaming, AI, and a creator economy that puts community first.
              </p>
            </div>
          </div>

          {/* Pillars */}
          <div className="mb-16">
            <h2 className="font-royal text-2xl font-bold text-gold-gradient text-center mb-8">Royal Infrastructure</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {PILLARS.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 * i }}
                  className="glass-card glass-card-hover rounded-xl p-5"
                >
                  <div className="w-10 h-10 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center mb-3">
                    {p.icon}
                  </div>
                  <h3 className="font-royal font-semibold text-amber-100/90 mb-2">{p.title}</h3>
                  <p className="text-xs text-amber-100/45 leading-relaxed">{p.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Ecosystem */}
          <div className="glass-card rounded-2xl p-8 mb-16">
            <h2 className="font-royal text-2xl font-bold text-gold-gradient mb-6">The Royal Ecosystem</h2>
            <div className="space-y-4 text-sm text-amber-100/50 leading-relaxed">
              <p>
                House of Joshi Swap sits at the heart of a growing multi-chain ecosystem. Our DEX supports native HOJ tokens 
                — including QUEENJOSHI and KINGJOSHI on Base, BONE and SHIB on Ethereum, and OSCAR on Base — alongside 
                thousands of ERC-20 tokens across all supported chains.
              </p>
              <p>
                The bridge infrastructure connects Ethereum, Base, Shibarium, Cronos, and XRP Ledger through 
                production bridge providers including Across Protocol, cBridge, and the official Shibarium Bridge — 
                enabling seamless asset movement across the entire HOJ ecosystem.
              </p>
              <p>
                Every swap and bridge includes a 1% platform fee that flows directly to the HOJ treasury at 
                <code className="text-gold/60 text-xs px-1">0x6736...a5f</code>, funding ongoing development, 
                community initiatives, and ecosystem growth.
              </p>
            </div>
          </div>

          {/* Roadmap */}
          <div>
            <h2 className="font-royal text-2xl font-bold text-gold-gradient text-center mb-8">Future Roadmap</h2>
            <div className="space-y-3">
              {ROADMAP.map((r, i) => (
                <motion.div
                  key={r.phase}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * i }}
                  className="flex items-start gap-4 p-4 glass-card rounded-xl"
                >
                  <div className="flex-shrink-0">
                    <div className={`w-2.5 h-2.5 rounded-full mt-1.5 ${r.status === "live" ? "bg-green-400" : r.status === "active" ? "bg-gold pulse-gold" : "bg-amber-100/20"}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gold/50 font-royal uppercase tracking-wider">{r.phase}</span>
                        <h3 className="font-semibold text-amber-100/90 text-sm">{r.title}</h3>
                      </div>
                      <span className={`text-xs px-2 py-0.5 rounded-full border ${
                        r.status === "live" ? "bg-green-400/10 border-green-400/30 text-green-400" :
                        r.status === "active" ? "bg-gold/10 border-gold/30 text-gold" :
                        "bg-amber-100/5 border-amber-100/15 text-amber-100/30"
                      }`}>
                        {r.status === "live" ? "Live" : r.status === "active" ? "In Progress" : "Coming Soon"}
                      </span>
                    </div>
                    <p className="text-xs text-amber-100/40">{r.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
