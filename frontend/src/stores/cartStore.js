// src/stores/cartStore.js
import { create } from 'zustand';

export const useCartStore = create((set) => ({
  items: [],

  setItems: (newItems) => set({ items: newItems }),

  addItem: (item) =>
    set((state) => ({
      items: [...state.items, item],
    })),

  removeItem: (itemId) =>
    set((state) => ({
      items: state.items.filter((item) => item._id !== itemId),
    })),

  clearCart: () => set({ items: [] }),
}));
