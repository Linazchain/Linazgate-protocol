import { create } from 'zustand';

interface UIState {
  // Balance visibility — persisted preference
  balancesVisible: boolean;
  toggleBalances:  () => void;

  // Active bottom sheet
  activeSheet: string | null;
  openSheet:   (id: string) => void;
  closeSheet:  () => void;

  // Loading states keyed by operation
  loading: Record<string, boolean>;
  setLoading: (key: string, value: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  balancesVisible: true,
  toggleBalances:  () => set(s => ({ balancesVisible: !s.balancesVisible })),

  activeSheet: null,
  openSheet:   (id) => set({ activeSheet: id }),
  closeSheet:  ()   => set({ activeSheet: null }),

  loading:    {},
  setLoading: (key, value) =>
    set(s => ({ loading: { ...s.loading, [key]: value } })),
}));
