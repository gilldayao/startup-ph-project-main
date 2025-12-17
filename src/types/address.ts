import { z } from 'zod'

export const AddressSchema = z.object({
  id: z.string(),
  street: z.string(),
  barangay: z.string(),
  city: z.string(),
  deleted_at: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
})
export const AddressFormSchema = z.object({
  street: z.string().optional(),
  barangay: z.string().optional(),
  city: z.string().optional(),
})

export type Address = z.infer<typeof AddressSchema>
export type AddressForm = z.infer<typeof AddressFormSchema>
