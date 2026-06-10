import { motion } from "framer-motion";
import { Globe, MessageCircle, Send, Users, ExternalLink } from "lucide-react";

const CONTACTS = [
  {
    icon: <Globe size={22} className="text-gold" />,
    label: "Website",
    value: "thehouseofjoshi.com",
    href: "https://thehouseofjoshi.com",
    desc: "Official House of Joshi website",
  },
  {
    icon: <Send size={22} className="text-gold" />,
    label: "Contact Form",
    value: "thehouseofjoshi.com/contact",
    href: "https://thehouseofjoshi.com/contact",
    desc: "Submit a support request or feedback",
  },
  {
    icon: <MessageCircle size={22} className="text-gold" />,
    label: "X (Twitter)",
    value: "@thehouseofjoshi",
    href: "https://x.com/thehouseofjoshi",
    desc: "Follow for announcements and updates",
  },
  {
    icon: <Users size={22} className="text-gold" />,
    label: "Discord",
    value: "discord.com/invite/uH9zVeAwDu",
    href: "https://discord.com/invite/uH9zVeAwDu",
    desc: "Join the community for support and discussion",
  },
];

export default function ContactPage() {
  return (
    <div className="relative z-10 min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="text-center mb-12">
            <img src="/joshi-logo.png" alt="HOJ" className="w-16 h-16 mx-auto mb-6 object-contain opacity-70" />
            <h1 className="font-royal text-4xl font-black text-gold-gradient mb-4">Contact Us</h1>
            <p className="text-amber-100/45">
              Reach the House of Joshi team through any of the channels below.
              For swap or bridge issues, Discord is the fastest way to get help.
            </p>
          </div>

          <div className="space-y-4 mb-12">
            {CONTACTS.map((c, i) => (
              <motion.a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * i }}
                className="flex items-center gap-4 p-5 glass-card glass-card-hover rounded-xl group"
              >
                <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center flex-shrink-0 group-hover:border-gold/40 transition-colors">
                  {c.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-gold/50 font-royal uppercase tracking-wider mb-0.5">{c.label}</div>
                  <div className="font-semibold text-amber-100/90 text-sm truncate">{c.value}</div>
                  <div className="text-xs text-amber-100/40 mt-0.5">{c.desc}</div>
                </div>
                <ExternalLink size={16} className="text-gold/30 group-hover:text-gold/60 transition-colors flex-shrink-0" />
              </motion.a>
            ))}
          </div>

          {/* Community */}
          <div className="glass-card rounded-2xl p-6 text-center">
            <div className="text-2xl mb-3">👑</div>
            <h2 className="font-royal text-lg text-gold/80 mb-2">Join the Royal Community</h2>
            <p className="text-amber-100/40 text-sm mb-4 leading-relaxed">
              The House of Joshi community is built on Discord. Get real-time support, 
              participate in governance, and be first to hear about new features.
            </p>
            <a
              href="https://discord.com/invite/uH9zVeAwDu"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block btn-gold px-8 py-3 rounded-xl font-bold font-royal"
            >
              Join Discord
            </a>
          </div>

          {/* Treasury */}
          <div className="mt-8 p-4 rounded-xl bg-black/30 border border-gold/10">
            <div className="text-xs text-gold/50 font-royal uppercase tracking-wider mb-2">Fee Treasury Address</div>
            <div className="font-mono text-xs text-amber-100/50 break-all">
              0x6736d2eA9807297F0e56967361B9410854B86a5f
            </div>
            <div className="text-xs text-amber-100/30 mt-1">
              1% platform fee from all swaps and bridges is sent here automatically.
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
