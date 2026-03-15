import { Spinner } from '@/components/ui/Spinner';

export default function GlobalLoading() {
  return (
    <div className="min-h-dvh flex items-center justify-center" style={{ background:'#1f2022' }}>
      <Spinner size="lg" />
    </div>
  );
}
