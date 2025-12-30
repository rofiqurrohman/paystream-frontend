import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// UI State Store - untuk temporary UI states
interface UIState {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: true,
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
}));

// Wallet State Store - untuk selected chain/account preferences
interface WalletState {
  selectedChainId: number | null;
  setSelectedChainId: (chainId: number | null) => void;
  lastConnectedAddress: string | null;
  setLastConnectedAddress: (address: string | null) => void;
}

export const useWalletStore = create<WalletState>()(
  persist(
    (set) => ({
      selectedChainId: null,
      setSelectedChainId: (chainId) => set({ selectedChainId: chainId }),
      lastConnectedAddress: null,
      setLastConnectedAddress: (address) => set({ lastConnectedAddress: address }),
    }),
    {
      name: 'wallet-storage',
    }
  )
);

// Transaction State Store - untuk pending transactions
interface Transaction {
  hash: string;
  description: string;
  timestamp: number;
  status: 'pending' | 'confirmed' | 'failed';
}

interface TransactionState {
  transactions: Transaction[];
  addTransaction: (tx: Omit<Transaction, 'timestamp' | 'status'>) => void;
  updateTransactionStatus: (hash: string, status: Transaction['status']) => void;
  clearTransactions: () => void;
}

export const useTransactionStore = create<TransactionState>()(
  persist(
    (set) => ({
      transactions: [],
      addTransaction: (tx) =>
        set((state) => ({
          transactions: [...state.transactions, { ...tx, timestamp: Date.now(), status: 'pending' }],
        })),
      updateTransactionStatus: (hash, status) =>
        set((state) => ({
          transactions: state.transactions.map((tx) => (tx.hash === hash ? { ...tx, status } : tx)),
        })),
      clearTransactions: () => set({ transactions: [] }),
    }),
    {
      name: 'transaction-storage',
    }
  )
);
