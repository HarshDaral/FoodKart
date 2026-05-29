import { create } from 'zustand';

const getUserFromStorage = () => {
  try {
    const stored = localStorage.getItem('userInfo');
    if (!stored) return { user: null, token: null };

    const parsed = JSON.parse(stored);
    if (!parsed.user || !parsed.token) {
      return { user: null, token: null };
    }

    return parsed;
  } catch (err) {
    console.error('Error parsing userInfo from storage:', err);
    return { user: null, token: null };
  }
};

export const useUserStore = create((set) => ({
  ...getUserFromStorage(),

  login: (user, token) => {
    const userInfo = { user, token };
    localStorage.setItem('userInfo', JSON.stringify(userInfo));
    set(userInfo);
  },

  logout: () => {
    localStorage.removeItem('userInfo');
    set({ user: null, token: null });
  },
}));
