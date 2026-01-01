import { create } from "zustand";
import { ITransaction } from "../types/data";

export interface transactionsStoreState {
  transactions: ITransaction[];
  setTransactions: (transactions: ITransaction[]) => void;
  addTransaction: (transactions: ITransaction) => void;

  filterExpensesBy: "day" | "week" | "month" | "year";
  date: Date;
  setDate: (date: Date) => void;
}

const useTransactionsStore = create<transactionsStoreState>((set) => ({
  transactions: [],
  setTransactions: (transactions: ITransaction[]) => set({ transactions }),
  addTransaction: (transaction: ITransaction) =>
    set((state: transactionsStoreState) => ({
      transactions: [transaction, ...state.transactions],
    })),

  filterExpensesBy: "month",

  date: new Date(),
  setDate: (date: Date) => set(() => ({ date })),
}));

export default useTransactionsStore;
