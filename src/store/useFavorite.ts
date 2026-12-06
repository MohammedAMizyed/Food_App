import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { SavedMeal } from "@/types/meal"

type FavoriteStore = {
  favoriteList: SavedMeal[]
  isFavorite: (id: string) => boolean
  toggleFavorite: (meal: SavedMeal) => void
  removeFromFavorite: (id: string) => void
  clearFavorites: () => void
}

export const useFavorite = create<FavoriteStore>()(
  persist(
    (set, get) => ({
      favoriteList: [],

      isFavorite: (id) => get().favoriteList.some((meal) => meal.id === id),

      toggleFavorite: (meal) =>
        set((state) => ({
          favoriteList: state.favoriteList.some((item) => item.id === meal.id)
            ? state.favoriteList.filter((item) => item.id !== meal.id)
            : [...state.favoriteList, meal],
        })),

      removeFromFavorite: (id) =>
        set((state) => ({
          favoriteList: state.favoriteList.filter((meal) => meal.id !== id),
        })),

      clearFavorites: () => set({ favoriteList: [] }),
    }),
    { name: "favorite-storage" },
  ),
)
