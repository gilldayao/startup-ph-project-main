import { z } from 'zod'

export const AuthFormSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
})

export type AuthForm = z.infer<typeof AuthFormSchema>
