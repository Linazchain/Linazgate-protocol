'use client';
/**
 * Profile / Settings Screen
 *
 * Sections: Security | Preferences | Linked Wallets | Danger Zone
 * All state from useUserStore. Toggles write back to store.preferences.
 * Phase 8: preferences persist via API + local storage.
 */
import React from 'react';
import { useRouter } from 'next/navigation';
import {
  IconShield, IconFingerprint, IconKey,
  IconCurrencyDollar, IconLanguage,
  IconWallet, IconPlus, IconTrash, IconLogout,
  IconBell, IconBellRinging, IconNews,
} from '@tabler/icons-react';
import { SettingsRow, SettingsToggleRow, SettingsSection } from '@/components/patterns/settings';
import { Text, Spacer } from '@/components/primitives';
import { useToast } from '@/components/ui/Toast';
import { useUserStore } from '@/store';

const CURRENCIES = ['USD','EUR','GBP','INR','AED'];
const LANGUAGES  = ['English','Arabic','Hindi','French','German'];

export default function SettingsPage() {
  const router   = useRouter();
  const { toast } = useToast();
  const { user, updatePreferences } = useUserStore();
  const prefs = user.preferences;

  const stub = (label: string) => () => toast(`${label} — coming in Phase 8`, 'info');

  return (
    <div className="pt-4">
      {/* Profile header */}
      <div className="flex items-center gap-4 px-4 mb-6">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
          style={{ background:'rgba(255,255,255,0.08)', border:'1px solid rgba(255,255,255,0.12)' }}>
          <Text variant="heading2" color="primary" as="span">
            {user.name.charAt(0)}
          </Text>
        </div>
        <div>
          <Text variant="title" color="primary">{user.name}</Text>
          <Text variant="caption" color="tertiary">{user.email}</Text>
          <div className="flex items-center gap-2 mt-1">
            <span className="px-2 py-0.5 rounded-lg text-xs font-semibold"
              style={{
                background: user.kycStatus === 'verified' ? 'rgba(52,211,153,0.12)' : 'rgba(245,158,11,0.12)',
                color:      user.kycStatus === 'verified' ? 'var(--profit)'          : 'var(--warning)',
                border:     `1px solid ${user.kycStatus === 'verified' ? 'rgba(52,211,153,0.25)' : 'rgba(245,158,11,0.25)'}`,
              }}>
              KYC Level {user.kycLevel} · {user.kycStatus}
            </span>
          </div>
        </div>
      </div>

      {/* Security */}
      <SettingsSection title="Security">
        <SettingsToggleRow
          icon={<IconFingerprint size={18} stroke={1.75}/>}
          label="Biometrics"
          hint="Face ID / fingerprint login"
          value={prefs.biometrics}
          onChange={v => updatePreferences({ biometrics: v })}
        />
        <SettingsToggleRow
          icon={<IconShield size={18} stroke={1.75}/>}
          label="Two-Factor Auth"
          hint="TOTP authenticator app"
          value={prefs.twoFactor}
          onChange={v => updatePreferences({ twoFactor: v })}
        />
        <SettingsRow
          icon={<IconKey size={18} stroke={1.75}/>}
          label="Change Password"
          onPress={stub('Change Password')}
          last
        />
      </SettingsSection>

      {/* Notifications */}
      <SettingsSection title="Notifications">
        <SettingsToggleRow
          icon={<IconBell size={18} stroke={1.75}/>}
          label="Price Alerts"
          hint="When asset hits your target"
          value={prefs.priceAlerts}
          onChange={v => updatePreferences({ priceAlerts: v })}
        />
        <SettingsToggleRow
          icon={<IconBellRinging size={18} stroke={1.75}/>}
          label="Trade Fills"
          hint="Order executed notifications"
          value={prefs.tradeAlerts}
          onChange={v => updatePreferences({ tradeAlerts: v })}
        />
        <SettingsToggleRow
          icon={<IconNews size={18} stroke={1.75}/>}
          label="News Alerts"
          hint="Breaking RWA news"
          value={prefs.newsAlerts}
          onChange={v => updatePreferences({ newsAlerts: v })}
          last
        />
      </SettingsSection>

      {/* Preferences */}
      <SettingsSection title="Preferences">
        <SettingsRow
          icon={<IconCurrencyDollar size={18} stroke={1.75}/>}
          label="Currency"
          value={prefs.currency}
          onPress={stub('Currency selector')}
        />
        <SettingsRow
          icon={<IconLanguage size={18} stroke={1.75}/>}
          label="Language"
          value="English"
          onPress={stub('Language selector')}
          last
        />
      </SettingsSection>

      {/* Linked wallets */}
      <SettingsSection title="Linked Wallets">
        {user.wallets.map((w, i) => (
          <SettingsRow
            key={w.id}
            icon={<IconWallet size={18} stroke={1.75}/>}
            label={w.label}
            value={`${w.address.slice(0,6)}…${w.address.slice(-4)}`}
            onPress={stub(`Manage ${w.label}`)}
            last={i === user.wallets.length - 1}
          />
        ))}
      </SettingsSection>

      {/* Danger zone */}
      <SettingsSection title="Danger Zone">
        <SettingsRow
          icon={<IconLogout size={18} stroke={1.75}/>}
          label="Log Out"
          onPress={() => { toast('Logged out', 'info'); router.push('/connect'); }}
          destructive
        />
        <SettingsRow
          icon={<IconTrash size={18} stroke={1.75}/>}
          label="Delete Account"
          onPress={stub('Delete Account')}
          destructive
          last
        />
      </SettingsSection>

      <Spacer size="4" />
    </div>
  );
}
