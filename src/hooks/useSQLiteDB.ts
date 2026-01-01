import { useSQLiteContext } from "expo-sqlite";
import { CategoryService } from "../services/category.service";
import { ICategory } from "../types/data";
import useCategoriesStore from "../zustand/useCategoriesStore";

const useSQLiteDB = () => {
  // Custom hook logic for SQLite database operations (import crud services from "../services/..." and globle state from zustand stores)

  const categoryService = new CategoryService();

  const db = useSQLiteContext();
  const setCategories = useCategoriesStore((store) => store.setCategories);
  const addCategoryInLocal = useCategoriesStore(
    (store) => store.addCategoryInLocal
  );
  const updateRecentUsedCategories = useCategoriesStore(
    (store) => store.updateRecentUsedCategories
  );

  const addCategory = async (category: ICategory): Promise<void> => {
    await db.withExclusiveTransactionAsync(async () => {
      const result = await categoryService.add(db, category);
      console.log("Added category:", result);
      if (result) {
        updateRecentUsedCategories(result);
        addCategoryInLocal(result);
      }
    });
  };

  const getAllCategories = async () => {
    const categories = await categoryService.getAll(db);
    // console.log("Fetched categories:", categories);
    setCategories(categories);
    // return categories;
  };

  return { addCategory, getAllCategories };
};

export default useSQLiteDB;
