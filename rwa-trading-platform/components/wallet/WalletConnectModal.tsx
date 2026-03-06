'use client';

import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useWalletStore } from '@/store/walletStore';

interface WalletConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type WalletId = 'metamask' | 'walletconnect' | 'trust' | 'coinbase' | 'ledger' | 'trezor';

interface WalletOption {
  id: WalletId;
  name: string;
  icon: string;
}

const wallets: WalletOption[] = [
  { id: 'metamask', name: 'MetaMask', icon: '🦊' },
  { id: 'walletconnect', name: 'WalletConnect', icon: '🔗' },
  { id: 'trust', name: 'Trust Wallet', icon: '🛡️' },
  { id: 'coinbase', name: 'Coinbase Wallet', icon: '📱' },
  { id: 'ledger', name: 'Ledger', icon: '💻' },
  { id: 'trezor', name: 'Trezor', icon: '🔒' },
];

export default function WalletConnectModal({ isOpen, onClose }: WalletConnectModalProps) {
  const [connecting, setConnecting] = useState<WalletId | null>(null);
  const { connect, error } = useWalletStore();

  if (!isOpen) return null;

  const handleConnect = async (walletId: WalletId) => {
    setConnecting(walletId);
    try {
      await connect(walletId);
      onClose();
    } catch (err) {
      console.error('Connection error:', err);
    } finally {
      setConnecting(null);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Connect Wallet</h2>
          <button className="modal-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        <div className="modal-body">
          <p className="text-muted text-sm mb-4">
            Choose how you want to connect your wallet to RWA Trading.
          </p>
          <div className="space-y-2">
            {wallets.map((wallet) => (
              <button
                key={wallet.id}
                className="w-full flex items-center gap-4 p-4 rounded-xl bg-glass-card hover:bg-opacity-80 transition-all active:scale-[0.98] border border-border-mid"
                onClick={() => handleConnect(wallet.id)}
                disabled={connecting !== null}
              >
                <span className="text-2xl">{wallet.icon}</span>
                <span className="flex-1 text-left font-medium text-text-primary">
                  {wallet.name}
                </span>
                {connecting === wallet.id && (
                  <div className="progress-circular w-5 h-5" />
                )}
              </button>
            ))}
          </div>
          {error && (
            <div className="mt-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
              {error}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
