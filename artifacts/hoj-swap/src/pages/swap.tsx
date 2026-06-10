import { useState, useEffect, useCallback } from "react";
import { useAccount, useChainId, useSendTransaction, useWaitForTransactionReceipt, usePublicClient } from "wagmi";
import { useAppKit } from "@reown/appkit/react";
import { parseUnits, formatUnits, encodeFunctionData } from "viem";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpDown, Settings, ExternalLink, AlertCircle, ChevronDown, RotateCcw } from "lucide-react";
import { TOKEN_LIST, type Token, NATIVE_TOKEN_ADDRESS } from "@/lib/tokens";
import { getSwapPrice, getSwapQuote, getTopSources, ZEROX_SUPPORTED_CHAINS } from "@/lib/zerox";
import { CHAIN_METADATA } from "@/lib/chains";
import TokenSelector from "@/components/TokenSelector";
import { useLivePrices, formatPrice } from "@/hooks/useLivePrices";
import { useToast } from "@/hooks/use-toast";

const ERC20_ABI = [{
  name: "allowance", type: "function",
  inputs: [{ name: "owner", type: "address" }, { name: "spender", type: "address" }],
  outputs: [{ name: "", type: "uint256" }], stateMutability: "view",
}, {
  name: "approve", type: "function",
  inputs: [{ name: "spender", type: "address" }, { name: "amount", type: "uint256" }],
  outputs: [{ name: "", type: "bool" }], stateMutability: "nonpayable",
}] as const;

function TokenAvatar({ token }: { token: Token }) {
  if (token.logoURI) {
    return (
      <img
        src={token.logoURI}
        alt={token.symbol}
        className="w-5 h-5 rounded-full object-cover"
        onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
      />
    );
  }
  return (
    <div className="w-5 h-5 rounded-full bg-gold/20 flex items-center justify-center text-gold text-xs font-bold flex-shrink-0">
      {token.symbol.slice(0, 2)}
    </div>
  );
}

