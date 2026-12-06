import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { SavedMeal } from "@/types/meal"

export type CartItem = SavedMeal & { quantity: number }

type CartStore = {
  cart: CartItem[]
  addToCart: (item: SavedMeal) => void
  removeFromCart: (id: string) => void
  increaseQuantity: (id: string) => void
  decreaseQuantity: (id: string) => void
  /** Puts a removed item back exactly as it was (used by "undo"). */
  restoreItem: (item: CartItem) => void
  clearCart: () => void
}

const changeQuantity = (cart: CartItem[], id: string, by: number) =>
  cart.map((meal) =>
    meal.id === id
      ? { ...meal, quantity: Math.max(1, meal.quantity + by) }
      : meal,
  )

export const useCart = create<CartStore>()(
  persist(
    (set) => ({
      cart: [],

      addToCart: (item) =>
        set((state) =>
          state.cart.some((meal) => meal.id === item.id)
            ? { cart: changeQuantity(state.cart, item.id, 1) }
            : { cart: [...state.cart, { ...item, quantity: 1 }] },
        ),

      removeFromCart: (id) =>
        set((state) => ({ cart: state.cart.filter((meal) => meal.id !== id) })),

      increaseQuantity: (id) =>
        set((state) => ({ cart: changeQuantity(state.cart, id, 1) })),

      decreaseQuantity: (id) =>
        set((state) => ({ cart: changeQuantity(state.cart, id, -1) })),

      restoreItem: (item) =>
        set((state) =>
          state.cart.some((meal) => meal.id === item.id)
            ? state
            : { cart: [...state.cart, item] },
        ),

      clearCart: () => set({ cart: [] }),
    }),
    // keep the old key so existing users don't lose their cart
    { name: "counter-storage" },
  ),
)
