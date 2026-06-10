import { Link, useRoute } from "wouter";
import { useState } from "react";
import { Menu, X, ChevronRight } from "lucide-react";
import WalletButton from "./WalletButton";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/swap", label: "Swap" },
  { href: "/bridge", label: "Bridge" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/tokens", label: "Tokens" },
  { href: "/history", label: "History" },
  { href: "/about", label: "About" },
];

function NavLink({ href, label }: { href: string; label: string }) {
  const [active] = useRoute(href === "/" ? href : `${href}*`);
  return (
    <Link href={href}>
      <span
        className={`text-sm font-medium transition-colors cursor-pointer relative pb-1 ${
          active
            ? "text-gold-gradient nav-active"
            : "text-amber-100/60 hover:text-amber-100"
        }`}
      >
        {label}
      </span>
    </Link>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          background: "rgba(5, 4, 2, 0.9)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(201, 162, 39, 0.12)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/">
              <div className="flex items-center gap-3 cursor-pointer">
                <img
                  src="/joshi-logo.png"
                  alt="HOJ Logo"
                  className="w-9 h-9 object-contain"
                />
                <div className="hidden sm:block">
                  <div className="font-royal text-sm font-bold text-gold-gradient leading-none">
                    House of Joshi
                  </div>
                  <div className="text-xs text-amber-400/50 font-medium tracking-widest uppercase leading-none mt-0.5">
                    Swap
                  </div>
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-6">
              {NAV_LINKS.map((l) => (
                <NavLink key={l.href} {...l} />
              ))}
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-3">
              <WalletButton />
              <button
                onClick={() => setMobileOpen(true)}
                className="lg:hidden p-2 rounded-lg border border-gold/20 text-gold/60 hover:text-gold hover:border-gold/40 transition-colors"
              >
                <Menu size={18} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/70 z-50"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 bottom-0 w-72 z-50 glass-card border-l border-gold/20 flex flex-col"
            >
              <div className="flex items-center justify-between p-5 border-b border-gold/10">
                <div className="flex items-center gap-3">
                  <img src="/joshi-logo.png" alt="HOJ" className="w-8 h-8 object-contain" />
                  <span className="font-royal text-gold-gradient font-bold">House of Joshi</span>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 rounded-lg text-gold/50 hover:text-gold transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-1">
                {NAV_LINKS.map((l) => (
                  <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)}>
                    <div className="flex items-center justify-between px-4 py-3 rounded-lg hover:bg-gold/5 text-amber-100/70 hover:text-amber-100 transition-colors cursor-pointer group">
                      <span className="font-medium">{l.label}</span>
                      <ChevronRight size={16} className="text-gold/30 group-hover:text-gold/60 transition-colors" />
                    </div>
                  </Link>
                ))}
                <div className="gold-divider my-3" />
                {[
                  { href: "/faq", label: "FAQ" },
                  { href: "/contact", label: "Contact" },
                  { href: "/settings", label: "Settings" },
                ].map((l) => (
                  <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)}>
                    <div className="flex items-center justify-between px-4 py-3 rounded-lg hover:bg-gold/5 text-amber-100/50 hover:text-amber-100/80 transition-colors cursor-pointer group">
                      <span className="text-sm font-medium">{l.label}</span>
                      <ChevronRight size={14} className="text-gold/20 group-hover:text-gold/50 transition-colors" />
                    </div>
                  </Link>
                ))}
              </div>

              <div className="p-4 border-t border-gold/10">
                <a
                  href="https://x.com/thehouseofjoshi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center text-xs text-gold/40 hover:text-gold/70 transition-colors"
                >
                  @thehouseofjoshi
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
