'use client';
import React, { useEffect, useId } from 'react';
import { IconX } from '@tabler/icons-react';
import { Surface, Text} from '@/components/primitives';

export interface ModalProps {
  open: boolean; onClose: () => void;
  title?: string; description?: string;
  children: React.ReactNode; size?: 'sm'|'md'|'lg';
  closeOnBackdrop?: boolean;
}

const MAX_WIDTH = { sm:'360px', md:'440px', lg:'540px' };

export const Modal: React.FC<ModalProps> = ({
  open, onClose, title, description, children, size='md', closeOnBackdrop=true,
}) => {
  const titleId = useId();
  useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', h);
    return () => document.removeEventListener('keydown', h);
  }, [open, onClose]);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [open]);
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-modal flex items-center justify-center p-5 animate-fade-in"
      style={{ background:'rgba(0,0,0,0.80)', backdropFilter:'blur(4px)' }}
      onClick={closeOnBackdrop ? e => e.target === e.currentTarget && onClose() : undefined}
      role="dialog" aria-modal="true" aria-labelledby={title ? titleId : undefined}
    >
      <Surface variant="glass" radius="3xl" shadow="xl"
        className="w-full animate-scale-in overflow-hidden" style={{ maxWidth: MAX_WIDTH[size] }}
      >
        {title && (
          <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom:'1px solid var(--border-subtle)' }}>
            <div className="flex flex-col gap-0.5">
              <Text variant="title" color="primary" id={titleId}>{title}</Text>
              {description && <Text variant="small" color="secondary">{description}</Text>}
            </div>
            <button onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-lg transition-colors hover:bg-white/08"
              style={{ color:'var(--text-muted)' }} aria-label="Close"
            >
              <IconX size={16} stroke={1.75} />
            </button>
          </div>
        )}
        <div className="px-6 py-5">{children}</div>
      </Surface>
    </div>
  );
};
export default Modal;
