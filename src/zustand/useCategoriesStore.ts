import { create } from "zustand";
import { ICategory } from "../types/data";

interface ICategoriesStoreState {
  categories: ICategory[];
  addCategoryInLocal: (category: ICategory) => void;
  recentUsedCategories: ICategory[];
  updateRecentUsedCategories: (category: ICategory) => void;
  setCategories: (categories: ICategory[]) => void;
  categoryIcons: string[];
}

const useCategoriesStore = create<ICategoriesStoreState>((set) => ({
  categories: [],
  addCategoryInLocal: (category: ICategory) =>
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
  setCategories: (categories: ICategory[]) =>
    set(() => ({
      categories: categories,
    })),
  categoryIcons: [
    "🍔",
    "🍎",
    "💡",
    "📚",
    "🎵",
    "⚽",
    "💻",
    "📱",
    "☕",
    "🍩",
    "🌟",
    "🚴‍♂️",
    "🍽️",
    "🚗",
    "🏥",
    "🎬",
    "💇",
    "🎁",
    "➕",
    "✈️",
    "🛍️",
    "🎉",
    "💰",
    "💼",
    "📺",
    "🛒",
    "📦",
    "📈",
    "💳",
    "🧑‍💻",
    "🎓",
    "🏢",
    "🏠",
  ],
}));

export default useCategoriesStore;
