'use client';
import React, { createContext, useContext, useState, useCallback, useId } from 'react';
import { IconX, IconCircleCheck, IconAlertTriangle, IconInfoCircle, IconAlertCircle } from '@tabler/icons-react';
import { Text } from '@/components/primitives';

export type ToastVariant = 'success' | 'error' | 'warning' | 'info';

export interface Toast {
  id: string; message: string; variant?: ToastVariant; duration?: number;
}

interface ToastContextValue {
  toast: (message: string, variant?: ToastVariant, duration?: number) => void;
}

const ToastContext = createContext<ToastContextValue>({ toast: () => {} });

const VARIANT_STYLE: Record<ToastVariant, React.CSSProperties> = {
  success: { border: '1px solid rgba(52,211,153,0.30)',  color: 'var(--profit)' },
  error:   { border: '1px solid rgba(248,113,113,0.30)', color: 'var(--loss)'   },
  warning: { border: '1px solid rgba(245,158,11,0.30)',  color: 'var(--warning)'},
  info:    { border: '1px solid rgba(255,255,255,0.15)', color: 'var(--text-muted)' },
};

const VARIANT_ICON: Record<ToastVariant, React.ReactNode> = {
  success: <IconCircleCheck   size={16} stroke={2} />,
  error:   <IconAlertCircle   size={16} stroke={2} />,
  warning: <IconAlertTriangle size={16} stroke={2} />,
  info:    <IconInfoCircle    size={16} stroke={2} />,
};

const ToastItem: React.FC<{ t: Toast; onDismiss: (id: string) => void }> = ({ t, onDismiss }) => {
  const variant = t.variant ?? 'info';
  return (
    <div
      className="flex items-center gap-3 px-4 py-3 rounded-2xl animate-fade-up"
      style={{
        background:           'rgba(20,20,20,0.95)',
        backdropFilter:       'blur(20px) saturate(160%)',
        WebkitBackdropFilter: 'blur(20px) saturate(160%)',
        boxShadow:            '0 8px 32px rgba(0,0,0,0.5)',
        minWidth:             280,
        maxWidth:             360,
        ...VARIANT_STYLE[variant],
      }}
      role="alert"
    >
      <span style={{ color: VARIANT_STYLE[variant].color, flexShrink: 0 }}>
        {VARIANT_ICON[variant]}
      </span>
      <Text variant="small" color="primary" className="flex-1">{t.message}</Text>
      <button onClick={() => onDismiss(t.id)}
        className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-lg"
        style={{ color: 'var(--text-muted)' }} aria-label="Dismiss"
      >
        <IconX size={12} stroke={2} />
      </button>
    </div>
  );
};

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const dismiss = useCallback((id: string) =>
    setToasts(ts => ts.filter(t => t.id !== id)), []);

  const toast = useCallback((message: string, variant: ToastVariant = 'info', duration = 3500) => {
    const id = Math.random().toString(36).slice(2);
    setToasts(ts => [...ts.slice(-4), { id, message, variant, duration }]);
    setTimeout(() => dismiss(id), duration);
  }, [dismiss]);

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="fixed bottom-20 left-0 right-0 z-toast flex flex-col items-center gap-2 px-4 pointer-events-none">
        {toasts.map(t => (
          <div key={t.id} className="pointer-events-auto">
            <ToastItem t={t} onDismiss={dismiss} />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);
export default ToastProvider;
