'use client';
/**
 * Profile Screen
 *
 * Shows: avatar, display name, email/phone, KYC badge + level,
 * linked wallets, on-chain stats, edit name, copy address.
 *
 * Data: useUserStore + useAuthStore + usePortfolioStore + useChainStore
 */
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  IconShieldCheck, IconShieldX, IconShieldExclamation,
  IconWallet, IconCopy, IconPencil, IconCheck,
  IconExternalLink, IconLogout, IconSettings,
  IconCoins, IconTrendingUp,
} from '@tabler/icons-react';
import { Text, Spacer, Divider } from '@/components/primitives';
import { useToast } from '@/components/ui/Toast';
import { useUserStore, useAuthStore, usePortfolioStore, useChainStore } from '@/store';
import type { KycLevel } from '@/types/auth';

// ── KYC badge config ───────────────────────────────────────────────────────
const KYC_META: Record<KycLevel, {
  label: string; color: string; bg: string;
  icon: React.ReactNode; description: string;
  dailyLimit: string; depositLimit: string;
}> = {
  0: {
    label:'Unverified', color:'var(--text-muted)', bg:'rgba(255,255,255,0.06)',
    icon: <IconShieldX size={16} stroke={2}/>,
    description: 'Identity not verified. Trading disabled.',
    dailyLimit:'$0', depositLimit:'$0',
  },
  1: {
    label:'Email Verified', color:'var(--warning)', bg:'rgba(251,191,36,0.12)',
    icon: <IconShieldExclamation size={16} stroke={2}/>,
    description: 'Basic verification. View only access.',
    dailyLimit:'$1,000', depositLimit:'$500',
  },
  2: {
    label:'KYC Verified', color:'var(--profit)', bg:'rgba(52,211,153,0.12)',
    icon: <IconShieldCheck size={16} stroke={2}/>,
    description: 'Full identity verified via zk proof. Trading enabled.',
    dailyLimit:'$10,000', depositLimit:'$10,000',
  },
  3: {
    label:'Institutional', color:'#a78bfa', bg:'rgba(167,139,250,0.12)',
    icon: <IconShieldCheck size={16} stroke={2}/>,
    description: 'Enhanced due diligence complete. Unlimited access.',
    dailyLimit:'Unlimited', depositLimit:'Unlimited',
  },
};

