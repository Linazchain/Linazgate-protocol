'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  IconShieldCheck, IconFingerprint, IconWorld,
  IconEye, IconLock, IconCircleCheck,
} from '@tabler/icons-react';
import { Text, Spacer } from '@/components/primitives';
import { Spinner } from '@/components/ui/Spinner';
import { useToast } from '@/components/ui/Toast';
import { useAuthStore } from '@/store';
import { requestKycProof, verifyKycProof, getKycLevelLimits } from '@/lib/auth/zk-kyc';

type Step = 'intro' | 'jurisdiction' | 'scanning' | 'verifying' | 'complete';

const JURISDICTIONS = [
  { code: 'US', label: 'United States' },
  { code: 'GB', label: 'United Kingdom' },
  { code: 'AE', label: 'United Arab Emirates' },
  { code: 'IN', label: 'India' },
  { code: 'DE', label: 'Germany' },
  { code: 'SG', label: 'Singapore' },
  { code: 'NG', label: 'Nigeria' },
  { code: 'OTHER', label: 'Other country' },
];

export default function KycPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { session, setZkCredential } = useAuthStore();
  const [step,         setStep]         = useState<Step>('intro');
  const [jurisdiction, setJurisdiction] = useState('');
  const [isLoading,    setIsLoading]    = useState(false);

  const startKyc = async () => {
    if (!jurisdiction) return;
    setStep('scanning');
    setIsLoading(true);
    try {
      const credential = await requestKycProof({
        userId: session?.userId ?? 'unknown',
        jurisdiction,
        kycLevel: 2,
      });
      setStep('verifying');
      const result = await verifyKycProof(credential);
      if (!result.isValid || !result.credential) throw new Error(result.error ?? 'Verification failed');
      setZkCredential(result.credential);
      setStep('complete');
    } catch (err) {
      toast((err as Error).message, 'error');
      setStep('jurisdiction');
    } finally {
      setIsLoading(false);
    }
  };

  const limits = getKycLevelLimits(2);

  return (
    <div className="min-h-dvh flex flex-col px-6 py-8" style={{ background: '#1f2022' }}>
      {step === 'intro' && (
        <div className="flex flex-col flex-1">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
            style={{ background:'rgba(52,211,153,0.12)', border:'1px solid rgba(52,211,153,0.25)', color:'var(--profit)' }}>
            <IconShieldCheck size={28} stroke={1.75}/>
          </div>
          <Text variant="heading2" color="primary">Privacy-First Verification</Text>
          <Spacer size="3" />
          <Text variant="small" color="secondary">
            Linaz uses zero-knowledge proofs for identity verification. We prove you are who you say you are — without storing any personal data on our servers.
          </Text>
          <Spacer size="6" />
          {[
            { icon: <IconEye size={18} stroke={1.75}/>,         title: 'We never see your documents',   desc: 'Your ID is processed locally and converted to a cryptographic proof' },
            { icon: <IconLock size={18} stroke={1.75}/>,        title: 'Zero PII on our servers',       desc: 'We store only a proof hash and nullifier — mathematically unlinked to your identity' },
            { icon: <IconFingerprint size={18} stroke={1.75}/>, title: 'Verify once, use everywhere',   desc: 'Your zk credential can be reused across compliant platforms' },
            { icon: <IconWorld size={18} stroke={1.75}/>,       title: '220+ jurisdictions supported',  desc: 'Compliant with FATF, MiCA, and local regulations' },
          ].map(item => (
            <div key={item.title} className="flex gap-3 mb-4">
              <span className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{ background:'rgba(255,255,255,0.06)', color:'var(--text-secondary)', border:'1px solid rgba(255,255,255,0.08)' }}>
                {item.icon}
              </span>
              <div>
                <Text variant="smallSemi" color="primary">{item.title}</Text>
                <Text variant="caption" color="tertiary">{item.desc}</Text>
              </div>
            </div>
          ))}
          <Spacer flex />
          <button onClick={() => setStep('jurisdiction')}
            className="w-full rounded-2xl text-sm font-bold flex items-center justify-center"
            style={{ background:'rgba(255,255,255,0.10)', color:'var(--text-primary)', border:'1px solid rgba(255,255,255,0.18)', height:52 }}>
            Start Verification
          </button>
          <Spacer size="3" />
          <button onClick={() => router.push('/home')}
            className="w-full py-3 text-sm text-center" style={{ color:'var(--text-muted)' }}>
            Skip for now — limited access
          </button>
        </div>
      )}

      {step === 'jurisdiction' && (
        <div className="flex flex-col flex-1">
          <Text variant="heading3" color="primary">Select your country</Text>
          <Spacer size="2" />
          <Text variant="caption" color="tertiary">Used to apply the correct regulatory framework</Text>
          <Spacer size="5" />
          <div className="flex flex-col gap-2 flex-1 overflow-y-auto">
            {JURISDICTIONS.map(j => (
              <button key={j.code} onClick={() => setJurisdiction(j.code)}
                className="flex items-center justify-between px-4 py-3.5 rounded-xl transition-all"
                style={{
                  background: jurisdiction === j.code ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${jurisdiction === j.code ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.08)'}`,
                }}>
                <Text variant="smallMedium" color={jurisdiction === j.code ? 'primary' : 'secondary'}>{j.label}</Text>
                {jurisdiction === j.code && <IconCircleCheck size={18} stroke={2} style={{ color:'var(--profit)' }}/>}
              </button>
            ))}
          </div>
          <Spacer size="4" />
          <button onClick={startKyc} disabled={!jurisdiction}
            className="w-full rounded-2xl text-sm font-bold flex items-center justify-center transition-all"
            style={{
              background: jurisdiction ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.04)',
              color:      jurisdiction ? 'var(--text-primary)'    : 'var(--text-muted)',
              border: `1px solid ${jurisdiction ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.06)'}`,
              height: 52,
            }}>
            Continue
          </button>
        </div>
      )}

      {step === 'scanning' && (
        <div className="flex flex-col flex-1 items-center justify-center text-center">
          <div className="w-20 h-20 rounded-3xl flex items-center justify-center mb-6"
            style={{ background:'rgba(96,165,250,0.12)', border:'1px solid rgba(96,165,250,0.25)', color:'var(--info)' }}>
            <IconFingerprint size={36} stroke={1.5}/>
          </div>
          <Text variant="heading3" color="primary">Document Scan</Text>
          <Spacer size="2" />
          <Text variant="small" color="tertiary" style={{ maxWidth: 280 }}>
            Processing your documents locally. Your data never leaves your device in readable form.
          </Text>
          <Spacer size="8" />
          <Spinner size="lg" />
          <Spacer size="4" />
          <Text variant="caption" color="tertiary">Generating zero-knowledge proof…</Text>
        </div>
      )}

      {step === 'verifying' && (
        <div className="flex flex-col flex-1 items-center justify-center text-center">
          <div className="w-20 h-20 rounded-3xl flex items-center justify-center mb-6"
            style={{ background:'rgba(167,139,250,0.12)', border:'1px solid rgba(167,139,250,0.25)', color:'#a78bfa' }}>
            <IconLock size={36} stroke={1.5}/>
          </div>
          <Text variant="heading3" color="primary">Verifying Proof</Text>
          <Spacer size="2" />
          <Text variant="small" color="tertiary" style={{ maxWidth: 280 }}>
            Your zk proof is being verified on-chain. Compliance confirmed without revealing your identity.
          </Text>
          <Spacer size="8" />
          <Spinner size="lg" />
        </div>
      )}

      {step === 'complete' && (
        <div className="flex flex-col flex-1 items-center justify-center text-center">
          <div className="w-20 h-20 rounded-3xl flex items-center justify-center mb-6"
            style={{ background:'rgba(52,211,153,0.12)', border:'1px solid rgba(52,211,153,0.30)', color:'var(--profit)' }}>
            <IconCircleCheck size={36} stroke={1.75}/>
          </div>
          <Text variant="heading3" color="primary">Verified</Text>
          <Spacer size="2" />
          <Text variant="small" color="tertiary" style={{ maxWidth: 280 }}>
            Identity verified. Zero personal data stored on our servers.
          </Text>
          <Spacer size="6" />
          <div className="w-full p-4 rounded-2xl flex flex-col gap-3 text-left"
            style={{ background:'rgba(52,211,153,0.06)', border:'1px solid rgba(52,211,153,0.15)' }}>
            <Text variant="captionMedium" color="profit">KYC Level 2 Unlocked</Text>
            {[
              `Daily trading limit: $${limits?.dailyTrade.toLocaleString()}`,
              `Deposit limit: $${limits?.depositLimit.toLocaleString()}`,
              'All asset classes accessible',
              'zk credential valid for 12 months',
            ].map(item => (
              <div key={item} className="flex items-center gap-2">
                <IconCircleCheck size={14} stroke={2} style={{ color:'var(--profit)', flexShrink:0 }}/>
                <Text variant="caption" color="secondary">{item}</Text>
              </div>
            ))}
          </div>
          <Spacer flex />
          <button onClick={() => router.push('/home')}
            className="w-full rounded-2xl text-sm font-bold flex items-center justify-center"
            style={{ background:'rgba(255,255,255,0.10)', color:'var(--text-primary)', border:'1px solid rgba(255,255,255,0.18)', height:52 }}>
            Start Trading
          </button>
        </div>
      )}
    </div>
  );
}
