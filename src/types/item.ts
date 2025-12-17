import { z } from 'zod'

export const ItemSchema = z.object({
  id: z.string(),
  category_id: z.string().nullable(),
  category_name: z.string(),
  subcategory: z.enum(['item', 'service']),
  name: z.string(),
  status: z.enum(['active', 'inactive']),
  image: z.string().nullable(),
  price: z.number(),
  description: z.string().nullable(),
  deleted_at: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
})

export const ItemTableSchema = z.object({
  id: z.string(),
  name: z.string(),
  price: z.number(),
  category_id: z.string().nullable(),
  subcategory: z.enum(['item', 'service']),
  number_of_items_sold: z.number(),
  status: z.enum(['active', 'inactive']),
  image: z.string().nullable(),
})

export const ExportTableSchema = z.object({
  id: z.string(),
  name: z.string(),
  price: z.number(),
  category_id: z.string().nullable(),
  subcategory: z.enum(['item', 'service']),
  number_of_items_sold: z.number(),
  status: z.enum(['active', 'inactive']),
  image: z.string().nullable(),
  description: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
})

export const ItemFormSchema = z.object({
  name: z.string().min(2).max(50),
  category_id: z.number(),
  price: z.string().transform(v => Number(v)),
  subcategory: z.enum(['item', 'service']),
  status: z.enum(['active', 'inactive']),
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
  description: z.string().nullable(),
})

export type Item = z.infer<typeof ItemSchema>
export type ItemTable = z.infer<typeof ItemTableSchema>
export type ExportTable = z.infer<typeof ExportTableSchema>
export type ItemForm = z.infer<typeof ItemFormSchema>
