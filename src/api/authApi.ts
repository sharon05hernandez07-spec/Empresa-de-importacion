import axios from 'axios';

import type { AuthResponse, AuthTokens, LoginCredentials } from '../types/auth';

// API de prueba del bootcamp (usuario: emilys / contraseña: emilyspass).
export const AUTH_URL = 'https://dummyjson.com';

// Se usa axios "pelado" (sin interceptores): aún no hay token y evita bucles al refrescar.
export async function loginRequest(credentials: LoginCredentials): Promise<AuthResponse> {
  const { data } = await axios.post<AuthResponse>(
    `${AUTH_URL}/auth/login`,
    { ...credentials, expiresInMins: 30 },
    { timeout: 10000 },
  );
  return data;
}

export async function refreshRequest(refreshToken: string): Promise<AuthTokens> {
  const { data } = await axios.post<AuthTokens>(
    `${AUTH_URL}/auth/refresh`,
    { refreshToken, expiresInMins: 30 },
    { timeout: 10000 },
  );
  return data;
}

export function getAuthErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return 'No se pudo conectar. Revisa tu conexión a internet.';
    }
    if (error.response.status === 400 || error.response.status === 401) {
      return 'Usuario o contraseña incorrectos.';
    }
  }
  return 'Ocurrió un error inesperado. Intenta de nuevo.';
}
