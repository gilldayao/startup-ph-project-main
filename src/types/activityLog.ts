import { z } from 'zod'

const ActivityLogSchema = z.object({
  id: z.number(),
  log_name: z.string(),
  description: z.string(),
  subject_type: z.string(),
  subject_id: z.number(),
  causer_type: z.string().nullable(),
  causer_id: z.number().nullable(),
  properties: z.string(),
  created_at: z.string(),
  updated_at: z.string(),
  event: z.string().nullable(),
  batch_uuid: z.string().nullable(),
  first_name: z.string().nullable(),
  last_name: z.string().nullable(),
  causer_role: z.string().nullable(),
  image: z.string(),
})

export type ActivityLog = z.infer<typeof ActivityLogSchema>
