import { create } from 'zustand';
import axios from '../utils/axios';

export const useFoodStore = create((set) => ({
  foods: [],
  loading: false,
  error: null,

  fetchFoods: async () => {
    set({ loading: true, error: null });
    try {
      const res = await axios.get('/api/foods');
      set({ foods: res.data, loading: false });
    } catch (err) {
      set({ error: err.message, loading: false });
    }
  },
}));
