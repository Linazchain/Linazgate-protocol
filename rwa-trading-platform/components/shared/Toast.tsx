import React, { useEffect } from 'react';
import { CheckCircle, AlertCircle, AlertTriangle, Info, X } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastItem {
  id: string;
  type: ToastType;
  title: string;
  message?: string;
  duration?: number;
}

interface ToastProps extends ToastItem {
  onDismiss: (id: string) => void;
}

const config: Record<ToastType, { icon: React.ReactNode; classes: string }> = {
  success: { icon: <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />, classes: 'border-emerald-500/30 bg-emerald-900/20' },
  error:   { icon: <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />,     classes: 'border-red-500/30 bg-red-900/20' },
  warning: { icon: <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0" />, classes: 'border-amber-500/30 bg-amber-900/20' },
  info:    { icon: <Info className="w-5 h-5 text-azure-400 flex-shrink-0" />,          classes: 'border-azure-500/30 bg-azure-900/20' },
};

export const Toast: React.FC<ToastProps> = ({ id, type, title, message, duration = 5000, onDismiss }) => {
  useEffect(() => {
    const t = setTimeout(() => onDismiss(id), duration);
    return () => clearTimeout(t);
  }, [id, duration, onDismiss]);

  const { icon, classes } = config[type];
  return (
    <div className={`flex items-start gap-3 p-4 rounded-2xl border backdrop-blur-xl shadow-lg animate-slide-up ${classes}`}>
      {icon}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-charcoal-100">{title}</p>
        {message && <p className="text-xs text-charcoal-400 mt-0.5">{message}</p>}
      </div>
      <button onClick={() => onDismiss(id)} className="text-charcoal-500 hover:text-charcoal-300 flex-shrink-0 transition-colors">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
export default Toast;
