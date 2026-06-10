import { Link } from "wouter";

export default function Footer() {
  return (
    <footer
      className="relative z-10 mt-20"
      style={{
        background: "rgba(3, 2, 1, 0.95)",
        borderTop: "1px solid rgba(201, 162, 39, 0.12)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img src="/joshi-logo.png" alt="HOJ" className="w-10 h-10 object-contain" />
              <div>
                <div className="font-royal text-lg font-bold text-gold-gradient">House of Joshi Swap</div>
                <div className="text-xs text-amber-400/40 tracking-widest uppercase">Multi-Chain DEX & Bridge</div>
              </div>
            </div>
            <p className="text-amber-100/40 text-sm leading-relaxed max-w-sm">
              The official decentralized exchange and cross-chain bridge for the House of Joshi ecosystem. 
              Trade and bridge assets across Ethereum, Base, Shibarium, Cronos, and XRP Ledger.
            </p>
            <div className="flex items-center gap-3 mt-4">
              <a href="https://thehouseofjoshi.com" target="_blank" rel="noopener noreferrer"
                className="p-2 rounded-lg border border-gold/15 text-gold/40 hover:text-gold/70 hover:border-gold/30 transition-colors text-xs">
                Website
              </a>
              <a href="https://x.com/thehouseofjoshi" target="_blank" rel="noopener noreferrer"
                className="p-2 rounded-lg border border-gold/15 text-gold/40 hover:text-gold/70 hover:border-gold/30 transition-colors text-xs">
                X (Twitter)
              </a>
              <a href="https://discord.com/invite/uH9zVeAwDu" target="_blank" rel="noopener noreferrer"
                className="p-2 rounded-lg border border-gold/15 text-gold/40 hover:text-gold/70 hover:border-gold/30 transition-colors text-xs">
                Discord
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-royal text-xs text-gold/60 uppercase tracking-wider mb-4">Products</h3>
            <ul className="space-y-2">
              {[
                ["Swap", "/swap"],
                ["Bridge", "/bridge"],
                ["Portfolio", "/portfolio"],
                ["Tokens", "/tokens"],
                ["History", "/history"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href}>
                    <span className="text-sm text-amber-100/40 hover:text-amber-100/80 transition-colors cursor-pointer">{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-royal text-xs text-gold/60 uppercase tracking-wider mb-4">Support</h3>
            <ul className="space-y-2">
              {[
                ["About", "/about"],
                ["FAQ", "/faq"],
                ["Contact", "/contact"],
                ["Settings", "/settings"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href}>
                    <span className="text-sm text-amber-100/40 hover:text-amber-100/80 transition-colors cursor-pointer">{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="gold-divider mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-amber-100/25">
            &copy; {new Date().getFullYear()} House of Joshi. All rights reserved.
          </p>
          <p className="text-xs text-amber-100/25">
            DeFi involves risk. Trade responsibly. Always DYOR.
          </p>
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs text-amber-100/30">All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
