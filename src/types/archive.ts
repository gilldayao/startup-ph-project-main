import { z } from 'zod'

export const ArchiveFormSchema = z.object({
  archived_reason: z.string().max(500),
})

export type ArchiveForm = z.infer<typeof ArchiveFormSchema>
