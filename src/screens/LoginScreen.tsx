import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ActionButton } from '../components/ActionButton';
import { FormField } from '../components/FormField';
import { loginSchema } from '../schemas/auth.schema';
import type { LoginFormValues } from '../schemas/auth.schema';
import { useAuthStore } from '../store/authStore';
import { COLORS, SPACING } from '../theme/colors';
import { TYPOGRAPHY } from '../theme/typography';

export function LoginScreen() {
  const login = useAuthStore((state) => state.login);
  const isLoading = useAuthStore((state) => state.isLoading);
  const error = useAuthStore((state) => state.error);
  const clearError = useAuthStore((state) => state.clearError);

  const { control, handleSubmit } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
    mode: 'onBlur',
  });

  const onSubmit = async (values: LoginFormValues) => {
    try {
      await login(values);
      // Al autenticarse, RootNavigator cambia solo a la app. No hay que navegar a mano.
    } catch {
      // El mensaje ya quedó en el store (error) y se muestra abajo.
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.logo}>🚢</Text>
          <Text style={styles.title}>Importaciones</Text>
          <Text style={styles.subtitle}>Inicia sesión para ver tus envíos</Text>

          <FormField
            control={control}
            name="username"
            label="Usuario"
            placeholder="emilys"
            autoCapitalize="none"
            autoCorrect={false}
            onFocus={clearError}
          />
          <FormField
            control={control}
            name="password"
            label="Contraseña"
            placeholder="••••••"
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
            onFocus={clearError}
          />

          {error && (
            <View style={styles.errorBox} accessibilityRole="alert">
              <Text style={styles.errorText}>{error}</Text>
            </View>
          )}

          <ActionButton
            label={isLoading ? 'Ingresando...' : 'Iniciar sesión'}
            onPress={isLoading ? () => undefined : handleSubmit(onSubmit)}
          />

          <Text style={styles.hint}>Usuario de prueba: emilys / emilyspass</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: SPACING.lg,
  },
  logo: {
    fontSize: 48,
    textAlign: 'center',
  },
  title: {
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginTop: SPACING.sm,
    ...TYPOGRAPHY.title,
  },
  subtitle: {
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.lg,
    ...TYPOGRAPHY.body,
  },
  errorBox: {
    backgroundColor: '#7F1D1D',
    borderRadius: 12,
    padding: SPACING.sm + 2,
    marginBottom: SPACING.md,
  },
  errorText: {
    color: '#FECACA',
    ...TYPOGRAPHY.caption,
  },
  hint: {
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.md,
    ...TYPOGRAPHY.caption,
  },
});
