'use client';
import React, { useEffect, useId } from 'react';
import { IconX } from '@tabler/icons-react';
import { Text} from '@/components/primitives';

export interface BottomSheetProps {
  open: boolean; onClose: () => void;
  title?: string; children: React.ReactNode; maxHeight?: string;
}

export const BottomSheet: React.FC<BottomSheetProps> = ({
  open, onClose, title, children, maxHeight='88vh',
}) => {
  const titleId = useId();
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [open]);
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-modal flex items-end animate-fade-in"
      style={{ background:'rgba(0,0,0,0.80)', backdropFilter:'blur(4px)' }}
      onClick={e => e.target === e.currentTarget && onClose()}
      role="dialog" aria-modal="true" aria-labelledby={title ? titleId : undefined}
    >
      <div
        className="w-full overflow-y-auto animate-slide-up rounded-t-3xl"
        style={{
          maxHeight,
          background:           'var(--glass-bg)',
          backdropFilter:       'var(--glass-blur)',
          WebkitBackdropFilter: 'var(--glass-blur)',
          borderTop:  '1px solid var(--glass-border)',
          borderLeft: '1px solid var(--border-subtle)',
          borderRight:'1px solid var(--border-subtle)',
          paddingBottom:'calc(24px + env(safe-area-inset-bottom, 0px))',
        }}
      >
        <div className="flex justify-center pt-3 pb-1" aria-hidden>
          <div className="w-10 h-1 rounded-full" style={{ background:'var(--edge-light)' }} />
        </div>
        {title && (
          <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom:'1px solid var(--border-subtle)' }}>
            <Text variant="title" color="primary" id={titleId}>{title}</Text>
            <button onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-lg transition-colors hover:bg-white/08"
              style={{ color:'var(--text-muted)' }} aria-label="Close"
            >
              <IconX size={16} stroke={1.75} />
            </button>
          </div>
        )}
        <div className="px-6 pt-4">{children}</div>
      </div>
    </div>
  );
};
export default BottomSheet;
