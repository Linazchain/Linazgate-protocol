'use client';
import { useRouter } from 'next/navigation';
import { Wallet, ArrowRight } from 'lucide-react';

export default function ConnectPage() {
  const router = useRouter();
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 gap-8">
      <div className="w-16 h-16 rounded-2xl bg-sage-500/20 border border-sage-500/30 flex items-center justify-center">
        <Wallet className="w-8 h-8 text-sage-400" />
      </div>
      <div className="text-center">
        <h1 className="text-2xl font-bold text-charcoal-50 mb-2">Connect Wallet</h1>
        <p className="text-sm text-charcoal-500">Connect your wallet to start trading real-world assets on-chain.</p>
      </div>
      <button
        onClick={() => router.push('/(tabs)/home')}
        className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-sage-500/20 border border-sage-500/40 text-sage-300 font-medium text-sm hover:bg-sage-500/30 transition-all active:scale-95"
      >
        Continue as Guest <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}
