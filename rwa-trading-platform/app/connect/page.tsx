'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  IconMail, IconBrandGoogle, IconBrandApple,
  IconPhone, IconWallet, IconArrowRight,
} from '@tabler/icons-react';
import { Text, Spacer } from '@/components/primitives';
import { Spinner } from '@/components/ui/Spinner';
import { usePrivyAuth }     from '@/lib/auth/usePrivyAuth';
import { useWalletConnect } from '@/lib/auth/useWalletConnect';

export default function ConnectPage() {
  const router = useRouter();
  const { login }   = usePrivyAuth();
  const { connect } = useWalletConnect();
  const [loading, setLoading] = useState(false);

  const handleGuest = () => router.push('/home');

  const handleOAuth = async (provider: 'privy_google' | 'privy_apple') => {
    setLoading(true);
    await login(provider);
    router.push('/home');
    setLoading(false);
  };

  const handleWallet = async () => {
    setLoading(true);
    await connect();
    router.push('/home');
    setLoading(false);
  };

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center px-6"
      style={{ background: '#1f2022' }}>

      {/* Logo */}
      <div className="flex flex-col items-center mb-10">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
          style={{ background:'rgba(255,255,255,0.10)', border:'1px solid rgba(255,255,255,0.15)' }}>
          <Text variant="heading1" color="primary" as="span">L</Text>
        </div>
        <Text variant="heading2" color="primary">Welcome to Linaz</Text>
        <Spacer size="2" />
        <Text variant="small" color="tertiary" align="center" style={{ maxWidth: 260 }}>
          Trade any real-world asset. Any size. Instant settlement.
        </Text>
      </div>

      <div className="w-full flex flex-col gap-3" style={{ maxWidth: 320 }}>
        {/* Google */}
        <button onClick={() => handleOAuth('privy_google')} disabled={loading}
          className="w-full h-12 rounded-2xl flex items-center justify-center gap-3 font-semibold text-sm transition-all active:scale-[0.98]"
          style={{ background:'rgba(255,255,255,0.08)', color:'var(--text-primary)', border:'1px solid rgba(255,255,255,0.12)' }}>
          {loading ? <Spinner size="sm"/> : <><IconBrandGoogle size={20} stroke={1.75}/>Continue with Google</>}
        </button>

        {/* Apple */}
        <button onClick={() => handleOAuth('privy_apple')} disabled={loading}
          className="w-full h-12 rounded-2xl flex items-center justify-center gap-3 font-semibold text-sm transition-all active:scale-[0.98]"
          style={{ background:'rgba(255,255,255,0.06)', color:'var(--text-secondary)', border:'1px solid rgba(255,255,255,0.10)' }}>
          {loading ? <Spinner size="sm"/> : <><IconBrandApple size={20} stroke={1.75}/>Continue with Apple</>}
        </button>

        {/* Wallet */}
        <button onClick={handleWallet} disabled={loading}
          className="w-full h-12 rounded-2xl flex items-center justify-center gap-3 font-semibold text-sm transition-all active:scale-[0.98]"
          style={{ background:'rgba(255,255,255,0.06)', color:'var(--text-secondary)', border:'1px solid rgba(255,255,255,0.10)' }}>
          {loading ? <Spinner size="sm"/> : <><IconWallet size={20} stroke={1.75}/>Connect Wallet</>}
        </button>

        <div className="flex items-center gap-3 my-1">
          <div className="flex-1 h-px" style={{ background:'rgba(255,255,255,0.08)' }}/>
          <Text variant="micro" color="tertiary">or</Text>
          <div className="flex-1 h-px" style={{ background:'rgba(255,255,255,0.08)' }}/>
        </div>

        {/* Guest — always works */}
        <button onClick={handleGuest}
          className="w-full h-12 rounded-2xl flex items-center justify-center gap-2 text-sm transition-all active:scale-[0.98]"
          style={{ background:'transparent', color:'var(--text-muted)', border:'1px solid rgba(255,255,255,0.06)' }}>
          Continue as Guest
          <IconArrowRight size={16} stroke={1.75}/>
        </button>
      </div>

      <Spacer size="8" />
      <Text variant="micro" color="tertiary" align="center" style={{ maxWidth: 280 }}>
        By continuing you agree to our Terms of Service. KYC powered by zero-knowledge proofs.
      </Text>
    </div>
  );
}
