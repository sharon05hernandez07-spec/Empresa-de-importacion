import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { COLORS, SPACING } from '../theme/colors';

export function LoadingState() {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={COLORS.accent} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: SPACING.lg * 2,
  },
});