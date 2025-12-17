import { z } from 'zod'

export const ServiceListItemSchema = z.object({
  title: z.string(),
  description: z.string(),
  image: z.string().nullable(),
})

export const ServiceListSchema = z.object({
  category: z.string(),
  services: z.array(ServiceListItemSchema),
})

export type ServiceListItem = z.infer<typeof ServiceListItemSchema>
export type ServiceList = z.infer<typeof ServiceListSchema>
