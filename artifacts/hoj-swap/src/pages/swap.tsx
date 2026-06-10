import { useState, useEffect, useCallback } from "react";
import { useAccount, useChainId, useSendTransaction, useWaitForTransactionReceipt, usePublicClient } from "wagmi";
import { useAppKit } from "@reown/appkit/react";
import { parseUnits, formatUnits, encodeFunctionData } from "viem";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpDown, Settings, Info, ExternalLink, AlertCircle, ChevronDown, RotateCcw } from "lucide-react";
import { TOKEN_LIST, type Token, NATIVE_TOKEN_ADDRESS } from "@/lib/tokens";
import { getSwapPrice, getSwapQuote, getTopSources } from "@/lib/zerox";
import { CHAIN_METADATA } from "@/lib/chains";
import TokenSelector from "@/components/TokenSelector";
import { useToast } from "@/hooks/use-toast";

const ERC20_ABI = [{
  name: "allowance",
  type: "function",
  inputs: [{ name: "owner", type: "address" }, { name: "spender", type: "address" }],
  outputs: [{ name: "", type: "uint256" }],
  stateMutability: "view",
}, {
  name: "approve",
  type: "function",
  inputs: [{ name: "spender", type: "address" }, { name: "amount", type: "uint256" }],
  outputs: [{ name: "", type: "bool" }],
  stateMutability: "nonpayable",
}] as const;

