'use client';
import React from 'react';
import { IconChevronRight } from '@tabler/icons-react';
import { Text, Divider } from '@/components/primitives';

export interface SettingsRowProps {
  icon:        React.ReactNode;
  label:       string;
  value?:      string;
  destructive?: boolean;
  onPress:     () => void;
  last?:       boolean;
}

export const SettingsRow: React.FC<SettingsRowProps> = ({
  icon, label, value, destructive, onPress, last,
}) => (
  <>
    <button
      onClick={onPress}
      className="flex items-center gap-3 px-4 py-4 w-full text-left transition-colors active:bg-white/03"
    >
      <span className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{
          background: destructive ? 'rgba(248,113,113,0.10)' : 'rgba(255,255,255,0.06)',
          color:      destructive ? 'var(--loss)'             : 'var(--text-secondary)',
          border:     `1px solid ${destructive ? 'rgba(248,113,113,0.20)' : 'rgba(255,255,255,0.08)'}`,
        }}>
        {icon}
      </span>
      <Text variant="smallMedium" color={destructive ? 'loss' : 'primary'} className="flex-1">
        {label}
      </Text>
      {value && <Text variant="caption" color="tertiary">{value}</Text>}
      <IconChevronRight size={16} stroke={1.75} style={{ color:'var(--text-muted)', flexShrink:0 }} />
    </button>
    {!last && <Divider strength="subtle" />}
  </>
);
export default SettingsRow;
