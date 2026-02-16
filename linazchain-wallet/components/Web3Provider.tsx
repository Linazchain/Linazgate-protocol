"use client"
import React, { useEffect, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { WagmiProvider } from 'wagmi';
import { mainnet, polygonAmoy } from 'wagmi/chains';
import { RainbowKitProvider, getDefaultConfig, darkTheme } from '@rainbow-me/rainbowkit';
import '@rainbow-me/rainbowkit/styles.css';

// Create config outside component to avoid recreating on each render
const config = getDefaultConfig({
  appName: 'LINAZ_GATE',
  projectId: 'YOUR_PROJECT_ID', 
  chains: [polygonAmoy, mainnet],
  ssr: true,
});

// Create query client with default options to prevent SSR issues
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Prevent queries from running on the server
      enabled: typeof window !== 'undefined',
    },
  },
});

export function Web3Provider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Prevent hydration mismatch by showing loading state until mounted
  if (!mounted) {
    return <div className="min-h-screen bg-black" />;
  }

  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider theme={darkTheme()}>
          {children}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
