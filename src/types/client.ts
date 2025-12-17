import { z } from 'zod'

import { AddressFormSchema, AddressSchema } from './address'

export const ClientSchema = z.object({
  id: z.string(),
  address_id: z.string(),
  first_name: z.string(),
  middle_name: z.string().nullable(),
  last_name: z.string(),
  contact_number: z.string(),
  email: z.string().email(),
  notes: z.string().nullable(),
  deleted_at: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
  full_address: z.string(),
  address: AddressSchema,
})

export const ClientTableSchema = z.object({
  id: z.string(),
  name: z.string(),
  number_of_transactions: z.number(),
  most_recent_transaction: z.string(),
})

export const ExportSchema = z.object({
  id: z.string(),
  name: z.string(),
  number_of_transactions: z.number(),
  most_recent_transaction: z.string(),
  contact_number: z.string(),
  email: z.string().email(),
  notes: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
  full_address: z.string(),
})

export const ClientFormSchema = z.object({
  first_name: z.string().min(2).max(50),
  middle_name: z.string().max(50).optional(),
  last_name: z.string().min(2).max(50),
  contact_number: z.string().optional(),
  email: z.string().email().optional().or(z.literal('')),
  notes: z.string().max(500).optional(),
})

export const CombinedFormSchema = z.object({
  ...ClientFormSchema.shape,
  ...AddressFormSchema.shape,
})

export type Client = z.infer<typeof ClientSchema>
export type ClientTable = z.infer<typeof ClientTableSchema>
export type ExportTable = z.infer<typeof ExportSchema>
export type ClientForm = z.infer<typeof ClientFormSchema>
export type CombinedForm = z.infer<typeof CombinedFormSchema>
