'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { IconBrandGoogle, IconBrandApple, IconWallet, IconArrowRight, IconShieldCheck } from '@tabler/icons-react';
import { Text, Spacer } from '@/components/primitives';
import { Spinner } from '@/components/ui/Spinner';
import { useAuthStore } from '@/store';

export default function ConnectPage() {
  const router = useRouter();
  const { setSession } = useAuthStore();
  const [loading, setLoading] = useState<string | null>(null);

  const handleGuest = () => router.push('/home');

  const handleAuth = async (provider: string, label: string) => {
    setLoading(label);
    await new Promise(r => setTimeout(r, 600));
    setSession({ userId:`usr_${Date.now()}`, provider:provider as any, status:'kyc_required', kycLevel:1, createdAt:Date.now() });
    router.push('/kyc');
    setLoading(null);
  };

  return (
    <div className="min-h-dvh flex flex-col px-6" style={{ background:'#1f2022' }}>
      <Spacer size="12" />
      <div className="flex flex-col items-center mb-10">
        <div className="w-20 h-20 rounded-3xl flex items-center justify-center mb-5"
          style={{ background:'rgba(255,255,255,0.08)', border:'1px solid rgba(255,255,255,0.15)' }}>
          <span style={{ color:'var(--text-primary)', fontSize:36, fontWeight:800 }}>L</span>
        </div>
        <Text variant="heading2" color="primary" align="center">Welcome to Linaz</Text>
        <Spacer size="2" />
        <Text variant="small" color="tertiary" align="center" style={{ maxWidth:260 }}>
          Trade any real-world asset. Any size. Instant settlement.
        </Text>
      </div>

      <div className="flex flex-col gap-3" style={{ maxWidth:340, width:'100%', alignSelf:'center' }}>
        <button onClick={() => handleAuth('privy_google','Google')} disabled={!!loading}
          className="w-full rounded-2xl flex items-center justify-center gap-3 font-semibold text-sm transition-all active:scale-[0.98]"
          style={{ background:'rgba(255,255,255,0.10)', color:'var(--text-primary)', border:'1px solid rgba(255,255,255,0.18)', height:52 }}
          aria-label="Continue with Google">
          {loading==='Google' ? <Spinner size="sm"/> : <><IconBrandGoogle size={20} stroke={1.75}/>Continue with Google</>}
        </button>

        <button onClick={() => handleAuth('privy_apple','Apple')} disabled={!!loading}
          className="w-full h-12 rounded-2xl flex items-center justify-center gap-3 font-semibold text-sm transition-all active:scale-[0.98]"
          style={{ background:'rgba(255,255,255,0.06)', color:'var(--text-secondary)', border:'1px solid rgba(255,255,255,0.10)' }}
          aria-label="Continue with Apple">
          {loading==='Apple' ? <Spinner size="sm"/> : <><IconBrandApple size={20} stroke={1.75}/>Continue with Apple</>}
        </button>

        <button onClick={() => handleAuth('walletconnect','Wallet')} disabled={!!loading}
          className="w-full h-12 rounded-2xl flex items-center justify-center gap-3 font-semibold text-sm transition-all active:scale-[0.98]"
          style={{ background:'rgba(255,255,255,0.06)', color:'var(--text-secondary)', border:'1px solid rgba(255,255,255,0.10)' }}
          aria-label="Connect Web3 wallet">
          {loading==='Wallet' ? <Spinner size="sm"/> : <><IconWallet size={20} stroke={1.75}/>Connect Wallet</>}
        </button>

        <div className="flex items-center gap-3 my-1">
          <div className="flex-1 h-px" style={{ background:'rgba(255,255,255,0.08)' }}/>
          <Text variant="micro" color="tertiary">or</Text>
          <div className="flex-1 h-px" style={{ background:'rgba(255,255,255,0.08)' }}/>
        </div>

        <button onClick={handleGuest} disabled={!!loading}
          className="w-full h-12 rounded-2xl flex items-center justify-center gap-2 text-sm transition-all active:scale-[0.98]"
          style={{ background:'transparent', color:'var(--text-muted)', border:'1px solid rgba(255,255,255,0.08)' }}
          aria-label="Continue as guest">
          Continue as Guest <IconArrowRight size={16} stroke={1.75}/>
        </button>
      </div>

      <Spacer size="6" />
      <div className="flex items-center justify-center gap-2">
        <IconShieldCheck size={14} stroke={1.75} style={{ color:'var(--profit)' }}/>
        <Text variant="micro" color="tertiary">KYC powered by zero-knowledge proofs</Text>
      </div>
      <Spacer size="4" />
      <Text variant="micro" color="tertiary" align="center" style={{ maxWidth:280, alignSelf:'center' }}>
        By continuing you agree to our Terms of Service and Privacy Policy.
      </Text>
    </div>
  );
}
