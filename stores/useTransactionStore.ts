import { create } from "zustand";
import { Transaction } from "@/types";

interface TransactionStore {
  transactions: Transaction[];
  addTransaction: (transaction: Transaction) => void;
  setTransactions: (transactions: Transaction[]) => void;
  updateTransaction: (id: string, updates: Partial<Transaction>) => void;
  getTransactionById: (id: string) => Transaction | undefined;
}

export const useTransactionStore = create<TransactionStore>((set, get) => ({
  transactions: [],
  
  addTransaction: (transaction) => {
    set((state) => ({
      transactions: [transaction, ...state.transactions].slice(0, 1000),
    }));
  },
  
  setTransactions: (transactions) => {
    set({ transactions });
  },
  
  updateTransaction: (id, updates) => {
    set((state) => ({
      transactions: state.transactions.map((tx) =>
        tx.id === id ? { ...tx, ...updates } : tx
      ),
    }));
  },
  
  getTransactionById: (id) => {
    return get().transactions.find((tx) => tx.id === id);
  },
}));
