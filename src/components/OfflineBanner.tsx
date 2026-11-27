import { StyleSheet, Text, View } from 'react-native';

import { SPACING } from '../theme/colors';
import { TYPOGRAPHY } from '../theme/typography';

interface OfflineBannerProps {
  savedAt?: string;
}

export function OfflineBanner({ savedAt }: OfflineBannerProps) {
  const when = savedAt
    ? new Date(savedAt).toLocaleString('es-CO', { dateStyle: 'medium', timeStyle: 'short' })
    : null;

  return (
    <View style={styles.container} accessibilityRole="alert">
      <Text style={styles.text}>
        ⚠️ Mostrando datos sin red{when ? ` (guardados el ${when})` : ''}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FBBF24',
    borderRadius: 12,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.md,
  },
  text: {
    color: '#0F172A',
    ...TYPOGRAPHY.caption,
    fontWeight: '600',
  },
});
