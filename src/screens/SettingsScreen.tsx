import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useQueryClient } from '@tanstack/react-query';

import { ActionButton } from '../components/ActionButton';
import { ScreenHeader } from '../components/ScreenHeader';
import { usePreferences } from '../hooks/usePreferences';
import type { SortOrder } from '../hooks/usePreferences';
import { shipmentKeys } from '../hooks/useShipments';
import { useSecureCode } from '../hooks/useSecureCode';
import { clearShipmentsCache } from '../storage/shipmentsCache';
import { COLORS, SPACING } from '../theme/colors';
import { TYPOGRAPHY } from '../theme/typography';

const SORT_OPTIONS: { value: SortOrder; label: string }[] = [
  { value: 'asc', label: 'ETA más próxima primero' },
  { value: 'desc', label: 'ETA más lejana primero' },
];

const MIN_CODE_LENGTH = 4;

export function SettingsScreen() {
  const queryClient = useQueryClient();
  const {
    sortOrder,
    compactMode,
    hideDelivered,
    setSortOrder,
    setCompactMode,
    setHideDelivered,
    resetPreferences,
  } = usePreferences();
  const { hasCode, isLoading, saveCode, removeCode } = useSecureCode();
  const [codeInput, setCodeInput] = useState('');
  const [codeError, setCodeError] = useState<string | null>(null);

  const handleSaveCode = async () => {
    if (codeInput.trim().length < MIN_CODE_LENGTH) {
      setCodeError(`El código debe tener al menos ${MIN_CODE_LENGTH} caracteres`);
      return;
    }
    try {
      await saveCode(codeInput.trim());
      setCodeInput('');
      setCodeError(null);
    } catch {
      setCodeError('No se pudo guardar el código en este dispositivo');
    }
  };

  const handleRemoveCode = async () => {
    try {
      await removeCode();
    } catch {
      setCodeError('No se pudo borrar el código');
    }
  };

  const handleClearCache = async () => {
    await clearShipmentsCache();
    // Se descarta también la copia en memoria de TanStack Query para que se vea el efecto.
    queryClient.removeQueries({ queryKey: shipmentKeys.all });
    Alert.alert('Listo', 'Se borró la caché offline de envíos.');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <ScreenHeader title="Ajustes" subtitle="Se guardan solos, sin botón de guardar" />

          <Text style={styles.section}>Lista de envíos</Text>

          <View style={styles.row}>
            <Text style={styles.rowLabel}>Orden de la lista</Text>
            <View style={styles.chips}>
              {SORT_OPTIONS.map((option) => {
                const selected = sortOrder === option.value;
                return (
                  <Pressable
                    key={option.value}
                    onPress={() => setSortOrder(option.value)}
                    accessibilityRole="radio"
                    accessibilityState={{ selected }}
                    style={[styles.chip, selected && styles.chipSelected]}
                  >
                    <Text style={[styles.chipLabel, selected && styles.chipLabelSelected]}>
                      {option.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <View style={styles.switchRow}>
            <View style={styles.switchText}>
              <Text style={styles.rowLabel}>Modo compacto</Text>
              <Text style={styles.hint}>Muestra menos información en cada tarjeta.</Text>
            </View>
            <Switch
              value={compactMode}
              onValueChange={setCompactMode}
              accessibilityLabel="Modo compacto"
              trackColor={{ true: COLORS.accent, false: COLORS.border }}
            />
          </View>

          <View style={styles.switchRow}>
            <View style={styles.switchText}>
              <Text style={styles.rowLabel}>Ocultar entregados</Text>
              <Text style={styles.hint}>No muestra los envíos ya entregados.</Text>
            </View>
            <Switch
              value={hideDelivered}
              onValueChange={setHideDelivered}
              accessibilityLabel="Ocultar entregados"
              trackColor={{ true: COLORS.accent, false: COLORS.border }}
            />
          </View>

          <Text style={styles.section}>Seguridad</Text>
          <Text style={styles.hint}>
            Código del agente aduanal. Se guarda cifrado en el dispositivo y nunca se muestra.
          </Text>

          <Text style={[styles.status, hasCode && styles.statusOk]}>
            {isLoading ? 'Comprobando...' : hasCode ? 'Código guardado ✓' : 'Sin código guardado'}
          </Text>

          <TextInput
            value={codeInput}
            onChangeText={setCodeInput}
            placeholder="Nuevo código"
            placeholderTextColor={COLORS.textSecondary}
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
            accessibilityLabel="Código del agente aduanal"
            style={styles.input}
          />
          {codeError && (
            <Text style={styles.error} accessibilityRole="alert">
              {codeError}
            </Text>
          )}

          <View style={styles.buttons}>
            <ActionButton label="Guardar código" onPress={handleSaveCode} />
            {hasCode && (
              <View style={styles.buttonGap}>
                <ActionButton label="Borrar código" variant="secondary" onPress={handleRemoveCode} />
              </View>
            )}
          </View>

          <Text style={styles.section}>Datos</Text>
          <ActionButton label="Borrar caché offline" variant="secondary" onPress={handleClearCache} />
          <View style={styles.buttonGap}>
            <ActionButton
              label="Restablecer preferencias"
              variant="secondary"
              onPress={resetPreferences}
            />
          </View>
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
    paddingBottom: SPACING.lg * 2,
    paddingHorizontal: SPACING.md,
  },
  section: {
    color: COLORS.accent,
    marginTop: SPACING.lg,
    marginBottom: SPACING.sm,
    ...TYPOGRAPHY.heading,
  },
  row: {
    marginBottom: SPACING.md,
  },
  rowLabel: {
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
    ...TYPOGRAPHY.body,
  },
  hint: {
    color: COLORS.textSecondary,
    ...TYPOGRAPHY.caption,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  chip: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 999,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs + 2,
    marginRight: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  chipSelected: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
  },
  chipLabel: {
    color: COLORS.textSecondary,
    ...TYPOGRAPHY.label,
  },
  chipLabelSelected: {
    color: COLORS.background,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  switchText: {
    flex: 1,
    marginRight: SPACING.md,
  },
  status: {
    color: COLORS.textSecondary,
    marginTop: SPACING.sm,
    marginBottom: SPACING.sm,
    ...TYPOGRAPHY.label,
  },
  statusOk: {
    color: '#34D399',
  },
  input: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 2,
    color: COLORS.textPrimary,
    ...TYPOGRAPHY.body,
  },
  error: {
    color: '#F87171',
    marginTop: SPACING.xs,
    ...TYPOGRAPHY.caption,
  },
  buttons: {
    marginTop: SPACING.md,
  },
  buttonGap: {
    marginTop: SPACING.sm,
  },
});
