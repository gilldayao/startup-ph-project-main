import { z } from 'zod'

export const CatgorySchema = z.object({
  id: z.string(),
  name: z.string(),
  deleted_at: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
})

export const CategoryTableSchema = z.object({
  id: z.string(),
  name: z.string(),
  number_of_transactions: z.number(),
})

export const CategoryFormSchema = z.object({
  name: z.string().min(2).max(50),
})

export type Category = z.infer<typeof CatgorySchema>
export type CategoryTable = z.infer<typeof CategoryTableSchema>
export type CategoryForm = z.infer<typeof CategoryFormSchema>
