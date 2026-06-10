import { createAppKit } from "@reown/appkit/react";
import { WagmiAdapter } from "@reown/appkit-adapter-wagmi";
import { mainnet, base, cronos } from "wagmi/chains";
import { shibarium } from "./chains";
import { REOWN_PROJECT_ID } from "./constants";

export const networks = [mainnet, base, shibarium, cronos] as const;

export const wagmiAdapter = new WagmiAdapter({
  networks,
  projectId: REOWN_PROJECT_ID,
  ssr: false,
});

export const appKit = createAppKit({
  adapters: [wagmiAdapter],
  networks,
  projectId: REOWN_PROJECT_ID,
  metadata: {
    name: "House of Joshi Swap",
    description: "The official multi-chain DEX and bridge for the House of Joshi ecosystem",
    url: "https://swap.thehouseofjoshi.com",
    icons: ["https://swap.thehouseofjoshi.com/joshi-logo.png"],
  },
  features: {
    analytics: false,
    email: false,
    socials: false,
  },
  themeMode: "dark",
  themeVariables: {
    "--w3m-accent": "#C9A227",
    "--w3m-border-radius-master": "4px",
    "--w3m-color-mix": "#000000",
    "--w3m-color-mix-strength": 40,
    "--w3m-font-family": "Inter, sans-serif",
  },
  enableWalletGuide: true,
});

export const wagmiConfig = wagmiAdapter.wagmiConfig;
