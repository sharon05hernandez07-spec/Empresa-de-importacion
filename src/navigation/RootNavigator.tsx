import { StyleSheet, View } from 'react-native';

import { LoadingState } from '../components/LoadingState';
import { useAuthBootstrap } from '../hooks/useAuthBootstrap';
import { useAuthStore } from '../store/authStore';
import { COLORS } from '../theme/colors';
import { AuthStack } from './AuthStack';
import { RootTabs } from './RootTabs';

// Navegación condicional: sin sesión -> Login; con sesión -> la app (tabs).
export function RootNavigator() {
  const ready = useAuthBootstrap();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (!ready) {
    return (
      <View style={styles.splash}>
        <LoadingState />
      </View>
    );
  }

  return isAuthenticated ? <RootTabs /> : <AuthStack />;
}

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
  },
});
