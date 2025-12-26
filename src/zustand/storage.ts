import { create } from "zustand";
import { ITransaction } from "../types/data";

export interface transactionsStoreState {
  transactions: ITransaction[];
  setTransactions: (transactions: ITransaction[]) => void;
  addTransaction: (transactions: ITransaction) => void;

  date: Date;
}

const useTransactionsStore = create<transactionsStoreState>((set) => ({
  transactions: [],
  setTransactions: (transactions: ITransaction[]) => set({ transactions }),
  addTransaction: (transaction: ITransaction) =>
    set((state: transactionsStoreState) => ({
      transactions: [transaction, ...state.transactions],
    })),

  date: new Date(),
}));

export default useTransactionsStore;
