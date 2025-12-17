import { z } from 'zod'

export const EmployeeSchema = z.object({
  id: z.string(),
  first_name: z.string(),
  middle_name: z.string().nullable(),
  last_name: z.string(),
  image: z.string().nullable(),
  role: z.enum(['staff', 'manager']).default('staff'),
  contact_number: z.string(),
  email: z.string().email(),
  password: z.string(),
  bio: z.string().nullable(),
  deleted_at: z.string().nullable(),
  email_verified_at: z.string().nullable(),
  remember_token: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
})

export const EmployeeTableSchema = z.object({
  id: z.string(),
  name: z.string(),
  image: z.string().nullable(),
  role: z.enum(['staff', 'manager']),
  transactions: z.number(),
  most_recent_transaction: z.string(),
})

export const ExportTableSchema = z.object({
  id: z.string(),
  name: z.string(),
  image: z.string().nullable(),
  bio: z.string().nullable(),
  contact_number: z.string(),
  email: z.string().email(),
  role: z.enum(['staff', 'manager']),
  transactions: z.number(),
  most_recent_transaction: z.string(),
  created_at: z.string(),
  updated_at: z.string(),
})

export const EmployeeUserDetailsFormSchema = z.object({
  first_name: z.string().min(2).max(50),
  middle_name: z.string().max(50).optional(),
  last_name: z.string().min(2).max(50),
  role: z.enum(['staff', 'manager']),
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
  bio: z.string().max(500).optional(),
  contact_number: z.string(),
  email: z.string().email(),
})

export const EmployeePasswordSchema = z
  .object({
    password: z.string().min(8),
    password_old: z.string().optional(),
    password_confirm: z.string(),
  })
  .refine(data => data.password === data.password_confirm, {
    message: 'Passwords do not match',
    path: ['password_confirm'],
  })

export const EmployeeCreateFormSchema = z
  .object({
    first_name: z.string().min(2).max(50),
    middle_name: z.string().max(50).optional(),
    last_name: z.string().min(2).max(50),
    role: z.enum(['staff', 'manager']),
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
    bio: z.string().max(500).optional(),
    contact_number: z.string(),
    email: z.string().email(),
    password: z.string().min(8),
    password_confirm: z.string(),
  })
  .refine(data => data.password === data.password_confirm, {
    message: 'Passwords do not match',
    path: ['password_confirm'],
  })

export type Employee = z.infer<typeof EmployeeSchema>
export type EmployeeTable = z.infer<typeof EmployeeTableSchema>
export type ExportTable = z.infer<typeof ExportTableSchema>
export type EmployeeUserDetailsForm = z.infer<typeof EmployeeUserDetailsFormSchema>
export type EmployeePasswordForm = z.infer<typeof EmployeePasswordSchema>
export type EmployeeCreateForm = z.infer<typeof EmployeeCreateFormSchema>
