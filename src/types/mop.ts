import { z } from 'zod'

export const ModeOfPaymentSchema = z.object({
  id: z.string(),
  name: z.string(),
  image: z.string().nullable(),
  deleted_at: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
})

export const ModeOfPaymentTableSchema = z.object({
  id: z.string(),
  name: z.string(),
  number_of_transactions: z.number(),
})

export const ModeOfPaymentFormSchema = z.object({
  name: z.string().min(2).max(50),
  image: z
    .custom<FileList>()
    .optional()
    .transform(file =>
      file === null || file === undefined ? undefined : file.length > 0 && file.item(0),
    )
    .refine(file => !file || (!!file && file.size <= 10 * 1024 * 1024), {
      message: 'The profile picture must be a maximum of 10MB.',
    })
    .refine(file => !file || (!!file && file.type?.startsWith('image')), {
      message: 'Only images are allowed to be sent.',
    }),
})

export type ModeOfPayment = z.infer<typeof ModeOfPaymentSchema>
export type ModeOfPaymentTable = z.infer<typeof ModeOfPaymentTableSchema>
export type ModeOfPaymentForm = z.infer<typeof ModeOfPaymentFormSchema>
