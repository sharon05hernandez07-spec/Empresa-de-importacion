import * as SecureStore from 'expo-secure-store';
import { useCallback, useEffect, useState } from 'react';

// Dato sensible del dominio: código del agente aduanal.
// Va en SecureStore (Keychain / Keystore, cifrado), nunca en AsyncStorage.
const SECURE_KEY = 'customs_agent_code';

export function useSecureCode() {
  const [hasCode, setHasCode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    SecureStore.getItemAsync(SECURE_KEY)
      .then((value) => {
        if (active) {
          setHasCode(value !== null);
        }
      })
      .catch(() => undefined)
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const saveCode = useCallback(async (code: string) => {
    await SecureStore.setItemAsync(SECURE_KEY, code);
    setHasCode(true);
  }, []);

  const removeCode = useCallback(async () => {
    await SecureStore.deleteItemAsync(SECURE_KEY);
    setHasCode(false);
  }, []);

  return { hasCode, isLoading, saveCode, removeCode };
}
