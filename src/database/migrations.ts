import { SQLiteDatabase } from "expo-sqlite";

export async function migrateDbIfNeeded(db: SQLiteDatabase) {
  const DATABASE_VERSION = 1;
  let { user_version: currentDbVersion } = (await db.getFirstAsync<{
    user_version: number;
  }>("PRAGMA user_version")) ?? { user_version: 0 };
  if (currentDbVersion >= DATABASE_VERSION) {
    return;
  }
  if (currentDbVersion === 0) {
    await Promise.all([
      // add migration for transactions
      db.execAsync(`
    CREATE TABLE transactions (
      id TEXT PRIMARY KEY NOT NULL,
      amount REAL NOT NULL,
      expenseType TEXT NOT NULL,
      categoryId TEXT NOT NULL,
      createdAt INTEGER NOT NULL,
      shortNote TEXT NOT NULL,
      title TEXT NOT NULL
    );`),

      db.execAsync(`
    CREATE TABLE categories (
      id TEXT PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      type TEXT NOT NULL,
      color TEXT NOT NULL,
      icon TEXT NOT NULL
    );`),
    ]);

    currentDbVersion = 1;
  }
  // if (currentDbVersion === 1) {
  //   Add more migrations
  // }
  await db.execAsync(`PRAGMA user_version = ${DATABASE_VERSION}`);
}
