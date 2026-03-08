'use client';
import React, { useRef, useState } from 'react';
import { Search, X, SlidersHorizontal } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (v: string) => void;
  onFilterOpen?: () => void;
  placeholder?: string;
  activeFilterCount?: number;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value, onChange, onFilterOpen,
  placeholder = 'Search assets, pairs…',
  activeFilterCount = 0,
}) => {
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="flex items-center gap-2 px-4 py-3">
      {/* Input */}
      <div className={[
        'flex-1 flex items-center gap-2 px-3 rounded-2xl border transition-all duration-200',
        focused
          ? 'border-azure-500/60 bg-midnight-800 ring-2 ring-azure-500/20'
          : 'border-midnight-600 bg-midnight-800/60 hover:border-midnight-500',
      ].join(' ')} style={{ height: '48px' }}>
        <Search className={`w-4 h-4 flex-shrink-0 transition-colors ${focused ? 'text-azure-400' : 'text-charcoal-600'}`} />
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={e => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={placeholder}
          className="flex-1 bg-transparent text-sm text-charcoal-100 placeholder:text-charcoal-600 outline-none"
        />
        {value && (
          <button onClick={() => { onChange(''); inputRef.current?.focus(); }}
            className="text-charcoal-500 hover:text-charcoal-300 transition-colors">
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Filter button */}
      {onFilterOpen && (
        <button
          onClick={onFilterOpen}
          className={[
            'relative w-12 h-12 flex items-center justify-center rounded-2xl border transition-all duration-200 flex-shrink-0 active:scale-95',
            activeFilterCount > 0
              ? 'bg-sage-500/20 border-sage-500/40 text-sage-400'
              : 'bg-midnight-800/60 border-midnight-600 text-charcoal-500 hover:text-charcoal-300 hover:border-midnight-500',
          ].join(' ')}
        >
          <SlidersHorizontal className="w-4 h-4" />
          {activeFilterCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-sage-500 rounded-full text-[9px] font-bold text-white flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
        </button>
      )}
    </div>
  );
};

export default SearchBar;
