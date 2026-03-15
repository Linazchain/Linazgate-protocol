'use client';
import { IconRefresh } from '@tabler/icons-react';
import { Text, Spacer } from '@/components/primitives';

export default function TabError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-8 text-center">
      <Text variant="title" color="primary">Failed to load</Text>
      <Spacer size="2" />
      <Text variant="small" color="tertiary" style={{ maxWidth:260 }}>{error.message}</Text>
      <Spacer size="6" />
      <button onClick={reset}
        className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium"
        style={{ background:'rgba(255,255,255,0.08)', color:'var(--text-primary)', border:'1px solid rgba(255,255,255,0.12)' }}>
        <IconRefresh size={16} stroke={1.75}/> Retry
      </button>
    </div>
  );
}
