import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "What is House of Joshi Swap?",
    a: "House of Joshi Swap is the official multi-chain decentralized exchange (DEX) and cross-chain bridge for the House of Joshi community. It enables real token swaps across Ethereum, Base, Shibarium, Cronos, and XRP Ledger with on-chain execution.",
  },
  {
    q: "Which wallets are supported?",
    a: "We support all major Web3 wallets including MetaMask, Coinbase Wallet, WalletConnect, Trust Wallet, Rabby, Rainbow, and Phantom (EVM). On mobile, use the in-app browser of your wallet app and navigate to swap.thehouseofjoshi.com, or click the 'Open in Rabby/MetaMask' links on the connect screen.",
  },
  {
    q: "How do I connect Rabby on mobile?",
    a: "Open the Rabby mobile app, tap the browser icon at the bottom, and navigate to swap.thehouseofjoshi.com. Alternatively, tap 'Open in Rabby' on the connect wallet screen — this will deep-link directly into the Rabby browser with the site already loaded.",
  },
  {
    q: "What is the platform fee?",
    a: "Every swap and bridge transaction includes a 1% platform fee. This fee is automatically collected and sent to the HOJ treasury address (0x6736d2eA9807297F0e56967361B9410854B86a5f) during transaction execution — no manual steps required.",
  },
  {
    q: "Which chains are supported?",
    a: "We currently support Ethereum (mainnet), Base, Shibarium, and Cronos for swaps and bridging. XRP Ledger is supported for bridging via partner providers.",
  },
  {
    q: "How does the swap engine work?",
    a: "Swaps are powered by the 0x Protocol, which aggregates liquidity from 50+ DEX sources including Uniswap, Curve, Balancer, and more. The protocol automatically finds the best route for your trade to minimize slippage and maximize your received amount.",
  },
  {
    q: "How does bridging work?",
    a: "Bridges are executed via production bridge providers: Across Protocol (Ethereum ↔ Base), cBridge (Cronos routes), and the official Shibarium Bridge (Shibarium routes). Clicking the bridge button opens the provider's UI with your route pre-selected.",
  },
  {
    q: "Is there a token approval step?",
    a: "Yes — for ERC-20 token swaps (not native ETH/BNB/etc.), you'll first need to approve the 0x contract to spend your tokens. This is a one-time transaction per token. The swap button will automatically prompt you to approve first if needed.",
  },
  {
    q: "What is slippage tolerance?",
    a: "Slippage tolerance is the maximum price difference you're willing to accept between the quoted price and the executed price. The default is 0.5%. You can adjust it in the swap settings (gear icon). Higher slippage may help for volatile or low-liquidity pairs.",
  },
  {
    q: "Are my transactions safe?",
    a: "Yes. All transactions are signed by your connected wallet and executed on-chain. We use transaction simulation before execution, approval checking, and scam token detection. We never have access to your private keys or funds.",
  },
  {
    q: "How do I add a custom token?",
    a: "In the token selector, paste the token's contract address into the search bar. The token details will appear for you to confirm before adding. Always verify the contract address from official sources before trading.",
  },
  {
    q: "Where can I get help?",
    a: "Join the House of Joshi Discord (discord.com/invite/uH9zVeAwDu) for community support, or visit thehouseofjoshi.com/contact for direct support.",
  },
];

export default function FAQPage() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="relative z-10 min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="text-center mb-12">
            <h1 className="font-royal text-4xl font-black text-gold-gradient mb-4">Frequently Asked Questions</h1>
            <p className="text-amber-100/45">Everything you need to know about House of Joshi Swap</p>
          </div>

          <div className="space-y-2">
            {FAQS.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.04 * i }}
                className="glass-card rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-gold/3 transition-colors"
                >
                  <span className={`font-medium text-sm pr-4 ${open === i ? "text-gold" : "text-amber-100/80"}`}>
                    {faq.q}
                  </span>
                  <ChevronDown
                    size={16}
                    className={`flex-shrink-0 text-gold/50 transition-transform duration-300 ${open === i ? "rotate-180" : ""}`}
                  />
                </button>
                <AnimatePresence>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 text-sm text-amber-100/50 leading-relaxed border-t border-gold/8 pt-4">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center glass-card rounded-2xl p-8">
            <h2 className="font-royal text-xl text-gold/80 mb-3">Still have questions?</h2>
            <p className="text-amber-100/40 text-sm mb-5">Join our community for real-time support from the HOJ team and community members.</p>
            <div className="flex items-center justify-center gap-4">
              <a
                href="https://discord.com/invite/uH9zVeAwDu"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold px-6 py-2.5 rounded-xl font-semibold font-royal text-sm"
              >
                Join Discord
              </a>
              <a
                href="https://thehouseofjoshi.com/contact"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 rounded-xl border border-gold/20 text-gold/70 hover:border-gold/40 hover:text-gold transition-all font-semibold text-sm"
              >
                Contact Us
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
