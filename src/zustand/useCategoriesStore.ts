import { create } from "zustand";
import { categories } from "../data/categories";
import { ICategory } from "../types/data";

interface ICategoriesStoreState {
  categories: ICategory[];
  addCategory: (category: ICategory) => void;
  recentUsedCategories: ICategory[];
  updateRecentUsedCategories: (category: ICategory) => void;
}

const useCategoriesStore = create<ICategoriesStoreState>((set) => ({
  categories: categories,
  addCategory: (category: ICategory) =>
    set((state) => ({
      categories: [category, ...state.categories],
    })),

  recentUsedCategories: [],
  updateRecentUsedCategories: (category: ICategory) =>
    set((state) => ({
      recentUsedCategories: [category, ...state.recentUsedCategories].slice(
        0,
        3
      ),
    })),
}));

export default useCategoriesStore;
