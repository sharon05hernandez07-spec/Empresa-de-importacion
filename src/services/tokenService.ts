import * as SecureStore from 'expo-secure-store';

import type { AuthTokens } from '../types/auth';

// Los tokens viven SOLO en SecureStore (cifrado). Nunca en AsyncStorage ni en la UI.
const KEYS = {
  access: 'auth_access_token',
  refresh: 'auth_refresh_token',
} as const;

export async function saveTokens(tokens: AuthTokens): Promise<void> {
  await Promise.all([
    SecureStore.setItemAsync(KEYS.access, tokens.accessToken),
    SecureStore.setItemAsync(KEYS.refresh, tokens.refreshToken),
  ]);
}

export function getAccessToken(): Promise<string | null> {
  return SecureStore.getItemAsync(KEYS.access);
}

export function getRefreshToken(): Promise<string | null> {
  return SecureStore.getItemAsync(KEYS.refresh);
}

export async function clearTokens(): Promise<void> {
  await Promise.all([
    SecureStore.deleteItemAsync(KEYS.access),
    SecureStore.deleteItemAsync(KEYS.refresh),
  ]);
}
