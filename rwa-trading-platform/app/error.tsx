'use client';
import { useEffect } from 'react';
import { IconAlertTriangle, IconRefresh, IconHome } from '@tabler/icons-react';
import { useRouter } from 'next/navigation';

export default function GlobalError({
  error, reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();
  useEffect(() => { console.error('[GlobalError]', error); }, [error]);

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center px-8 text-center"
      style={{ background:'#1f2022' }}>
      <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
        style={{ background:'rgba(248,113,113,0.10)', border:'1px solid rgba(248,113,113,0.20)', color:'var(--loss)' }}>
        <IconAlertTriangle size={28} stroke={1.75}/>
      </div>
      <p className="text-xl font-bold mb-2" style={{ color:'var(--text-primary)' }}>
        Something went wrong
      </p>
      <p className="text-sm mb-8" style={{ color:'var(--text-muted)', maxWidth:280 }}>
        {error.message ?? 'An unexpected error occurred. Please try again.'}
      </p>
      <div className="flex gap-3">
        <button onClick={reset}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium"
          style={{ background:'rgba(255,255,255,0.10)', color:'var(--text-primary)', border:'1px solid rgba(255,255,255,0.18)' }}>
          <IconRefresh size={16} stroke={1.75}/> Try again
        </button>
        <button onClick={() => router.push('/home')}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium"
          style={{ background:'transparent', color:'var(--text-muted)', border:'1px solid rgba(255,255,255,0.08)' }}>
          <IconHome size={16} stroke={1.75}/> Go home
        </button>
      </div>
    </div>
  );
}
