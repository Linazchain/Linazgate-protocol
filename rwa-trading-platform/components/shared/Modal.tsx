'use client';
import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'full';
  showClose?: boolean;
}

const sizeClasses = {
  sm:   'max-w-sm',
  md:   'max-w-md',
  lg:   'max-w-lg',
  full: 'max-w-full mx-4',
};

export const Modal: React.FC<ModalProps> = ({ open, onClose, title, children, footer, size = 'md', showClose = true }) => {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = ''; };
    }
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-charcoal-900/80 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />
      {/* Content */}
      <div className={`relative w-full ${sizeClasses[size]} animate-slide-up`}>
        <div className="glass-card rounded-2xl overflow-hidden border border-sage-500/20">
          {/* Header */}
          {(title || showClose) && (
            <div className="flex items-center justify-between px-5 py-4 border-b border-midnight-700">
              {title && <h2 className="text-base font-semibold text-charcoal-100">{title}</h2>}
              {showClose && (
                <button
                  onClick={onClose}
                  className="ml-auto p-1.5 rounded-lg text-charcoal-400 hover:text-charcoal-100 hover:bg-midnight-700 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
          {/* Body */}
          <div className="px-5 py-4">{children}</div>
          {/* Footer */}
          {footer && <div className="px-5 py-4 border-t border-midnight-700 space-y-2">{footer}</div>}
        </div>
      </div>
    </div>
  );
};
export default Modal;
