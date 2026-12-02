import { z } from 'zod';

export const loginSchema = z.object({
  username: z
    .string()
    .trim()
    .min(2, 'El usuario debe tener al menos 2 caracteres')
    .max(50, 'El usuario no puede superar 50 caracteres'),
  password: z
    .string()
    .min(6, 'La contraseña debe tener al menos 6 caracteres')
    .max(100, 'Contraseña demasiado larga'),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
