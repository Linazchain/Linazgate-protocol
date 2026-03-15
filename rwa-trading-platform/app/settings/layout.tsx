import { AppShell } from '@/components/layout';

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell headerVariant="page" headerTitle="Settings" hideNav={false}>
      {children}
    </AppShell>
  );
}
