import { create } from 'zustand';
import type { TokenBalance, GasEstimate, OnChainTx, LegitimacyScore, RegisteredAsset } from '@/types/chain';
import { DEFAULT_CHAIN_ID } from '@/lib/chain/config';

type SupportedChainId = 80002 | 137;

interface ChainState {
  chainId:           SupportedChainId;
  isConnected:       boolean;
  balances:          TokenBalance[];
  registeredAssets:  RegisteredAsset[];
  legitimacyScores:  Record<string, LegitimacyScore>;
  pendingTxs:        OnChainTx[];
  txHistory:         OnChainTx[];
  gasEstimate:       GasEstimate | null;
  isLoadingBalances: boolean;
  isLoadingAssets:   boolean;
  isTxPending:       boolean;
  lastError:         string | null;
  setChainId:          (id: SupportedChainId) => void;
  setConnected:        (v: boolean) => void;
  setBalances:         (b: TokenBalance[]) => void;
  setRegisteredAssets: (a: RegisteredAsset[]) => void;
  setLegitimacyScore:  (addr: string, s: LegitimacyScore) => void;
  addPendingTx:        (tx: OnChainTx) => void;
  confirmTx:           (hash: string, tx: OnChainTx) => void;
  setTxHistory:        (txs: OnChainTx[]) => void;
  setGasEstimate:      (g: GasEstimate | null) => void;
  setError:            (e: string | null) => void;
  clearPendingTxs:     () => void;
}

export const useChainStore = create<ChainState>((set) => ({
  chainId:           DEFAULT_CHAIN_ID as SupportedChainId,
  isConnected:       false,
  balances:          [],
  registeredAssets:  [],
  legitimacyScores:  {},
  pendingTxs:        [],
  txHistory:         [],
  gasEstimate:       null,
  isLoadingBalances: false,
  isLoadingAssets:   false,
  isTxPending:       false,
  lastError:         null,
  setChainId:         (chainId)     => set({ chainId }),
  setConnected:       (isConnected) => set({ isConnected }),
  setBalances:        (balances)    => set({ balances, isLoadingBalances: false }),
  setRegisteredAssets:(registeredAssets) => set({ registeredAssets, isLoadingAssets: false }),
  setLegitimacyScore: (addr, score) => set(s => ({ legitimacyScores: { ...s.legitimacyScores, [addr]: score } })),
  addPendingTx:       (tx)          => set(s => ({ pendingTxs: [tx, ...s.pendingTxs], isTxPending: true })),
  confirmTx:          (hash, confirmed) => set(s => ({
    pendingTxs:  s.pendingTxs.filter(t => t.hash !== hash),
    txHistory:   [confirmed, ...s.txHistory],
    isTxPending: s.pendingTxs.filter(t => t.hash !== hash).length > 0,
  })),
  setTxHistory:    (txHistory)   => set({ txHistory }),
  setGasEstimate:  (gasEstimate) => set({ gasEstimate }),
  setError:        (lastError)   => set({ lastError }),
  clearPendingTxs: ()            => set({ pendingTxs: [], isTxPending: false }),
}));
