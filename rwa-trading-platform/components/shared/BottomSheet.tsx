'use client';
import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  showHandle?: boolean;
}

export const BottomSheet: React.FC<BottomSheetProps> = ({ open, onClose, title, children, showHandle = true }) => {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = ''; };
    }
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end">
      <div className="absolute inset-0 bg-charcoal-900/80 backdrop-blur-sm" onClick={onClose} />
      <div
        className="relative w-full max-h-[90vh] animate-slide-up"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <div className="glass-card rounded-t-3xl border border-sage-500/20 border-b-0 flex flex-col max-h-[90vh]">
          {/* Handle */}
          {showHandle && (
            <div className="flex justify-center pt-3 pb-1 flex-shrink-0">
              <div className="w-10 h-1 bg-charcoal-600 rounded-full" />
            </div>
          )}
          {/* Header */}
          {title && (
            <div className="flex items-center justify-between px-5 py-3 border-b border-midnight-700 flex-shrink-0">
              <h2 className="text-base font-semibold text-charcoal-100">{title}</h2>
              <button onClick={onClose} className="p-1.5 rounded-lg text-charcoal-400 hover:text-charcoal-100 hover:bg-midnight-700 transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
          {/* Content */}
          <div className="overflow-y-auto px-5 py-4">{children}</div>
        </div>
      </div>
    </div>
  );
};
export default BottomSheet;
