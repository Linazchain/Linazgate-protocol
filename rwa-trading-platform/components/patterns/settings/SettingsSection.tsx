'use client';
import React from 'react';
import { Text, Spacer } from '@/components/primitives';

interface SettingsSectionProps {
  title:    string;
  children: React.ReactNode;
}

export const SettingsSection: React.FC<SettingsSectionProps> = ({ title, children }) => (
  <div className="mb-5">
    <Text variant="caption" color="tertiary" className="px-4 mb-2 uppercase" style={{ letterSpacing:'0.08em' }}>
      {title}
    </Text>
    <div className="mx-4 rounded-2xl overflow-hidden"
      style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.08)' }}>
      {children}
    </div>
  </div>
);
export default SettingsSection;
