import { z } from 'zod'

export const ModeOfPaymentSchema = z.object({
  id: z.string(),
  name: z.string(),
  image: z.string().nullable(),
  deleted_at: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
})

export const ClientSchema = z.object({
  id: z.string(),
  address_id: z.string(),
  first_name: z.string(),
  middle_name: z.string().nullable(),
  last_name: z.string().nullable(),
  contact_number: z.string(),
  email: z.string(),
  notes: z.string(),
  deleted_at: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
})

export type ModeOfPayment = z.infer<typeof ModeOfPaymentSchema>
export type Client = z.infer<typeof ClientSchema>