export default function SwapPage() {
  const chainId = useChainId();
  const { address, isConnected } = useAccount();
  const { open } = useAppKit();
  const publicClient = usePublicClient();
  const { toast } = useToast();
  const prices = useLivePrices();

  const chainTokens = TOKEN_LIST.filter((t) => t.chainId === chainId);
  const [sellToken, setSellToken] = useState<Token | null>(chainTokens[0] || null);
  const [buyToken, setBuyToken] = useState<Token | null>(chainTokens[1] || null);
  const [sellAmount, setSellAmount] = useState("");
  const [buyAmount, setBuyAmount] = useState("");
  const [priceData, setPriceData] = useState<any>(null);
  const [isLoadingPrice, setIsLoadingPrice] = useState(false);
  const [priceError, setPriceError] = useState<string | null>(null);
  const [slippage, setSlippage] = useState(0.5);
  const [showSettings, setShowSettings] = useState(false);
  const [showSellSelector, setShowSellSelector] = useState(false);
  const [showBuySelector, setShowBuySelector] = useState(false);
  const [txHash, setTxHash] = useState<`0x${string}` | undefined>();
  const [isApproving, setIsApproving] = useState(false);
  const [isSwapping, setIsSwapping] = useState(false);
  const [needsApproval, setNeedsApproval] = useState(false);

  const { sendTransactionAsync } = useSendTransaction();
  const { data: txReceipt, isLoading: isWaitingTx } = useWaitForTransactionReceipt({ hash: txHash });

  useEffect(() => {
    const tokens = TOKEN_LIST.filter((t) => t.chainId === chainId);
    setSellToken(tokens[0] || null);
    setBuyToken(tokens[1] || null);
    setSellAmount(""); setBuyAmount(""); setPriceData(null); setPriceError(null);
  }, [chainId]);

  const isChainSupported = ZEROX_SUPPORTED_CHAINS.has(chainId);

  const fetchPrice = useCallback(async () => {
    if (!sellToken || !buyToken || !sellAmount || parseFloat(sellAmount) <= 0 || !isChainSupported) {
      setBuyAmount(""); setPriceData(null); return;
    }
    setIsLoadingPrice(true); setPriceError(null);
    try {
      const sellAmountWei = parseUnits(sellAmount as `${number}`, sellToken.decimals).toString();
      const data = await getSwapPrice({
        chainId,
        sellToken: sellToken.address,
        buyToken: buyToken.address,
        sellAmount: sellAmountWei,
        taker: address,
        slippagePercentage: slippage / 100,
      });
      setPriceData(data);
      const received = formatUnits(BigInt(data.buyAmount), buyToken.decimals);
      const receivedNum = parseFloat(received);
      setBuyAmount(receivedNum < 0.000001 ? received : receivedNum.toFixed(6));
    } catch (e: any) {
      setPriceError(e.message || "Failed to fetch price"); setBuyAmount(""); setPriceData(null);
    } finally { setIsLoadingPrice(false); }
  }, [sellToken, buyToken, sellAmount, chainId, address, slippage, isChainSupported]);

  useEffect(() => { const t = setTimeout(fetchPrice, 700); return () => clearTimeout(t); }, [fetchPrice]);

  useEffect(() => {
    async function checkApproval() {
      if (!sellToken || sellToken.address === NATIVE_TOKEN_ADDRESS || !address || !priceData?.allowanceTarget || !publicClient) {
        setNeedsApproval(false); return;
      }
      try {
        const allowance = await publicClient.readContract({
          address: sellToken.address as `0x${string}`,
          abi: ERC20_ABI,
          functionName: "allowance",
          args: [address, priceData.allowanceTarget],
        });
        setNeedsApproval(allowance < parseUnits(sellAmount || "0", sellToken.decimals));
      } catch { setNeedsApproval(false); }
    }
    checkApproval();
  }, [sellToken, address, priceData, sellAmount, publicClient]);

  async function handleApprove() {
    if (!sellToken || !priceData?.allowanceTarget) return;
    setIsApproving(true);
    try {
      const data = encodeFunctionData({
        abi: ERC20_ABI, functionName: "approve",
        args: [priceData.allowanceTarget as `0x${string}`, BigInt("0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff")],
      });
      const hash = await sendTransactionAsync({ to: sellToken.address as `0x${string}`, data });
      setTxHash(hash);
      toast({ title: "Approval submitted", description: `Tx: ${hash.slice(0, 10)}...` });
    } catch (e: any) {
      toast({ title: "Approval failed", description: e.message, variant: "destructive" });
    } finally { setIsApproving(false); }
  }

  async function handleSwap() {
    if (!sellToken || !buyToken || !address || !sellAmount) return;
    setIsSwapping(true);
    try {
      const sellAmountWei = parseUnits(sellAmount as `${number}`, sellToken.decimals).toString();
      const q = await getSwapQuote({
        chainId, sellToken: sellToken.address, buyToken: buyToken.address,
        sellAmount: sellAmountWei, taker: address, slippagePercentage: slippage / 100,
      });
      const hash = await sendTransactionAsync({
        to: q.to as `0x${string}`,
        data: q.data as `0x${string}`,
        value: BigInt(q.value || "0"),
        gas: BigInt(q.gas),
      });
      setTxHash(hash);
      toast({ title: "Swap submitted!", description: "Transaction sent to network" });
      setSellAmount(""); setBuyAmount(""); setPriceData(null);
    } catch (e: any) {
      toast({ title: "Swap failed", description: e.message, variant: "destructive" });
    } finally { setIsSwapping(false); }
  }

  function flipTokens() {
    const prev = sellToken;
    setSellToken(buyToken);
    setBuyToken(prev);
    setSellAmount(buyAmount);
    setBuyAmount("");
    setPriceData(null);
  }

  const sellPrice = sellToken ? prices[sellToken.symbol] : null;
  const buyPrice = buyToken ? prices[buyToken.symbol] : null;
  const sellValueUsd = sellAmount && sellPrice?.usd ? parseFloat(sellAmount) * sellPrice.usd : null;
  const buyValueUsd = buyAmount && buyPrice?.usd ? parseFloat(buyAmount) * buyPrice.usd : null;
  const chainMeta = CHAIN_METADATA[chainId];
  const explorerBase = chainId === 8453
    ? "https://basescan.org"
    : chainId === 25 ? "https://cronoscan.com"
    : "https://etherscan.io";

  return (
    <div className="relative z-10 min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-lg mx-auto">

        <div className="text-center mb-8">
          <h1 className="font-royal text-3xl font-bold text-gold-gradient mb-1">Swap Tokens</h1>
          <p className="text-white/40 text-sm">Best-route execution via 0x Protocol · 50+ liquidity sources · 1% fee</p>
        </div>

        {/* Mini price strip */}
        <div className="flex items-center justify-center gap-6 mb-5 flex-wrap">
          {["ETH", "SHIB", "BONE"].map((sym) => {
            const p = prices[sym];
            const pos = (p?.usd_24h_change ?? 0) >= 0;
            return (
              <div key={sym} className="flex items-center gap-1.5">
                <span className="text-xs text-white/40 font-medium">{sym}</span>
                <span className="text-xs font-mono text-white/80">{p?.loading ? "…" : formatPrice(p?.usd ?? 0)}</span>
                {!p?.loading && (
                  <span className={`text-xs ${pos ? "text-green-400" : "text-red-400"}`}>
                    {pos ? "▲" : "▼"}{Math.abs(p?.usd_24h_change ?? 0).toFixed(1)}%
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* 3D Swap Card — static perspective, no animation */}
        <div
          className="rounded-2xl p-6 border"
          style={{
            background: "linear-gradient(160deg, rgba(20,15,5,0.98) 0%, rgba(28,20,6,0.97) 50%, rgba(18,13,4,0.98) 100%)",
            borderColor: "rgba(201,162,39,0.25)",
            boxShadow: [
              "0 35px 90px rgba(0,0,0,0.85)",
              "0 10px 30px rgba(0,0,0,0.5)",
              "0 0 50px rgba(201,162,39,0.06)",
              "inset 0 1px 0 rgba(201,162,39,0.18)",
              "inset 0 -1px 0 rgba(0,0,0,0.5)",
              "4px 8px 20px rgba(0,0,0,0.6)",
            ].join(", "),
            backdropFilter: "blur(24px)",
            transform: "perspective(1400px) rotateX(2deg) rotateY(-0.5deg)",
            transformOrigin: "50% 0%",
          }}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs font-medium text-white/50">{chainMeta?.name ?? "Unknown Chain"}</span>
            </div>
            <button
              onClick={() => setShowSettings((s) => !s)}
              className="p-2 rounded-lg text-white/35 hover:text-gold transition-colors hover:bg-gold/5"
            >
              <Settings size={15} />
            </button>
          </div>

          {/* Chain not supported warning */}
          {!isChainSupported && (
            <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl mb-4 text-xs text-amber-400"
              style={{ background: "rgba(251,191,36,0.08)", border: "1px solid rgba(251,191,36,0.2)" }}>
              <AlertCircle size={13} />
              Swaps not available on this chain. Switch to Ethereum or Base.
            </div>
          )}

          {/* Slippage settings */}
          <AnimatePresence>
            {showSettings && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <div className="rounded-xl p-4 mb-4 border" style={{ background: "rgba(0,0,0,0.4)", borderColor: "rgba(201,162,39,0.12)" }}>
                  <div className="text-xs text-gold/50 font-royal uppercase tracking-wider mb-3">Slippage Tolerance</div>
                  <div className="flex gap-2">
                    {[0.1, 0.5, 1.0].map((s) => (
                      <button key={s} onClick={() => setSlippage(s)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${slippage === s ? "bg-gold/15 border-gold/50 text-gold" : "border-gold/10 text-white/40 hover:border-gold/25"}`}>
                        {s}%
                      </button>
                    ))}
                    <div className="flex-1 relative">
                      <input type="number" value={slippage}
                        onChange={(e) => setSlippage(parseFloat(e.target.value) || 0.5)}
                        className="w-full bg-black/30 border border-gold/15 rounded-lg px-3 py-1.5 text-xs text-white/70 text-right focus:outline-none focus:border-gold/40"
                        min="0.01" max="50" step="0.1" />
                      <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-white/30">%</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Sell box */}
          <div className="rounded-xl p-4 mb-2" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(201,162,39,0.12)" }}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-white/35 uppercase tracking-wider font-royal">You Pay</span>
              {sellValueUsd !== null && <span className="text-xs text-white/35">≈ ${sellValueUsd.toFixed(2)}</span>}
            </div>
            <div className="flex items-center gap-3">
              <input
                type="number" placeholder="0.00" value={sellAmount}
                onChange={(e) => setSellAmount(e.target.value)}
                className="flex-1 min-w-0 bg-transparent text-3xl font-bold placeholder-white/10 focus:outline-none text-white/95"
                style={{ fontFamily: "Inter, sans-serif" }}
              />
              <button onClick={() => setShowSellSelector(true)}
                className="flex items-center gap-2 px-3 py-2.5 rounded-xl border transition-all hover:scale-105 flex-shrink-0"
                style={{ background: "rgba(201,162,39,0.08)", borderColor: "rgba(201,162,39,0.25)" }}>
                {sellToken && <TokenAvatar token={sellToken} />}
                <span className="font-bold text-white/90 text-sm">{sellToken?.symbol || "Select"}</span>
                <ChevronDown size={13} className="text-gold/50" />
              </button>
            </div>
            {sellPrice && !sellPrice.loading && (
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-white/30">{formatPrice(sellPrice.usd)}</span>
                <span className={`text-xs ${(sellPrice.usd_24h_change ?? 0) >= 0 ? "text-green-400/70" : "text-red-400/70"}`}>
                  {(sellPrice.usd_24h_change ?? 0) >= 0 ? "+" : ""}{(sellPrice.usd_24h_change ?? 0).toFixed(2)}% 24h
                </span>
              </div>
            )}
          </div>

          {/* Flip button */}
          <div className="flex justify-center -my-1 relative z-10">
            <button onClick={flipTokens}
              className="w-9 h-9 rounded-full flex items-center justify-center border transition-all hover:scale-110 group"
              style={{ background: "rgba(201,162,39,0.1)", borderColor: "rgba(201,162,39,0.3)" }}>
              <ArrowUpDown size={14} className="text-gold group-hover:rotate-180 transition-transform duration-300" />
            </button>
          </div>

          {/* Buy box */}
          <div className="rounded-xl p-4 mt-2 mb-4" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(201,162,39,0.12)" }}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-white/35 uppercase tracking-wider font-royal">You Receive</span>
              <div className="flex items-center gap-2">
                {isLoadingPrice && (
                  <span className="flex items-center gap-1 text-xs text-gold/50">
                    <RotateCcw size={10} className="animate-spin" />Routing…
                  </span>
                )}
                {buyValueUsd !== null && <span className="text-xs text-white/35">≈ ${buyValueUsd.toFixed(2)}</span>}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="number" placeholder="0.00" value={buyAmount} readOnly
                className="flex-1 min-w-0 bg-transparent text-3xl font-bold placeholder-white/10 focus:outline-none text-white/95 cursor-default"
                style={{ fontFamily: "Inter, sans-serif" }}
              />
              <button onClick={() => setShowBuySelector(true)}
                className="flex items-center gap-2 px-3 py-2.5 rounded-xl border transition-all hover:scale-105 flex-shrink-0"
                style={{ background: "rgba(201,162,39,0.08)", borderColor: "rgba(201,162,39,0.25)" }}>
                {buyToken && <TokenAvatar token={buyToken} />}
                <span className="font-bold text-white/90 text-sm">{buyToken?.symbol || "Select"}</span>
                <ChevronDown size={13} className="text-gold/50" />
              </button>
            </div>
            {buyPrice && !buyPrice.loading && (
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-white/30">{formatPrice(buyPrice.usd)}</span>
                <span className={`text-xs ${(buyPrice.usd_24h_change ?? 0) >= 0 ? "text-green-400/70" : "text-red-400/70"}`}>
                  {(buyPrice.usd_24h_change ?? 0) >= 0 ? "+" : ""}{(buyPrice.usd_24h_change ?? 0).toFixed(2)}% 24h
                </span>
              </div>
            )}
          </div>

          {/* Quote details */}
          {priceData && !priceError && (
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
              className="rounded-xl p-3.5 mb-4 space-y-2"
              style={{ background: "rgba(0,0,0,0.25)", border: "1px solid rgba(201,162,39,0.08)" }}>
              {([
                ["Rate", `1 ${sellToken?.symbol} = ${parseFloat(priceData.price).toFixed(6)} ${buyToken?.symbol}`],
                ["Price Impact", `~${parseFloat(priceData.estimatedPriceImpact || "0").toFixed(2)}%`,
                  parseFloat(priceData.estimatedPriceImpact) > 5 ? "text-red-400" : "text-green-400"],
                ["Platform Fee", "1%", "text-white/60"],
                ...(priceData.sources ? [["Route", getTopSources(priceData.sources), "text-white/60 text-right max-w-[55%] truncate"]] : []),
              ] as [string, string, string?][]).map(([label, val, cls]) => (
                <div key={label} className="flex items-center justify-between text-xs">
                  <span className="text-white/35">{label}</span>
                  <span className={cls ?? "text-white/70"}>{val}</span>
                </div>
              ))}
            </motion.div>
          )}

          {priceError && (
            <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl mb-4 text-xs text-red-400"
              style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)" }}>
              <AlertCircle size={13} />{priceError}
            </div>
          )}

          {txReceipt && (
            <div className="flex items-center justify-between px-3 py-2.5 rounded-xl mb-4 text-xs text-green-400"
              style={{ background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.2)" }}>
              <span>Transaction confirmed!</span>
              <a href={`${explorerBase}/tx/${txHash}`} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-green-300">
                View <ExternalLink size={11} />
              </a>
            </div>
          )}

          {!isConnected ? (
            <button onClick={() => open()}
              className="btn-gold w-full py-4 rounded-xl font-bold font-royal text-base tracking-wide">
              Connect Wallet
            </button>
          ) : needsApproval ? (
            <button onClick={handleApprove} disabled={isApproving}
              className="btn-gold w-full py-4 rounded-xl font-bold font-royal text-base disabled:opacity-50">
              {isApproving ? "Approving…" : `Approve ${sellToken?.symbol}`}
            </button>
          ) : (
            <button
              onClick={handleSwap}
              disabled={!priceData || isSwapping || isWaitingTx || isLoadingPrice || !sellAmount || parseFloat(sellAmount) <= 0 || !isChainSupported}
              className="btn-gold w-full py-4 rounded-xl font-bold font-royal text-base disabled:opacity-40">
              {isSwapping || isWaitingTx ? "Processing…" : "Swap Now"}
            </button>
          )}

          <p className="text-center text-xs text-white/20 mt-3">
            1% platform fee · Powered by 0x Protocol · 50+ DEX sources
          </p>
        </div>

        {/* Live price cards */}
        <div className="mt-6 grid grid-cols-3 gap-3">
          {[
            { symbol: "ETH", name: "Ethereum", logo: "https://assets.trustwallet.com/blockchains/ethereum/info/logo.png" },
            { symbol: "SHIB", name: "Shiba Inu", logo: "https://assets.coingecko.com/coins/images/11939/small/shiba.png" },
            { symbol: "BONE", name: "Bone", logo: "https://assets.coingecko.com/coins/images/16916/small/bone_icon.png" },
          ].map((t) => {
            const p = prices[t.symbol];
            const pos = (p?.usd_24h_change ?? 0) >= 0;
            return (
              <div key={t.symbol} className="rounded-xl p-3 text-center"
                style={{ background: "rgba(201,162,39,0.04)", border: "1px solid rgba(201,162,39,0.1)" }}>
                <img src={t.logo} alt={t.symbol} className="w-6 h-6 rounded-full mx-auto mb-1.5"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                <div className="text-xs font-bold text-white/80">{t.symbol}</div>
                <div className="text-xs font-mono text-white/70 mt-0.5">{p?.loading ? "…" : formatPrice(p?.usd ?? 0)}</div>
                <div className={`text-xs mt-0.5 ${pos ? "text-green-400" : "text-red-400"}`}>
                  {!p?.loading ? `${pos ? "+" : ""}${(p?.usd_24h_change ?? 0).toFixed(2)}%` : ""}
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Token selectors — inside outer div, never adjacent */}
      <AnimatePresence>
        {showSellSelector && (
          <TokenSelector
            chainId={chainId}
            selected={sellToken}
            onSelect={(t) => { setSellToken(t); if (t.address === buyToken?.address) setBuyToken(null); }}
            onClose={() => setShowSellSelector(false)}
          />
        )}
        {showBuySelector && (
          <TokenSelector
            chainId={chainId}
            selected={buyToken}
            onSelect={(t) => { setBuyToken(t); if (t.address === sellToken?.address) setSellToken(null); }}
            onClose={() => setShowBuySelector(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
