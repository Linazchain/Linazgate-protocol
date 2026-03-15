import { AppShell } from '@/components/layout';

export default function NotificationsLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell headerVariant="page" headerTitle="Notifications" hideNav={false}>
      {children}
    </AppShell>
  );
}
