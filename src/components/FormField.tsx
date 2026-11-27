import type { Control, FieldPath, FieldValues } from 'react-hook-form';
import { Controller } from 'react-hook-form';
import type { TextInputProps } from 'react-native';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import { COLORS, SPACING } from '../theme/colors';
import { TYPOGRAPHY } from '../theme/typography';

interface FormFieldProps<T extends FieldValues> extends Omit<TextInputProps, 'value'> {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
}

export function FormField<T extends FieldValues>({
  control,
  name,
  label,
  ...inputProps
}: FormFieldProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <View style={styles.container}>
          <Text style={styles.label}>{label}</Text>
          <TextInput
            {...inputProps}
            value={field.value == null ? '' : String(field.value)}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            placeholderTextColor={COLORS.textSecondary}
            style={[styles.input, fieldState.error && styles.inputError]}
            accessibilityLabel={label}
            accessibilityState={{ disabled: inputProps.editable === false }}
          />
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
  inputError: {
    borderColor: '#F87171',
  },
  error: {
    color: '#F87171',
    marginTop: SPACING.xs,
    ...TYPOGRAPHY.caption,
  },
});
