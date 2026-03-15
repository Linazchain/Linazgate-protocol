import { AppShell } from '@/components/layout';
export default function AssetLayout({ children }: { children: React.ReactNode }) {
  return <AppShell headerVariant="page" headerTitle="">{children}</AppShell>;
}
