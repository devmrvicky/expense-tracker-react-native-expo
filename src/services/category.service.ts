import { SQLiteDatabase } from "expo-sqlite";
import { ICategory } from "../types/data";

type addCategoryFn = (
  db: SQLiteDatabase,
  category: ICategory
) => Promise<ICategory | null>;

// export

// add categories in bulk
// export const addCategoriesBulk =

// a class to handle category related operations
export class CategoryService {
  async add(
    db: SQLiteDatabase,
    category: ICategory
  ): Promise<ICategory | null> {
    const { id, name, icon, color, type } = category;
    const query = `INSERT INTO categories (id, name, icon, color, type) VALUES (?, ?, ?, ?, ?)`;
    try {
      await db.runAsync(query, [id, name, icon, color, type]);
      const categories = await db.getFirstAsync<ICategory>(
        `SELECT * FROM categories WHERE id = ?`,
        [id]
      );
      return categories;
    } catch (error) {
      console.log(error);
      return null;
    }
  }

  async addCategoriesBulk(db: SQLiteDatabase, categoriesList: ICategory[]) {
    // const insertQuery = `INSERT INTO categories (id, name, icon, color, type) VALUES (?, ?, ?, ?, ?)`;
    // const insertPromises = categoriesList.map((category) => {
    //   const { id, name, icon, color, type } = category;
    //   return db.runAsync(insertQuery, [id, name, icon, color, type]);
    // });
    try {
      // await Promise.all(insertPromises);
      const allRows = await db.getAllAsync<ICategory>(
        `SELECT * FROM categories`
      );
      console.log("All categories after bulk insert:", allRows);
      return allRows;
    } catch (error) {
      console.log("Error inserting categories in bulk:", error);
    }
  }

  // get all categories
  async getAll(db: SQLiteDatabase): Promise<ICategory[]> {
    try {
      return await db.getAllAsync<ICategory>(`SELECT * FROM categories`);
    } catch (error) {
      console.log("Error fetching all categories:", error);
      return [];
    }
  }
}
