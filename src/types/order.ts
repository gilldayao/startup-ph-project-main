import { z } from 'zod'

import { ItemSchema } from './item'

export const OrderSchema = z.object({
  id: z.string(),
  item_id: z.string(),
  client_id: z.string(),
  payment: z.string(),
  item_count: z.string(),
  deleted_at: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
  name: z.string(),
  price: z.number(),
})

export const OrderReceiptSchema = z.object({
  id: z.number(),
  item_id: z.number(),
  client_id: z.number(),
  payment: z.number(),
  item_count: z.number(),
  deleted_at: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
  name: z.string(),
  price: z.number(),
  item: ItemSchema,
})

export type Order = z.infer<typeof OrderSchema>
export type OrderReceipt = z.infer<typeof OrderReceiptSchema>