export default function SwapPage() {
  const chainId = useChainId();
  const { address, isConnected } = useAccount();
  const { open } = useAppKit();
  const publicClient = usePublicClient();
  const { toast } = useToast();

  const chainTokens = TOKEN_LIST.filter((t) => t.chainId === chainId);

  const [sellToken, setSellToken] = useState<Token | null>(chainTokens[0] || null);
  const [buyToken, setBuyToken] = useState<Token | null>(chainTokens[1] || null);
  const [sellAmount, setSellAmount] = useState("");
  const [buyAmount, setBuyAmount] = useState("");
  const [quote, setQuote] = useState<any>(null);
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

  // Reset on chain change
  useEffect(() => {
    const tokens = TOKEN_LIST.filter((t) => t.chainId === chainId);
    setSellToken(tokens[0] || null);
    setBuyToken(tokens[1] || null);
    setSellAmount("");
    setBuyAmount("");
    setQuote(null);
    setPriceData(null);
  }, [chainId]);

  // Fetch price quote
  const fetchPrice = useCallback(async () => {
    if (!sellToken || !buyToken || !sellAmount || parseFloat(sellAmount) <= 0) {
      setBuyAmount("");
      setPriceData(null);
      return;
    }
    setIsLoadingPrice(true);
    setPriceError(null);
    try {
      const sellAmountWei = parseUnits(sellAmount, sellToken.decimals).toString();
      const data = await getSwapPrice({
        chainId,
        sellToken: sellToken.address,
        buyToken: buyToken.address,
        sellAmount: sellAmountWei,
        taker: address,
        slippagePercentage: slippage / 100,
      });
      setPriceData(data);
      const formatted = formatUnits(BigInt(data.buyAmount), buyToken.decimals);
      setBuyAmount(parseFloat(formatted).toFixed(6));
    } catch (e: any) {
      setPriceError(e.message || "Failed to fetch price");
      setBuyAmount("");
    } finally {
      setIsLoadingPrice(false);
    }
  }, [sellToken, buyToken, sellAmount, chainId, address, slippage]);

  useEffect(() => {
    const debounce = setTimeout(fetchPrice, 600);
    return () => clearTimeout(debounce);
  }, [fetchPrice]);

  // Check approval
  useEffect(() => {
    async function checkApproval() {
      if (!sellToken || sellToken.address === NATIVE_TOKEN_ADDRESS || !address || !priceData?.allowanceTarget || !publicClient) {
        setNeedsApproval(false);
        return;
      }
      try {
        const allowance = await publicClient.readContract({
          address: sellToken.address as `0x${string}`,
          abi: ERC20_ABI,
          functionName: "allowance",
          args: [address, priceData.allowanceTarget],
        });
        const sellAmountWei = parseUnits(sellAmount || "0", sellToken.decimals);
        setNeedsApproval(allowance < sellAmountWei);
      } catch {
        setNeedsApproval(false);
      }
    }
    checkApproval();
  }, [sellToken, address, priceData, sellAmount, publicClient]);

  async function handleApprove() {
    if (!sellToken || !priceData?.allowanceTarget || !address) return;
    setIsApproving(true);
    try {
      const data = encodeFunctionData({
        abi: ERC20_ABI,
        functionName: "approve",
        args: [priceData.allowanceTarget as `0x${string}`, BigInt("0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff")],
      });
      const hash = await sendTransactionAsync({
        to: sellToken.address as `0x${string}`,
        data,
      });
      setTxHash(hash);
      toast({ title: "Approval submitted", description: `Tx: ${hash.slice(0, 10)}...` });
    } catch (e: any) {
      toast({ title: "Approval failed", description: e.message, variant: "destructive" });
    } finally {
      setIsApproving(false);
    }
  }

  async function handleSwap() {
    if (!sellToken || !buyToken || !address || !sellAmount) return;
    setIsSwapping(true);
    try {
      const sellAmountWei = parseUnits(sellAmount, sellToken.decimals).toString();
      const swapQuote = await getSwapQuote({
        chainId,
        sellToken: sellToken.address,
        buyToken: buyToken.address,
        sellAmount: sellAmountWei,
        taker: address,
        slippagePercentage: slippage / 100,
      });
      const hash = await sendTransactionAsync({
        to: swapQuote.to as `0x${string}`,
        data: swapQuote.data as `0x${string}`,
        value: BigInt(swapQuote.value || "0"),
        gas: BigInt(swapQuote.gas),
      });
      setTxHash(hash);
      toast({ title: "Swap submitted!", description: `View on explorer` });
    } catch (e: any) {
      toast({ title: "Swap failed", description: e.message, variant: "destructive" });
    } finally {
      setIsSwapping(false);
    }
  }

  function flipTokens() {
    setSellToken(buyToken);
    setBuyToken(sellToken);
    setSellAmount(buyAmount);
    setBuyAmount("");
    setQuote(null);
    setPriceData(null);
  }

  const chainMeta = CHAIN_METADATA[chainId];

  return (
    <div className="relative z-10 min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-lg mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="text-center mb-8">
            <h1 className="font-royal text-3xl font-bold text-gold-gradient mb-2">Swap Tokens</h1>
            <p className="text-amber-100/40 text-sm">Best-route execution via 0x Protocol</p>
          </div>

          <div className="glass-card rounded-2xl p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                {chainMeta && (
                  <span className="text-xs px-2.5 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold/80">
                    {chainMeta.name}
                  </span>
                )}
              </div>
              <button
                onClick={() => setShowSettings((s) => !s)}
                className="p-2 rounded-lg text-amber-100/40 hover:text-gold transition-colors border border-transparent hover:border-gold/20"
              >
                <Settings size={16} />
              </button>
            </div>

            {/* Settings Panel */}
            <AnimatePresence>
              {showSettings && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="bg-black/30 rounded-xl p-4 mb-4 border border-gold/10">
                    <div className="text-xs text-gold/60 font-royal uppercase tracking-wider mb-3">Slippage Tolerance</div>
                    <div className="flex gap-2">
                      {[0.1, 0.5, 1.0].map((s) => (
                        <button
                          key={s}
                          onClick={() => setSlippage(s)}
                          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                            slippage === s
                              ? "bg-gold/20 border border-gold/50 text-gold"
                              : "border border-gold/10 text-amber-100/50 hover:border-gold/30"
                          }`}
                        >
                          {s}%
                        </button>
                      ))}
                      <div className="flex-1 relative">
                        <input
                          type="number"
                          value={slippage}
                          onChange={(e) => setSlippage(parseFloat(e.target.value) || 0.5)}
                          className="w-full bg-black/30 border border-gold/15 rounded-lg px-3 py-1.5 text-sm text-amber-100/80 text-right focus:outline-none focus:border-gold/40"
                          min="0.01"
                          max="50"
                          step="0.1"
                        />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-amber-100/40">%</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Sell */}
            <div className="token-input p-4 mb-2">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-amber-100/40">You Pay</span>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  placeholder="0.0"
                  value={sellAmount}
                  onChange={(e) => setSellAmount(e.target.value)}
                  className="flex-1 bg-transparent text-2xl font-bold text-amber-100/90 placeholder-amber-100/20 focus:outline-none"
                />
                <button
                  onClick={() => setShowSellSelector(true)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gold/10 border border-gold/25 hover:border-gold/50 transition-all"
                >
                  {sellToken?.logoURI && (
                    <img src={sellToken.logoURI} alt={sellToken.symbol} className="w-5 h-5 rounded-full" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                  )}
                  <span className="font-bold text-amber-100/90 text-sm">{sellToken?.symbol || "Select"}</span>
                  <ChevronDown size={14} className="text-gold/50" />
                </button>
              </div>
            </div>

            {/* Flip */}
            <div className="flex justify-center -my-1 relative z-10">
              <button onClick={flipTokens} className="swap-arrow-btn">
                <ArrowUpDown size={15} />
              </button>
            </div>

            {/* Buy */}
            <div className="token-input p-4 mt-2 mb-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-amber-100/40">You Receive</span>
                {isLoadingPrice && (
                  <div className="flex items-center gap-1.5 text-xs text-gold/50">
                    <RotateCcw size={12} className="animate-spin" />
                    Fetching route...
                  </div>
                )}
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  placeholder="0.0"
                  value={buyAmount}
                  readOnly
                  className="flex-1 bg-transparent text-2xl font-bold text-amber-100/90 placeholder-amber-100/20 focus:outline-none cursor-default"
                />
                <button
                  onClick={() => setShowBuySelector(true)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gold/10 border border-gold/25 hover:border-gold/50 transition-all"
                >
                  {buyToken?.logoURI && (
                    <img src={buyToken.logoURI} alt={buyToken.symbol} className="w-5 h-5 rounded-full" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                  )}
                  <span className="font-bold text-amber-100/90 text-sm">{buyToken?.symbol || "Select"}</span>
                  <ChevronDown size={14} className="text-gold/50" />
                </button>
              </div>
            </div>

            {/* Price info */}
            {priceData && !priceError && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="bg-black/20 rounded-xl p-3 mb-4 space-y-2 text-xs"
              >
                <div className="flex justify-between">
                  <span className="text-amber-100/40">Rate</span>
                  <span className="text-amber-100/70">
                    1 {sellToken?.symbol} = {(parseFloat(priceData.price)).toFixed(6)} {buyToken?.symbol}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-amber-100/40">Price Impact</span>
                  <span className={parseFloat(priceData.estimatedPriceImpact) > 5 ? "text-red-400" : "text-green-400"}>
                    ~{parseFloat(priceData.estimatedPriceImpact || "0").toFixed(2)}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-amber-100/40">Platform Fee</span>
                  <span className="text-amber-100/60">1%</span>
                </div>
                {priceData.sources && (
                  <div className="flex justify-between">
                    <span className="text-amber-100/40">Route</span>
                    <span className="text-amber-100/60 text-right max-w-[200px] truncate">
                      {getTopSources(priceData.sources)}
                    </span>
                  </div>
                )}
              </motion.div>
            )}

            {/* Error */}
            {priceError && (
              <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-red-500/10 border border-red-500/20 mb-4 text-xs text-red-400">
                <AlertCircle size={14} />
                {priceError}
              </div>
            )}

            {/* Tx success */}
            {txReceipt && (
              <div className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-green-500/10 border border-green-500/20 mb-4 text-xs text-green-400">
                <span>Transaction confirmed!</span>
                <a
                  href={`https://${chainId === 8453 ? "basescan.org" : chainId === 109 ? "shibariumscan.io" : chainId === 25 ? "cronoscan.com" : "etherscan.io"}/tx/${txHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 hover:text-green-300 transition-colors"
                >
                  View <ExternalLink size={12} />
                </a>
              </div>
            )}

            {/* Action Button */}
            {!isConnected ? (
              <button
                onClick={() => open()}
                className="btn-gold w-full py-4 rounded-xl font-bold font-royal text-base"
              >
                Connect Wallet
              </button>
            ) : needsApproval ? (
              <button
                onClick={handleApprove}
                disabled={isApproving}
                className="btn-gold w-full py-4 rounded-xl font-bold font-royal text-base disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isApproving ? "Approving..." : `Approve ${sellToken?.symbol}`}
              </button>
            ) : (
              <button
                onClick={handleSwap}
                disabled={!priceData || isSwapping || isWaitingTx || isLoadingPrice || !sellAmount || parseFloat(sellAmount) <= 0}
                className="btn-gold w-full py-4 rounded-xl font-bold font-royal text-base disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {isSwapping || isWaitingTx ? "Processing..." : "Swap Now"}
              </button>
            )}
          </div>

          <p className="text-center text-xs text-amber-100/25 mt-4">
            1% platform fee applied to all swaps · Powered by 0x Protocol
          </p>
        </motion.div>
      </div>

      {/* Token Selectors */}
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
