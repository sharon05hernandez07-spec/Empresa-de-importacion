import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { appStorage } from '../storage/appStorage';

export type SortOrder = 'asc' | 'desc';

interface PreferencesState {
  sortOrder: SortOrder; // orden por ETA
  compactMode: boolean;
  hideDelivered: boolean;
  setSortOrder: (value: SortOrder) => void;
  setCompactMode: (value: boolean) => void;
  setHideDelivered: (value: boolean) => void;
  resetPreferences: () => void;
}

const DEFAULTS = {
  sortOrder: 'asc',
  compactMode: false,
  hideDelivered: false,
} as const;

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set) => ({
      ...DEFAULTS,
      setSortOrder: (value) => set({ sortOrder: value }),
      setCompactMode: (value) => set({ compactMode: value }),
      setHideDelivered: (value) => set({ hideDelivered: value }),
      resetPreferences: () => set({ ...DEFAULTS }),
    }),
    {
      name: 'preferences',
      storage: createJSONStorage(() => appStorage),
      // Solo se guardan los valores, no las funciones.
      partialize: (state) => ({
        sortOrder: state.sortOrder,
        compactMode: state.compactMode,
        hideDelivered: state.hideDelivered,
      }),
    },
  ),
);
