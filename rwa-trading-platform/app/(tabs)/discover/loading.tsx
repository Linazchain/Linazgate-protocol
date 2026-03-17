import { SkeletonAssetRow } from '@/components/ui/Skeleton';
export default function Loading() {
  return (
    <div className="pt-4 animate-fade-in">
      <div className="mx-4 h-48 rounded-3xl shimmer mb-4" />
      {Array.from({ length: 6 }).map((_, i) => <SkeletonAssetRow key={i} />)}
    </div>
  );
}
