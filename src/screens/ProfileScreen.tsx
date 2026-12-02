import { useQueryClient } from '@tanstack/react-query';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ActionButton } from '../components/ActionButton';
import { ErrorState } from '../components/ErrorState';
import { LoadingState } from '../components/LoadingState';
import { ScreenHeader } from '../components/ScreenHeader';
import { profileKey, useProfile } from '../hooks/useProfile';
import { useAuthStore } from '../store/authStore';
import { useWatchlistStore } from '../store/watchlistStore';
import { COLORS, SPACING } from '../theme/colors';
import { TYPOGRAPHY } from '../theme/typography';

interface InfoRowProps {
  label: string;
  value: string;
}

function InfoRow({ label, value }: InfoRowProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

export function ProfileScreen() {
  const queryClient = useQueryClient();
  const storedUser = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const watchedCount = useWatchlistStore((state) => state.watchedIds.length);
  const { data, isPending, isError, refetch } = useProfile();

  // Mientras carga /auth/me se muestran los datos guardados al iniciar sesión.
  const user = data ?? storedUser;

  const handleLogout = async () => {
    await logout();
    queryClient.removeQueries({ queryKey: profileKey });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenHeader title="Perfil" subtitle="Tu cuenta de importaciones" />

        {isPending && !user && <LoadingState />}
        {isError && !user && (
          <ErrorState message="No se pudo cargar tu perfil." onRetry={() => refetch()} />
        )}

        {user && (
          <View style={styles.card}>
            {user.image ? (
              <Image source={{ uri: user.image }} style={styles.avatar} />
            ) : null}
            <Text style={styles.name}>
              {user.firstName} {user.lastName}
            </Text>
            <InfoRow label="Usuario" value={user.username} />
            <InfoRow label="Correo" value={user.email} />
            <InfoRow label="Envíos en seguimiento" value={String(watchedCount)} />
          </View>
        )}

        <View style={styles.action}>
          <ActionButton label="Cerrar sesión" variant="secondary" onPress={handleLogout} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.lg * 2,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md,
    alignItems: 'center',
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    marginBottom: SPACING.sm,
    backgroundColor: COLORS.border,
  },
  name: {
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
    ...TYPOGRAPHY.heading,
  },
  row: {
    alignSelf: 'stretch',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  rowLabel: {
    color: COLORS.textSecondary,
    ...TYPOGRAPHY.label,
  },
  rowValue: {
    color: COLORS.textPrimary,
    flexShrink: 1,
    textAlign: 'right',
    marginLeft: SPACING.md,
    ...TYPOGRAPHY.body,
  },
  action: {
    marginTop: SPACING.lg,
  },
});
