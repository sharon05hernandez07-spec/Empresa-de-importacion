import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import type { DefaultValues } from 'react-hook-form';
import { useForm } from 'react-hook-form';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from 'react-native';

import { ORIGIN_COUNTRIES } from '../data/countries';
import type { ShipmentFormInput, ShipmentFormValues } from '../schemas/shipment.schema';
import { SHIPMENT_STATUSES, shipmentSchema } from '../schemas/shipment.schema';
import { COLORS, SPACING, STATUS_LABELS } from '../theme/colors';
import { ActionButton } from './ActionButton';
import { ChipField } from './ChipField';
import { FormField } from './FormField';

export const EMPTY_SHIPMENT: DefaultValues<ShipmentFormInput> = {
  reference: '',
  supplier: '',
  product: '',
  quantity: '',
  originCountry: undefined,
  destinationPort: '',
  status: 'ordered',
  eta: '',
};

const STATUS_OPTIONS = SHIPMENT_STATUSES.map((value) => ({
  value,
  label: STATUS_LABELS[value],
}));

const COUNTRY_OPTIONS = ORIGIN_COUNTRIES.map((value) => ({ value, label: value }));

interface ShipmentFormProps {
  initialValues?: ShipmentFormInput;
  submitLabel: string;
  isSubmitting: boolean;
  onSubmit: (values: ShipmentFormValues) => void;
}

export function ShipmentForm({
  initialValues,
  submitLabel,
  isSubmitting,
  onSubmit,
}: ShipmentFormProps) {
  // Tres genéricos: tipo de entrada del formulario, contexto, tipo de salida validado.
  const { control, handleSubmit, reset } = useForm<ShipmentFormInput, unknown, ShipmentFormValues>({
    resolver: zodResolver(shipmentSchema),
    defaultValues: initialValues ?? EMPTY_SHIPMENT,
    mode: 'onBlur',
  });

  // En edición los datos llegan después de montar: se precargan con reset().
  useEffect(() => {
    if (initialValues) {
      reset(initialValues);
    }
  }, [initialValues, reset]);

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <FormField
          control={control}
          name="reference"
          label="Referencia"
          placeholder="IMP-2026-005"
          autoCapitalize="characters"
          autoCorrect={false}
        />
        <FormField control={control} name="supplier" label="Proveedor" placeholder="Nombre del proveedor" />
        <FormField control={control} name="product" label="Producto" placeholder="Qué se importa" />
        <FormField
          control={control}
          name="quantity"
          label="Cantidad"
          placeholder="0"
          keyboardType="number-pad"
        />
        <ChipField control={control} name="originCountry" label="País de origen" options={COUNTRY_OPTIONS} />
        <FormField
          control={control}
          name="destinationPort"
          label="Puerto destino"
          placeholder="Cartagena"
        />
        <ChipField control={control} name="status" label="Estado" options={STATUS_OPTIONS} />
        <FormField
          control={control}
          name="eta"
          label="ETA"
          placeholder="AAAA-MM-DD"
          keyboardType="numbers-and-punctuation"
          autoCorrect={false}
        />

        <ActionButton
          label={isSubmitting ? 'Guardando...' : submitLabel}
          onPress={isSubmitting ? () => undefined : handleSubmit(onSubmit)}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SPACING.md,
    paddingBottom: SPACING.lg * 2,
  },
});
