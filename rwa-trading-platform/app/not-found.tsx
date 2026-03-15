'use client';
import { useRouter } from 'next/navigation';
import { IconCompass, IconHome } from '@tabler/icons-react';

export default function NotFound() {
  const router = useRouter();
  return (
    <div className="min-h-dvh flex flex-col items-center justify-center px-8 text-center"
      style={{ background:'#1f2022' }}>
      <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
        style={{ background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.10)', color:'var(--text-muted)' }}>
        <IconCompass size={28} stroke={1.75}/>
      </div>
      <p className="text-6xl font-bold mb-3" style={{ color:'var(--text-primary)' }}>404</p>
      <p className="text-base font-semibold mb-2" style={{ color:'var(--text-primary)' }}>Page not found</p>
      <p className="text-sm mb-8" style={{ color:'var(--text-muted)', maxWidth:260 }}>
        This page doesn't exist or has been moved.
      </p>
      <button onClick={() => router.push('/home')}
        className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold"
        style={{ background:'rgba(255,255,255,0.10)', color:'var(--text-primary)', border:'1px solid rgba(255,255,255,0.18)' }}>
        <IconHome size={16} stroke={1.75}/> Back to Home
      </button>
    </div>
  );
}
