import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { appStorage } from '../storage/appStorage';

interface WatchlistState {
  watchedIds: string[];
  toggleWatch: (shipmentId: string) => void;
  clearWatchlist: () => void;
}

export const useWatchlistStore = create<WatchlistState>()(
  persist(
    (set) => ({
      watchedIds: [],
      toggleWatch: (shipmentId) =>
        set((state) => ({
          watchedIds: state.watchedIds.includes(shipmentId)
            ? state.watchedIds.filter((id) => id !== shipmentId)
            : [...state.watchedIds, shipmentId],
        })),
      clearWatchlist: () => set({ watchedIds: [] }),
    }),
    {
      name: 'watchlist',
      storage: createJSONStorage(() => appStorage),
      partialize: (state) => ({ watchedIds: state.watchedIds }),
    },
  ),
);
