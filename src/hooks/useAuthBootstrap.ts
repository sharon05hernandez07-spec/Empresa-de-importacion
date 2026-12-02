import { useEffect, useState } from 'react';

import { getRefreshToken } from '../services/tokenService';
import { useAuthStore } from '../store/authStore';

// Devuelve true cuando la sesión guardada ya se leyó y se comprobó.
// Evita ver un "parpadeo" de Login antes de que Zustand lea el AsyncStorage.
export function useAuthBootstrap(): boolean {
  const [hydrated, setHydrated] = useState(() => useAuthStore.persist.hasHydrated());
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const unsubscribe = useAuthStore.persist.onFinishHydration(() => setHydrated(true));
    setHydrated(useAuthStore.persist.hasHydrated());
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }
    let active = true;
    (async () => {
      const { isAuthenticated, logout } = useAuthStore.getState();
      if (isAuthenticated) {
        // Si dice "autenticada" pero los tokens ya no están, la sesión no es válida.
        const refreshToken = await getRefreshToken().catch(() => null);
        if (!refreshToken) {
          await logout();
        }
      }
      if (active) {
        setChecked(true);
      }
    })();
    return () => {
      active = false;
    };
  }, [hydrated]);

  return hydrated && checked;
}
