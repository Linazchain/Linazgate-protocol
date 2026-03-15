'use client';
import React, { useRef } from 'react';
import { IconSearch, IconX } from '@tabler/icons-react';

interface SearchBarProps {
  value:        string;
  onChange:     (v: string) => void;
  placeholder?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value, onChange, placeholder = 'Search assets…',
}) => {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <div
      className="flex items-center gap-2 h-11 px-3 mx-4 rounded-2xl"
      style={{
        background: 'rgba(255,255,255,0.05)',
        border: `1px solid ${value ? 'rgba(255,255,255,0.20)' : 'rgba(255,255,255,0.08)'}`,
      }}
      onClick={() => ref.current?.focus()}
    >
      <IconSearch size={16} stroke={1.75} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
      <input
        ref={ref}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="flex-1 bg-transparent text-sm outline-none min-w-0"
        style={{ color: 'var(--text-primary)', fontFamily: 'inherit' }}
        aria-label="Search assets"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(255,255,255,0.10)', color: 'var(--text-muted)' }}
          aria-label="Clear search"
        >
          <IconX size={11} stroke={2} />
        </button>
      )}
    </div>
  );
};
export default SearchBar;
