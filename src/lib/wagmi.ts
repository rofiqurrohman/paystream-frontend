import { http } from 'wagmi';
import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { baseSepolia, mantleSepoliaTestnet } from 'wagmi/chains';

export const config = getDefaultConfig({
  appName: 'Paydrip Web3',
  projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID!,
  chains: [baseSepolia, mantleSepoliaTestnet],
  transports: {
    [baseSepolia.id]: http(),
    [mantleSepoliaTestnet.id]: http(),
  },
  // Disable SSR for wallet/connect providers so browser-only APIs (indexedDB, window)
  // are not accessed during the Next.js server build/prerender.
  ssr: true,
});

// Export untuk digunakan di hooks
export const chains = config.chains;
