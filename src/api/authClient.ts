import axios from 'axios';
import type { InternalAxiosRequestConfig } from 'axios';

import { getAccessToken } from '../services/tokenService';
import { useAuthStore } from '../store/authStore';
import { AUTH_URL } from './authApi';

type RetriableRequest = InternalAxiosRequestConfig & { _retry?: boolean };

// Cliente para endpoints protegidos (con Bearer). El login/refresh usan axios sin interceptores.
export const authClient = axios.create({
  baseURL: AUTH_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

authClient.interceptors.request.use(async (config) => {
  const token = await getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// 401 (token vencido) -> renueva los tokens -> reintenta la petición una sola vez.
authClient.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    if (!axios.isAxiosError(error) || !error.config) {
      return Promise.reject(error);
    }
    const original = error.config as RetriableRequest;
    if (error.response?.status !== 401 || original._retry) {
      return Promise.reject(error);
    }
    original._retry = true;

    const newToken = await useAuthStore.getState().refreshTokens();
    if (!newToken) {
      return Promise.reject(error);
    }
    original.headers.Authorization = `Bearer ${newToken}`;
    return authClient(original);
  },
);
