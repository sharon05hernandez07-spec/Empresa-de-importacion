import type { Control, FieldPath, FieldValues } from 'react-hook-form';
import { Controller } from 'react-hook-form';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { COLORS, SPACING } from '../theme/colors';
import { TYPOGRAPHY } from '../theme/typography';

interface ChipOption {
  value: string;
  label: string;
}

interface ChipFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  options: ChipOption[];
}

export function ChipField<T extends FieldValues>({
  control,
  name,
  label,
  options,
}: ChipFieldProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <View style={styles.container}>
          <Text style={styles.label}>{label}</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {options.map((option) => {
              const selected = field.value === option.value;
              return (
                <Pressable
                  key={option.value}
                  onPress={() => field.onChange(option.value)}
                  accessibilityRole="button"
                  accessibilityLabel={`${label}: ${option.label}`}
                  accessibilityState={{ selected }}
                  style={[styles.chip, selected && styles.chipSelected]}
                >
                  <Text style={[styles.chipLabel, selected && styles.chipLabelSelected]}>
                    {option.label}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
          {fieldState.error && (
            <Text style={styles.error} accessibilityRole="alert">
              {fieldState.error.message}
            </Text>
          )}
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.md,
  },
  label: {
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
    ...TYPOGRAPHY.label,
  },
  chip: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 999,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs + 2,
    marginRight: SPACING.sm,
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
  error: {
    color: '#F87171',
    marginTop: SPACING.xs,
    ...TYPOGRAPHY.caption,
  },
});
