export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthUser {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image?: string;
}

// Respuesta de /auth/login (y de /auth/me, sin tokens): tokens + datos del usuario.
export interface AuthResponse extends AuthTokens, AuthUser {}

export interface LoginCredentials {
  username: string;
  password: string;
}
