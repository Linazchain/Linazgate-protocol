'use client';
import React from 'react';
import { IconArrowsSort, IconSortAscending, IconSortDescending } from '@tabler/icons-react';
import { Text } from '@/components/primitives';

// Mirror store types exactly — single source of truth is the store
export type SortField = 'name' | 'price' | 'change' | 'volume';
export type SortDir   = 'asc' | 'desc';

const SORTS: { id: SortField; label: string }[] = [
  { id: 'volume', label: 'Volume'   },
  { id: 'change', label: '% Change' },
  { id: 'price',  label: 'Price'    },
  { id: 'name',   label: 'Name'     },
];

interface SortBarProps {
  field:    SortField;
  dir:      SortDir;
  count:    number;
  onChange: (f: SortField, d: SortDir) => void;
}

export const SortBar: React.FC<SortBarProps> = ({ field, dir, count, onChange }) => (
  <div
    className="flex items-center gap-2 px-4 py-2"
    style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
  >
    <Text variant="micro" color="tertiary" className="flex-1">
      {count} asset{count !== 1 ? 's' : ''}
    </Text>
    <div className="flex gap-1">
      {SORTS.map(s => {
        const on  = field === s.id;
        const Dir = dir === 'asc' ? IconSortAscending : IconSortDescending;
        return (
          <button
            key={s.id}
            onClick={() => onChange(s.id, field === s.id ? (dir === 'asc' ? 'desc' : 'asc') : 'desc')}
            className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium transition-all"
            style={{
              background: on ? 'rgba(255,255,255,0.10)' : 'transparent',
              color:      on ? 'var(--text-primary)'    : 'var(--text-muted)',
              border:     `1px solid ${on ? 'rgba(255,255,255,0.18)' : 'transparent'}`,
            }}
          >
            {s.label}
            {on
              ? <Dir size={12} stroke={2} />
              : <IconArrowsSort size={12} stroke={1.5} style={{ opacity: 0.4 }} />
            }
          </button>
        );
      })}
    </div>
  </div>
);
export default SortBar;
