'use client';
import React from 'react';
import type { NewsFilter } from '@/store/slices/discoverSlice';

const FILTERS: { id: NewsFilter; label: string }[] = [
  { id:'all',         label:'All'         },
  { id:'real_estate', label:'Real Estate' },
  { id:'commodity',   label:'Commodity'   },
  { id:'bond',        label:'Bonds'       },
  { id:'equity',      label:'Equity'      },
  { id:'crypto',      label:'Crypto'      },
];

interface NewsFilterBarProps { active: NewsFilter; onChange: (f: NewsFilter) => void; }

export const NewsFilterBar: React.FC<NewsFilterBarProps> = ({ active, onChange }) => (
  <div className="flex gap-2 px-4 py-2 overflow-x-auto" style={{ scrollbarWidth:'none' }}>
    {FILTERS.map(f => {
      const on = active === f.id;
      return (
        <button key={f.id} onClick={() => onChange(f.id)}
          className="px-3 py-1.5 rounded-xl whitespace-nowrap text-xs font-medium transition-all active:scale-95 flex-shrink-0"
          style={{
            background: on ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.04)',
            color:      on ? 'var(--text-primary)'    : 'var(--text-muted)',
            border:     `1px solid ${on ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.06)'}`,
          }}>
          {f.label}
        </button>
      );
    })}
  </div>
);
export default NewsFilterBar;
