'use client';
import React, { useState } from 'react';
import { Text } from '@/components/primitives';

export interface TooltipProps {
  content: string; children: React.ReactNode; position?: 'top'|'bottom'|'left'|'right';
}

const POS: Record<string, React.CSSProperties> = {
  top:    { bottom:'calc(100% + 8px)', left:'50%', transform:'translateX(-50%)' },
  bottom: { top:'calc(100% + 8px)',   left:'50%', transform:'translateX(-50%)' },
  left:   { right:'calc(100% + 8px)', top:'50%',  transform:'translateY(-50%)' },
  right:  { left:'calc(100% + 8px)',  top:'50%',  transform:'translateY(-50%)' },
};

export const Tooltip: React.FC<TooltipProps> = ({ content, children, position='top' }) => {
  const [visible, setVisible] = useState(false);
  return (
    <span className="relative inline-flex"
      onMouseEnter={() => setVisible(true)} onMouseLeave={() => setVisible(false)}
    >
      {children}
      {visible && (
        <span
          className="absolute z-tooltip pointer-events-none px-3 py-1.5 rounded-lg whitespace-nowrap animate-fade-in"
          style={{ ...POS[position], background:'var(--glass-bg)', backdropFilter:'var(--glass-blur)', border:'1px solid var(--edge-light)', boxShadow:'0 4px 12px rgba(0,0,0,0.5)' }}
        >
          <Text variant="caption" color="secondary">{content}</Text>
        </span>
      )}
    </span>
  );
};
export default Tooltip;
