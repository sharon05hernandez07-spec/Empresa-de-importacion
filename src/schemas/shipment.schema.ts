import { z } from 'zod';

import { ORIGIN_COUNTRIES } from '../data/countries';

export const SHIPMENT_STATUSES = [
  'ordered',
  'in_transit',
  'in_customs',
  'cleared',
  'delivered',
] as const;

const isRealDate = (value: string) => {
  const date = new Date(`${value}T00:00:00`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
};

export const shipmentSchema = z.object({
  reference: z
    .string()
    .trim()
    .regex(/^IMP-\d{4}-\d{3}$/, 'Formato: IMP-2026-001'),
  supplier: z.string().trim().min(2, 'Mínimo 2 caracteres'),
  product: z.string().trim().min(2, 'Mínimo 2 caracteres'),
  // z.coerce convierte el texto del input a número; el tipo de ENTRADA es unknown.
  quantity: z.coerce
    .number({ error: 'Debe ser un número' })
    .int('Debe ser un entero')
    .positive('Debe ser mayor que 0'),
  originCountry: z.enum(ORIGIN_COUNTRIES, { error: 'Elige un país' }),
  destinationPort: z.string().trim().min(2, 'Mínimo 2 caracteres'),
  status: z.enum(SHIPMENT_STATUSES),
  eta: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Formato: AAAA-MM-DD')
    .refine(isRealDate, 'La fecha no existe'),
});

// Lo que maneja el formulario (texto) vs. lo que sale ya validado (números, enums).
export type ShipmentFormInput = z.input<typeof shipmentSchema>;
export type ShipmentFormValues = z.output<typeof shipmentSchema>;
