'use client';
import React, { useState } from 'react';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { WalletOverview } from '@/components/wallet/WalletOverview';
import { SpotWallet } from '@/components/wallet/SpotWallet';
import { TransactionHistory } from '@/components/wallet/TransactionHistory';
import { BottomSheet } from '@/components/shared/BottomSheet';
import { Button } from '@/components/shared/Button';
import { Input } from '@/components/shared/Input';
import type { NavTab } from '@/components/layout/BottomNav';

type WalletSection = 'spot' | 'history';

export default function WalletPage() {
  const [activeTab, setActiveTab] = useState<NavTab>('wallet');
  const [section, setSection] = useState<WalletSection>('spot');
  const [depositOpen, setDepositOpen] = useState(false);
  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const [transferOpen, setTransferOpen] = useState(false);

  return (
    <PageWrapper activeTab={activeTab} onTabChange={setActiveTab}>
      <div className="pb-6">
        {/* Wallet overview card */}
        <WalletOverview
          spotBalance={33_608.42}
          fundingBalance={9_404.80}
          pnl24h={1_284.30}
          onDeposit={() => setDepositOpen(true)}
          onWithdraw={() => setWithdrawOpen(true)}
          onTransfer={() => setTransferOpen(true)}
          onHistory={() => setSection('history')}
        />

        {/* Section tabs */}
        <div className="flex items-center gap-1 px-4 mt-4 mb-1">
          {(['spot', 'history'] as WalletSection[]).map(s => (
            <button key={s} onClick={() => setSection(s)}
              className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${section === s ? 'bg-sage-500/20 text-sage-300 border border-sage-500/30' : 'text-charcoal-500 hover:text-charcoal-300'}`}>
              {s === 'spot' ? 'Spot Wallet' : 'History'}
            </button>
          ))}
        </div>

        {section === 'spot'    && <SpotWallet onAssetPress={id => console.log('Asset:', id)} />}
        {section === 'history' && <TransactionHistory />}
      </div>

      {/* Deposit Sheet */}
      <BottomSheet open={depositOpen} onClose={() => setDepositOpen(false)} title="Deposit Crypto">
        <div className="space-y-4 pb-4">
          <div className="p-4 rounded-2xl bg-midnight-800 border border-midnight-700 flex flex-col items-center gap-3">
            <div className="w-40 h-40 bg-white rounded-xl flex items-center justify-center">
              <div className="w-32 h-32 bg-charcoal-900 rounded-lg grid grid-cols-8 grid-rows-8 gap-px p-1">
                {Array.from({ length: 64 }).map((_, i) => (
                  <div key={i} className={`rounded-[1px] ${Math.random() > 0.5 ? 'bg-charcoal-900' : 'bg-white'}`} />
                ))}
              </div>
            </div>
            <p className="text-xs text-charcoal-500 text-center">Scan to get your deposit address</p>
          </div>
          <div className="flex items-center gap-2 bg-midnight-800 rounded-xl px-4 py-3 border border-midnight-700">
            <p className="flex-1 text-xs font-mono text-charcoal-400 truncate">0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984</p>
            <button className="text-xs text-azure-400 hover:text-azure-300 flex-shrink-0">Copy</button>
          </div>
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30">
            <p className="text-xs text-amber-400">⚠ Only send on ERC-20 network. Wrong network = lost funds.</p>
          </div>
        </div>
      </BottomSheet>

      {/* Withdraw Sheet */}
      <BottomSheet open={withdrawOpen} onClose={() => setWithdrawOpen(false)} title="Withdraw">
        <div className="space-y-4 pb-4">
          <Input label="Recipient Address" placeholder="0x..." />
          <Input label="Amount" type="number" placeholder="0.00" rightElement={<span className="text-xs text-charcoal-500">USDT</span>} />
          <div className="flex gap-1">
            {[25, 50, 75, 100].map(p => (
              <button key={p} className="flex-1 py-1.5 rounded-lg text-xs font-medium text-charcoal-500 bg-midnight-800 border border-midnight-700 hover:border-midnight-500 transition-all">{p}%</button>
            ))}
          </div>
          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30">
            <p className="text-xs text-red-400">⚠ Verify address carefully. Transactions are irreversible.</p>
          </div>
          <Button variant="amber" fullWidth size="lg">Preview Withdrawal</Button>
        </div>
      </BottomSheet>

      {/* Transfer Sheet */}
      <BottomSheet open={transferOpen} onClose={() => setTransferOpen(false)} title="Internal Transfer">
        <div className="space-y-4 pb-4">
          <div className="flex gap-2">
            {(['Spot → Funding', 'Funding → Spot'] as const).map(d => (
              <button key={d} className="flex-1 py-2.5 rounded-xl text-xs font-medium border border-midnight-600 text-charcoal-400 hover:border-sage-500/40 hover:text-sage-400 transition-all">{d}</button>
            ))}
          </div>
          <Input label="Amount" type="number" placeholder="0.00" rightElement={<span className="text-xs text-charcoal-500">USDT</span>} />
          <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
            <span className="text-xs text-emerald-400">✓ Instant transfer · No fees</span>
          </div>
          <Button variant="primary" fullWidth size="lg">Confirm Transfer</Button>
        </div>
      </BottomSheet>
    </PageWrapper>
  );
}
