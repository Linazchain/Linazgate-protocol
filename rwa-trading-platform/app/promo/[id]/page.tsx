'use client';
import { useParams } from 'next/navigation';
import { Text, Spacer } from '@/components/primitives';
export default function PromoPage() {
  const { id } = useParams<{ id: string }>();
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-8 text-center">
      <Text variant="title" color="primary">Promotion</Text>
      <Spacer size="3" />
      <Text variant="small" color="tertiary">Details for {id} — coming in Phase 8.</Text>
    </div>
  );
}
