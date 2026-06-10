import { useAppKit } from "@reown/appkit/react";
import { useAccount, useDisconnect, useBalance } from "wagmi";
import { useState, useRef, useEffect } from "react";
import { ChevronDown, LogOut, Copy, ExternalLink } from "lucide-react";
import { CHAIN_METADATA } from "@/lib/chains";

function isMobile() {
  return /android|iphone|ipad|ipod|opera mini|iemobile|mobile/i.test(navigator.userAgent);
}

function getMobileDeepLink(wallet: string): string | null {
  const links: Record<string, string> = {
    rabby: "rabby://",
    metamask: "metamask://",
    coinbase: "cbwallet://",
    trust: "trust://",
    rainbow: "rainbow://",
  };
  return links[wallet.toLowerCase()] || null;
}

export default function WalletButton() {
  const { open } = useAppKit();
  const { address, isConnected, chain } = useAccount();
  const { disconnect } = useDisconnect();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { data: balance } = useBalance({ address });

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  function copyAddress() {
    if (address) {
      navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  function shortAddress(addr: string) {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  }

  if (!isConnected || !address) {
    return (
      <div className="flex flex-col gap-2">
        <button
          onClick={() => open()}
          className="btn-gold px-4 py-2 rounded-lg text-sm font-semibold font-royal tracking-wide"
        >
          Connect Wallet
        </button>
        {isMobile() && (
          <div className="flex gap-1 flex-wrap justify-center">
            {[
              { name: "Rabby", link: "rabby://dapp/swap.thehouseofjoshi.com" },
              { name: "MetaMask", link: "metamask://dapp/swap.thehouseofjoshi.com" },
              { name: "Trust", link: "trust://browser_enable" },
            ].map((w) => (
              <a
                key={w.name}
                href={w.link}
                className="text-xs px-2 py-1 rounded-full border border-gold/20 text-gold/70 hover:text-gold hover:border-gold/40 transition-colors"
                onClick={() => setTimeout(() => open(), 300)}
              >
                Open in {w.name}
              </a>
            ))}
          </div>
        )}
      </div>
    );
  }

  const chainMeta = chain ? CHAIN_METADATA[chain.id] : null;

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setDropdownOpen((o) => !o)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg glass-card border border-gold/20 hover:border-gold/40 transition-all text-sm"
      >
        {chainMeta && (
          <span className="text-xs px-2 py-0.5 rounded-full bg-gold/10 text-gold border border-gold/20">
            {chainMeta.shortName}
          </span>
        )}
        <span className="font-mono text-gold/90">{shortAddress(address)}</span>
        {balance && (
          <span className="text-xs text-gold/50 hidden md:block">
            {parseFloat(balance.formatted).toFixed(4)} {balance.symbol}
          </span>
        )}
        <ChevronDown size={14} className={`text-gold/60 transition-transform ${dropdownOpen ? "rotate-180" : ""}`} />
      </button>

      {dropdownOpen && (
        <div className="absolute right-0 top-full mt-2 w-56 glass-card rounded-xl border border-gold/20 shadow-xl z-50 overflow-hidden">
          <div className="p-3 border-b border-gold/10">
            <div className="text-xs text-gold/50 mb-1">Connected</div>
            <div className="font-mono text-sm text-gold/90 break-all">{shortAddress(address)}</div>
            {balance && (
              <div className="text-xs text-gold/50 mt-1">
                {parseFloat(balance.formatted).toFixed(6)} {balance.symbol}
              </div>
            )}
          </div>
          <div className="p-1">
            <button
              onClick={copyAddress}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm rounded-lg hover:bg-gold/5 text-gold/80 hover:text-gold transition-colors"
            >
              <Copy size={14} />
              {copied ? "Copied!" : "Copy Address"}
            </button>
            <a
              href={`https://${chain?.id === 8453 ? "basescan.org" : chain?.id === 109 ? "shibariumscan.io" : chain?.id === 25 ? "cronoscan.com" : "etherscan.io"}/address/${address}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center gap-2 px-3 py-2 text-sm rounded-lg hover:bg-gold/5 text-gold/80 hover:text-gold transition-colors"
            >
              <ExternalLink size={14} />
              View on Explorer
            </a>
            <button
              onClick={() => { disconnect(); setDropdownOpen(false); }}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm rounded-lg hover:bg-red-500/10 text-red-400/80 hover:text-red-400 transition-colors"
            >
              <LogOut size={14} />
              Disconnect
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
