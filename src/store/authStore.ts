import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { getAuthErrorMessage, loginRequest, refreshRequest } from '../api/authApi';
import { clearTokens, getRefreshToken, saveTokens } from '../services/tokenService';
import { appStorage } from '../storage/appStorage';
import type { AuthUser, LoginCredentials } from '../types/auth';

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  // Devuelve el nuevo access token, o null si la sesión ya no se puede renovar.
  refreshTokens: () => Promise<string | null>;
  clearError: () => void;
}

// Si varias peticiones fallan con 401 a la vez, solo se hace UN refresh.
let refreshInFlight: Promise<string | null> | null = null;

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (credentials) => {
        set({ isLoading: true, error: null });
        try {
          const response = await loginRequest(credentials);
          await saveTokens({
            accessToken: response.accessToken,
            refreshToken: response.refreshToken,
          });
          set({
            user: {
              id: response.id,
              username: response.username,
              email: response.email,
              firstName: response.firstName,
              lastName: response.lastName,
              image: response.image,
            },
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error) {
          set({ error: getAuthErrorMessage(error), isLoading: false });
          throw error;
        }
      },

      logout: async () => {
        await clearTokens().catch(() => undefined);
        set({ user: null, isAuthenticated: false, isLoading: false, error: null });
      },

      refreshTokens: () => {
        if (!refreshInFlight) {
          refreshInFlight = (async () => {
            try {
              const refreshToken = await getRefreshToken();
              if (!refreshToken) {
                await get().logout();
                return null;
              }
              const tokens = await refreshRequest(refreshToken);
              await saveTokens(tokens);
              return tokens.accessToken;
            } catch {
              await get().logout();
              return null;
            } finally {
              refreshInFlight = null;
            }
          })();
        }
        return refreshInFlight;
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => appStorage),
      // Solo datos NO sensibles. Los tokens están en SecureStore, nunca aquí.
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    },
  ),
);