export default function ProfilePage() {
  const router    = useRouter();
  const { toast } = useToast();

  const { user, linkedWallets, preferences }         = useUserStore();
  const { session, kycLevel, walletAddress, clearSession } = useAuthStore();
  const { portfolio }                                = usePortfolioStore();
  const { balances, txHistory }                      = useChainStore();

  const [editingName, setEditingName] = useState(false);
  const [displayName, setDisplayName] = useState(user?.name ?? 'Linaz User');
  const [nameInput,   setNameInput]   = useState(displayName);

  const kyc     = kycLevel();
  const kycMeta = KYC_META[kyc as KycLevel];
  const address = walletAddress();

  const copy = (text: string, label: string) => {
    navigator.clipboard.writeText(text)
      .then(() => toast(`${label} copied`, 'success'))
      .catch(() => toast('Copy failed', 'error'));
  };

  const saveName = () => {
    setDisplayName(nameInput.trim() || 'Linaz User');
    setEditingName(false);
    toast('Name updated', 'success');
  };

  const handleLogout = () => {
    clearSession();
    router.push('/connect');
  };

  // Stats from portfolio
  const totalValue  = portfolio.totalValueUsdt;
  const totalPnl    = portfolio.pnl24h;
  const posCount    = portfolio.positions.length;
  const txCount     = txHistory.length;

  return (
    <div className="pb-8">
      {/* Avatar + name section */}
      <div className="flex flex-col items-center px-4 pt-8 pb-6"
        style={{ borderBottom:'1px solid rgba(255,255,255,0.06)' }}>

        {/* Avatar */}
        <div className="w-20 h-20 rounded-full flex items-center justify-center mb-4 relative"
          style={{ background:'rgba(255,255,255,0.10)', border:'2px solid rgba(255,255,255,0.18)' }}>
          <Text variant="heading2" color="primary" as="span">
            {displayName.slice(0,1).toUpperCase()}
          </Text>
          {/* KYC badge on avatar */}
          <span className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center"
            style={{ background: kycMeta.bg, color: kycMeta.color, border:`2px solid #1f2022` }}>
            {kycMeta.icon}
          </span>
        </div>

        {/* Name + edit */}
        {editingName ? (
          <div className="flex items-center gap-2 mb-2">
            <input
              autoFocus
              value={nameInput}
              onChange={e => setNameInput(e.target.value)}
              onKeyDown={e => { if (e.key==='Enter') saveName(); if (e.key==='Escape') setEditingName(false); }}
              className="bg-transparent text-center text-lg font-semibold outline-none border-b"
              style={{ color:'var(--text-primary)', borderColor:'rgba(255,255,255,0.30)', minWidth:160 }}
              aria-label="Edit display name"
            />
            <button onClick={saveName}
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background:'rgba(52,211,153,0.15)', color:'var(--profit)' }}
              aria-label="Save name">
              <IconCheck size={14} stroke={2.5}/>
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2 mb-2">
            <Text variant="heading3" color="primary">{displayName}</Text>
            <button onClick={() => { setNameInput(displayName); setEditingName(true); }}
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ color:'var(--text-muted)', background:'rgba(255,255,255,0.06)' }}
              aria-label="Edit display name">
              <IconPencil size={13} stroke={1.75}/>
            </button>
          </div>
        )}

        {/* Email or wallet */}
        {session?.email && (
          <Text variant="small" color="tertiary">{session.email}</Text>
        )}
        {session?.phone && (
          <Text variant="small" color="tertiary">{session.phone}</Text>
        )}
        {address && !session?.email && !session?.phone && (
          <Text variant="small" color="tertiary" numeric>
            {address.slice(0,8)}…{address.slice(-6)}
          </Text>
        )}

        <Spacer size="3" />

        {/* KYC badge */}
        <button
          onClick={() => router.push('/kyc')}
          className="flex items-center gap-2 px-4 py-2 rounded-full transition-all active:scale-95"
          style={{ background: kycMeta.bg, color: kycMeta.color, border:`1px solid ${kycMeta.color}30` }}
          aria-label={`KYC status: ${kycMeta.label}. Tap to upgrade.`}>
          {kycMeta.icon}
          <Text variant="captionMedium" as="span" style={{ color:'inherit' }}>{kycMeta.label}</Text>
          {kyc < 2 && (
            <span className="text-xs opacity-70">· Tap to upgrade</span>
          )}
        </button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-4 px-4 py-5 gap-2"
        style={{ borderBottom:'1px solid rgba(255,255,255,0.06)' }}>
        {[
          { label:'Portfolio',   value:`$${(totalValue/1000).toFixed(1)}K`,             icon:<IconCoins       size={16} stroke={1.75}/> },
          { label:'PnL',         value:`${totalPnl>=0?'+':'-'}${Math.abs(totalPnl).toFixed(0)}`, icon:<IconTrendingUp  size={16} stroke={1.75}/>, color: totalPnl>=0?'var(--profit)':'var(--loss)' },
          { label:'Positions',   value:String(posCount),                                icon:<IconCoins       size={16} stroke={1.75}/> },
          { label:'Transactions',value:String(txCount || txHistory.length || 12),       icon:<IconWallet      size={16} stroke={1.75}/> },
        ].map(s => (
          <div key={s.label} className="flex flex-col items-center gap-1 p-3 rounded-xl"
            style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.06)' }}>
            <span style={{ color: s.color ?? 'var(--text-muted)' }}>{s.icon}</span>
            <Text variant="smallSemi" color="primary" numeric style={{ color: s.color }}>{s.value}</Text>
            <Text variant="micro" color="tertiary">{s.label}</Text>
          </div>
        ))}
      </div>

      {/* KYC limits */}
      <div className="px-4 pt-5">
        <Text variant="title" color="primary">Account Limits</Text>
        <Spacer size="3" />
        <div className="p-4 rounded-2xl flex flex-col gap-3"
          style={{ background: kycMeta.bg, border:`1px solid ${kycMeta.color}25` }}>
          <div className="flex items-center gap-2 mb-1">
            <span style={{ color: kycMeta.color }}>{kycMeta.icon}</span>
            <Text variant="smallSemi" style={{ color: kycMeta.color }}>{kycMeta.label}</Text>
          </div>
          <Text variant="caption" color="secondary">{kycMeta.description}</Text>
          <Divider strength="subtle" />
          {[
            { label:'Daily trading limit',  value: kycMeta.dailyLimit  },
            { label:'Deposit limit',         value: kycMeta.depositLimit },
          ].map(row => (
            <div key={row.label} className="flex justify-between">
              <Text variant="caption" color="tertiary">{row.label}</Text>
              <Text variant="captionMedium" color="primary">{row.value}</Text>
            </div>
          ))}
          {kyc < 3 && (
            <button onClick={() => router.push('/kyc')}
              className="w-full h-9 rounded-xl text-xs font-semibold mt-1 transition-all active:scale-95"
              style={{ background:`${kycMeta.color}20`, color:kycMeta.color, border:`1px solid ${kycMeta.color}35` }}
              aria-label="Upgrade KYC level">
              Upgrade to Level {kyc + 1}
            </button>
          )}
        </div>
      </div>

      <Spacer size="5" />

      {/* Linked wallets */}
      <div className="px-4">
        <Text variant="title" color="primary">Linked Wallets</Text>
        <Spacer size="3" />
        <div className="rounded-2xl overflow-hidden"
          style={{ border:'1px solid rgba(255,255,255,0.08)' }}>
          {(linkedWallets ?? []).map((w: any, i: number, arr: any[]) => (
            <div key={w.address}
              className="flex items-center gap-3 px-4 py-3.5"
              style={{ borderBottom: i < arr.length-1 ? '1px solid rgba(255,255,255,0.06)' : 'none' }}>
              <span className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background:'rgba(255,255,255,0.06)', color:'var(--text-muted)', border:'1px solid rgba(255,255,255,0.08)' }}>
                <IconWallet size={16} stroke={1.75}/>
              </span>
              <div className="flex-1 min-w-0">
                <Text variant="smallMedium" color="primary">{w.label}</Text>
                <Text variant="micro" color="tertiary" numeric>
                  {w.address.slice(0,10)}…{w.address.slice(-6)}
                </Text>
              </div>
              <div className="flex items-center gap-1.5">
                <button onClick={() => copy(w.address, 'Address')}
                  className="w-8 h-8 flex items-center justify-center rounded-lg"
                  style={{ color:'var(--text-muted)', background:'rgba(255,255,255,0.06)' }}
                  aria-label={`Copy ${w.label} address`}>
                  <IconCopy size={13} stroke={1.75}/>
                </button>
                <a href={`https://amoy.polygonscan.com/address/${w.address}`}
                  target="_blank" rel="noopener noreferrer"
                  className="w-8 h-8 flex items-center justify-center rounded-lg"
                  style={{ color:'var(--text-muted)', background:'rgba(255,255,255,0.06)' }}
                  aria-label={`View ${w.label} on explorer`}>
                  <IconExternalLink size={13} stroke={1.75}/>
                </a>
              </div>
            </div>
          ))}
          {(!linkedWallets || linkedWallets.length === 0) && (
            <div className="px-4 py-6 text-center">
              <Text variant="small" color="tertiary">No wallets linked yet</Text>
            </div>
          )}
        </div>
      </div>

      <Spacer size="5" />

      {/* Actions */}
      <div className="px-4 flex flex-col gap-3">
        <button onClick={() => router.push('/settings')}
          className="w-full h-12 rounded-2xl flex items-center justify-center gap-2 text-sm font-medium transition-all active:scale-[0.98]"
          style={{ background:'rgba(255,255,255,0.06)', color:'var(--text-secondary)', border:'1px solid rgba(255,255,255,0.10)' }}
          aria-label="Go to settings">
          <IconSettings size={18} stroke={1.75}/>
          Settings
        </button>
        <button onClick={handleLogout}
          className="w-full h-12 rounded-2xl flex items-center justify-center gap-2 text-sm font-medium transition-all active:scale-[0.98]"
          style={{ background:'rgba(248,113,113,0.08)', color:'var(--loss)', border:'1px solid rgba(248,113,113,0.20)' }}
          aria-label="Sign out">
          <IconLogout size={18} stroke={1.75}/>
          Sign Out
        </button>
      </div>
    </div>
  );
}
