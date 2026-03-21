'use client';
import React from 'react';
import { IconChevronRight } from '@tabler/icons-react';
import { Text } from '@/components/primitives';

export interface SettingsRowProps {
  icon:        React.ReactNode;
  label:       string;
  value?:      string;
  valueColor?: 'primary' | 'secondary' | 'tertiary' | 'profit' | 'loss' | 'warning';
  labelColor?: 'primary' | 'secondary' | 'tertiary' | 'profit' | 'loss';
  destructive?: boolean;
  dangerous?:   boolean;
  onPress:     () => void;
  last?:       boolean;
}

const VALUE_COLORS: Record<string, string> = {
  primary:   'var(--text-primary)',
  secondary: 'var(--text-secondary)',
  tertiary:  'var(--text-muted)',
  profit:    'var(--profit)',
  loss:      'var(--loss)',
  warning:   'var(--warning)',
};

export const SettingsRow: React.FC<SettingsRowProps> = ({
  icon, label, value, valueColor = 'secondary',
  labelColor, destructive, dangerous, onPress, last,
}) => {
  const isDanger = destructive || dangerous;
  return (
    <button
      onClick={onPress}
      className="flex items-center gap-3 px-4 py-4 w-full text-left transition-colors active:bg-white/03"
      style={{ borderBottom: last ? 'none' : '1px solid rgba(255,255,255,0.06)' }}
      aria-label={label}
    >
      <span className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{
          background: isDanger ? 'rgba(248,113,113,0.10)' : 'rgba(255,255,255,0.06)',
          color:      isDanger ? 'var(--loss)' : 'var(--text-muted)',
          border:     `1px solid ${isDanger ? 'rgba(248,113,113,0.20)' : 'rgba(255,255,255,0.08)'}`,
        }}>
        {icon}
      </span>
      <div className="flex-1 min-w-0">
        <Text variant="smallMedium"
          color={labelColor ?? (isDanger ? 'loss' : 'primary')}>
          {label}
        </Text>
      </div>
      {value && (
        <span className="text-xs font-medium flex-shrink-0"
          style={{ color: VALUE_COLORS[valueColor] ?? VALUE_COLORS.secondary }}>
          {value}
        </span>
      )}
      <IconChevronRight size={15} stroke={1.75} style={{ color:'var(--text-muted)', flexShrink:0 }}/>
    </button>
  );
};
export default SettingsRow;
