import { useQuery } from '@tanstack/react-query';

import { getProfile } from '../api/profileApi';
import { useAuthStore } from '../store/authStore';

export const profileKey = ['auth', 'me'] as const;

export function useProfile() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  return useQuery({
    queryKey: profileKey,
    queryFn: getProfile,
    enabled: isAuthenticated,
  });
}
