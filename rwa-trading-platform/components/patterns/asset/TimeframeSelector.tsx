'use client';
import React from 'react';
import type { Timeframe } from '@/lib/mock-data/charts';

const FRAMES: Timeframe[] = ['1H', '1D', '1W', '1M'];

interface TimeframeSelectorProps {
  active:   Timeframe;
  onChange: (t: Timeframe) => void;
}

export const TimeframeSelector: React.FC<TimeframeSelectorProps> = ({ active, onChange }) => (
  <div className="flex gap-1 justify-center px-4">
    {FRAMES.map(f => {
      const on = active === f;
      return (
        <button key={f} onClick={() => onChange(f)}
          className="flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all"
          style={{
            background: on ? 'rgba(255,255,255,0.12)' : 'transparent',
            color:      on ? 'var(--text-primary)'    : 'var(--text-muted)',
            border:     `1px solid ${on ? 'rgba(255,255,255,0.20)' : 'transparent'}`,
          }}
        >
          {f}
        </button>
      );
    })}
  </div>
);
export default TimeframeSelector;
