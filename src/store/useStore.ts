import { create } from "zustand";
import { persist } from "zustand/middleware";

interface StoreState {
  favorites: number[];
  watchHistory: number[];
  continueWatching: { id: number; progress: number }[];
  toggleFavorite: (id: number) => void;
  isFavorite: (id: number) => boolean;
  addToHistory: (id: number) => void;
  updateProgress: (id: number, progress: number) => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      favorites: [],
      watchHistory: [],
      continueWatching: [],
      toggleFavorite: (id) =>
        set((s) => ({
          favorites: s.favorites.includes(id)
            ? s.favorites.filter((f) => f !== id)
            : [...s.favorites, id],
        })),
      isFavorite: (id) => get().favorites.includes(id),
      addToHistory: (id) =>
        set((s) => ({
          watchHistory: [id, ...s.watchHistory.filter((h) => h !== id)].slice(0, 50),
        })),
      updateProgress: (id, progress) =>
        set((s) => ({
          continueWatching: [
            { id, progress },
            ...s.continueWatching.filter((c) => c.id !== id),
          ].slice(0, 20),
        })),
    }),
    { name: "streamvibe-store" }
  )
);
