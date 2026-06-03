import { z } from 'zod'

/**
 * Strips HTML tags from a string to prevent XSS.
 * Applied as a Zod transform on all text inputs.
 */
function stripHtml(value: string): string {
  return value.replace(/<[^>]*>/g, '').trim()
}

/** Max input lengths to prevent abuse */
const MAX_NAME_LENGTH = 100
const MAX_EMAIL_LENGTH = 254 // RFC 5321
const MAX_PASSWORD_LENGTH = 128
const MIN_PASSWORD_LENGTH = 8

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'El email es obligatorio')
    .max(MAX_EMAIL_LENGTH, `Máximo ${MAX_EMAIL_LENGTH} caracteres`)
    .email('Ingresa un email válido')
    .transform((val) => stripHtml(val).toLowerCase()),
  password: z
    .string()
    .min(1, 'La contraseña es obligatoria')
    .min(MIN_PASSWORD_LENGTH, `Mínimo ${MIN_PASSWORD_LENGTH} caracteres`)
    .max(MAX_PASSWORD_LENGTH, `Máximo ${MAX_PASSWORD_LENGTH} caracteres`),
})

export const registerSchema = z
  .object({
    name: z
      .string()
      .min(1, 'El nombre es obligatorio')
      .min(2, 'El nombre debe tener al menos 2 caracteres')
      .max(MAX_NAME_LENGTH, `Máximo ${MAX_NAME_LENGTH} caracteres`)
      .transform(stripHtml),
    email: z
      .string()
      .min(1, 'El email es obligatorio')
      .max(MAX_EMAIL_LENGTH, `Máximo ${MAX_EMAIL_LENGTH} caracteres`)
      .email('Ingresa un email válido')
      .transform((val) => stripHtml(val).toLowerCase()),
    password: z
      .string()
      .min(1, 'La contraseña es obligatoria')
      .min(MIN_PASSWORD_LENGTH, `Mínimo ${MIN_PASSWORD_LENGTH} caracteres`)
      .max(MAX_PASSWORD_LENGTH, `Máximo ${MAX_PASSWORD_LENGTH} caracteres`),
    confirmPassword: z
      .string()
      .min(1, 'Confirma tu contraseña'),
    acceptTerms: z
      .boolean()
      .refine((val) => val === true, 'Debes aceptar los términos y condiciones'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Las contraseñas no coinciden',
    path: ['confirmPassword'],
  })

export type LoginFormData = z.infer<typeof loginSchema>
export type RegisterFormData = z.infer<typeof registerSchema>
