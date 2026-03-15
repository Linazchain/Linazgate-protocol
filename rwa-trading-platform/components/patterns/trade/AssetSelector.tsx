'use client';
import React, { useState } from 'react';
import { IconChevronDown, IconSearch, IconX } from '@tabler/icons-react';
import { Text } from '@/components/primitives';
import { AssetIcon } from '@/components/patterns/shared';
import { useMarketStore } from '@/store';
import type { Asset } from '@/types/asset';

interface AssetSelectorProps {
  selected:  Asset | null;
  onSelect:  (a: Asset) => void;
  label:     string;
  exclude?:  string;   // asset id to exclude (the other side of swap)
}

export const AssetSelector: React.FC<AssetSelectorProps> = ({
  selected, onSelect, label, exclude,
}) => {
  const { assets } = useMarketStore();
  const [open, setOpen]     = useState(false);
  const [query, setQuery]   = useState('');

  const filtered = assets
    .filter(a => a.id !== exclude)
    .filter(a => !query || a.symbol.toLowerCase().includes(query.toLowerCase()) || a.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <>
      <div className="flex flex-col gap-1">
        <Text variant="micro" color="tertiary">{label}</Text>
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 h-12 px-3 rounded-xl transition-all"
          style={{
            background: 'rgba(255,255,255,0.06)',
            border:     '1px solid rgba(255,255,255,0.10)',
          }}
        >
          {selected
            ? <>
                <AssetIcon symbol={selected.iconSymbol} color={selected.iconColor} size="sm" />
                <Text variant="smallSemi" color="primary" className="flex-1 text-left">{selected.symbol}</Text>
              </>
            : <Text variant="small" color="tertiary" className="flex-1 text-left">Select asset</Text>
          }
          <IconChevronDown size={16} stroke={1.75} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
        </button>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-modal flex items-end animate-fade-in"
          style={{ background: 'rgba(0,0,0,0.80)' }}
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full rounded-t-3xl animate-slide-up overflow-hidden"
            style={{
              background:           'rgba(20,20,20,0.98)',
              backdropFilter:       'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border:               '1px solid rgba(255,255,255,0.10)',
              maxHeight:            '80vh',
            }}
            onClick={e => e.stopPropagation()}
          >
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-10 h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.15)' }} />
            </div>
            <div className="px-4 pb-3">
              <Text variant="title" color="primary">Select Asset</Text>
            </div>
            {/* Search */}
            <div className="px-4 pb-3">
              <div className="flex items-center gap-2 h-10 px-3 rounded-xl"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <IconSearch size={14} stroke={1.75} style={{ color: 'var(--text-muted)' }} />
                <input
                  value={query} onChange={e => setQuery(e.target.value)}
                  placeholder="Search…"
                  className="flex-1 bg-transparent text-sm outline-none"
                  style={{ color: 'var(--text-primary)' }}
                  autoFocus
                />
                {query && <button onClick={() => setQuery('')}><IconX size={12} stroke={2} style={{ color: 'var(--text-muted)' }} /></button>}
              </div>
            </div>
            {/* List */}
            <div className="overflow-y-auto" style={{ maxHeight: '60vh' }}>
              {filtered.map(asset => (
                <button
                  key={asset.id}
                  onClick={() => { onSelect(asset); setOpen(false); setQuery(''); }}
                  className="w-full flex items-center gap-3 px-4 py-3 transition-colors active:bg-white/05"
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
                >
                  <AssetIcon symbol={asset.iconSymbol} color={asset.iconColor} size="md" />
                  <div className="flex-1 text-left">
                    <Text variant="smallSemi" color="primary">{asset.symbol}</Text>
                    <Text variant="caption"   color="tertiary">{asset.name}</Text>
                  </div>
                  <Text variant="smallSemi" color="primary" numeric>
                    ${asset.price.current.toLocaleString('en-US', { maximumFractionDigits: 2 })}
                  </Text>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
export default AssetSelector;
