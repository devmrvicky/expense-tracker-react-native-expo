import { SQLiteDatabase } from "expo-sqlite";
import { ITransaction } from "../types/data";

export class TransactionService {
  async add(
    db: SQLiteDatabase,
    transaction: ITransaction
  ): Promise<ITransaction | null> {
    const { id, amount, expenseType, categoryId, createdAt, shortNote, title } =
      transaction;
    const query = `INSERT INTO transactions (id, amount, expenseType, categoryId, createdAt, shortNote, title) VALUES (?, ?, ?, ?, ?, ?, ?)`;
    await db.runAsync(query, [
      id,
      amount,
      expenseType,
      categoryId,
      createdAt.toISOString(),
      shortNote,
      title,
    ]);
    const insertedTransaction = await db.getFirstAsync<ITransaction>(
      `SELECT * FROM transactions WHERE id = ?`,
      [id]
    );
    return insertedTransaction;
  }

  async getAll(db: SQLiteDatabase): Promise<ITransaction[]> {
    try {
      return await db.getAllAsync<ITransaction>(`SELECT * FROM transactions`);
    } catch (error) {
      console.error("Error fetching all transactions:", error);
      return [];
    }
  }
}
