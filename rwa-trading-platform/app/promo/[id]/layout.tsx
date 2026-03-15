import { AppShell } from '@/components/layout';
export default function Layout({ children }: { children: React.ReactNode }) {
  return <AppShell headerVariant="page" headerTitle="Promotion">{children}</AppShell>;
}
