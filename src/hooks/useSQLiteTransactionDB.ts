// costume hook for transactional db operations
import { useSQLiteContext } from "expo-sqlite";
import { TransactionService } from "../services/transaction.service";
import { ITransaction } from "../types/data";
import useTransactionsStore from "../zustand/useTransactionsStore";

const useSQLiteTransactionDB = () => {
  const transactionService = new TransactionService();
  const db = useSQLiteContext();

  const addTransactionInLocal = useTransactionsStore(
    (store) => store.addTransaction
  );
  const setAllTransactionsInLocal = useTransactionsStore(
    (store) => store.setTransactions
  );

  const addTransaction = async (transaction: ITransaction) => {
    await db.withExclusiveTransactionAsync(async () => {
      const result = await transactionService.add(db, transaction);
      if (result) {
        addTransactionInLocal(result);
      }
      console.log("Added transaction:", result);
    });
  };

  const getAllTransactions = async () => {
    const transactions = await transactionService.getAll(db);
    setAllTransactionsInLocal(transactions);
    console.log("Fetched transactions:", transactions);
  };

  return { addTransaction, getAllTransactions };
};

export default useSQLiteTransactionDB;
