'use client';
import React from 'react';
import { Text, Divider } from '@/components/primitives';
import { Toggle } from '@/components/ui/Toggle';

export interface SettingsToggleRowProps {
  icon:    React.ReactNode;
  label:   string;
  hint?:   string;
  value:   boolean;
  onChange:(v: boolean) => void;
  last?:   boolean;
}

export const SettingsToggleRow: React.FC<SettingsToggleRowProps> = ({
  icon, label, hint, value, onChange, last,
}) => (
  <>
    <div className="flex items-center gap-3 px-4 py-3.5">
      <span className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ background:'rgba(255,255,255,0.06)', color:'var(--text-secondary)', border:'1px solid rgba(255,255,255,0.08)' }}>
        {icon}
      </span>
      <div className="flex-1 min-w-0">
        <Text variant="smallMedium" color="primary">{label}</Text>
        {hint && <Text variant="micro" color="tertiary">{hint}</Text>}
      </div>
      <Toggle checked={value} onChange={onChange} size="sm" />
    </div>
    {!last && <Divider strength="subtle" />}
  </>
);
export default SettingsToggleRow;
