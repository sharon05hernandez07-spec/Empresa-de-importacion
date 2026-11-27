import { useShallow } from 'zustand/react/shallow';

import { usePreferencesStore } from '../store/preferencesStore';

export type { SortOrder } from '../store/preferencesStore';

// Toda la lógica de preferencias vive aquí: las pantallas no tocan el storage.
export function usePreferences() {
  return usePreferencesStore(
    useShallow((state) => ({
      sortOrder: state.sortOrder,
      compactMode: state.compactMode,
      hideDelivered: state.hideDelivered,
      setSortOrder: state.setSortOrder,
      setCompactMode: state.setCompactMode,
      setHideDelivered: state.setHideDelivered,
      resetPreferences: state.resetPreferences,
    })),
  );
}
