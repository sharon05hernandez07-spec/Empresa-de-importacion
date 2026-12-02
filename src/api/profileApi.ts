import type { AuthUser } from '../types/auth';
import { authClient } from './authClient';

export async function getProfile(): Promise<AuthUser> {
  const { data } = await authClient.get<AuthUser>('/auth/me');
  return data;
}
