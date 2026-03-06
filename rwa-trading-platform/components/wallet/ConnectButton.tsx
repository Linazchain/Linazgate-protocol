'use client';

import React, { useState } from 'react';
import { Wallet } from 'lucide-react';
import { useWalletStore } from '@/store/walletStore';
import WalletConnectModal from './WalletConnectModal';

export default function ConnectButton() {
  const [modalOpen, setModalOpen] = useState(false);
  const { connected, address, disconnect } = useWalletStore();

  if (connected && address) {
    return (
      <button
        onClick={disconnect}
        className="flex items-center gap-2 px-3 py-2 bg-glass-card rounded-lg border border-border-mid hover:bg-opacity-80 transition-all"
      >
        <span className="text-sm font-medium text-text-primary">
          {address.slice(0, 6)}...{address.slice(-4)}
        </span>
        <Wallet size={16} className="text-icon-action" />
      </button>
    );
  }

  return (
    <>
      <button
        onClick={() => setModalOpen(true)}
        className="flex items-center gap-2 px-4 py-2 bg-positive hover:bg-positive/90 text-charcoal-900 rounded-lg font-medium transition-all active:scale-95"
      >
        <Wallet size={18} />
        <span>Connect</span>
      </button>
      <WalletConnectModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
