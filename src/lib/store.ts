import { create } from "zustand";
import { persist } from "zustand/middleware";
import { FOOD_ITEMS } from "./data";

export interface CartItem {
  foodId: string;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  addItem: (foodId: string, quantity?: number) => void;
  removeItem: (foodId: string) => void;
  updateQuantity: (foodId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getSubtotal: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (foodId, quantity = 1) => {
        set((state) => {
          const existingItem = state.items.find((item) => item.foodId === foodId);
          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.foodId === foodId
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              ),
            };
          }
          return { items: [...state.items, { foodId, quantity }] };
        });
      },
      removeItem: (foodId) => {
        set((state) => ({
          items: state.items.filter((item) => item.foodId !== foodId),
        }));
      },
      updateQuantity: (foodId, quantity) => {
        set((state) => {
          if (quantity <= 0) {
            return { items: state.items.filter((item) => item.foodId !== foodId) };
          }
          return {
            items: state.items.map((item) =>
              item.foodId === foodId ? { ...item, quantity } : item
            ),
          };
        });
      },
      clearCart: () => set({ items: [] }),
      
      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },
      getSubtotal: () => {
        return get().items.reduce((total, item) => {
          const food = FOOD_ITEMS.find((f) => f.id === item.foodId);
          return total + (food?.price || 0) * item.quantity;
        }, 0);
      },
    }),
    {
      name: "food-feast-cart",
    }
  )
);

interface AuthState {
  isLoggedIn: boolean;
  login: () => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isLoggedIn: false,
      login: () => set({ isLoggedIn: true }),
      logout: () => set({ isLoggedIn: false }),
    }),
    {
      name: "food-feast-auth",
    }
  )
);
