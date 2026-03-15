import { SkeletonAssetRow } from '@/components/ui/Skeleton';
import { Spacer } from '@/components/primitives';

export default function Loading() {
  return (
    <div className="pt-4">
      <div className="mx-4 h-48 rounded-3xl shimmer mb-4" />
      <Spacer size="2" />
      {Array.from({ length: 6 }).map((_, i) => <SkeletonAssetRow key={i} />)}
    </div>
  );
}
