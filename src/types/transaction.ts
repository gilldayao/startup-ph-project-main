import { z } from 'zod'

import { EmployeeSchema } from './employee'
import { ModeOfPaymentSchema } from './modeOfPayment'
import { OrderReceiptSchema } from './order'

export const TransactionSchema = z.object({
  id: z.string(),
  user_id: z.string(),
  client_id: z.number(),
  mode_of_payment_id: z.number(),
  slug: z.string().nullable(),
  ref_number: z.string().nullable(),
  status: z.enum(['paid', 'pending']),
  notes: z.string().nullable(),
  discount: z.string().nullable(),
  additional: z.string().nullable(),
  date_time: z.date(),
  total: z.number(),
  deleted_at: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
  users: z.array(EmployeeSchema),
})

export const TransactionTableSchema = z.object({
  id: z.string(),
  name: z.string(),
  service: z.string(),
  payment: z.number(),
  transact_status: z.string(),
  timestamp: z.string(),
})

export const ExportSchema = z.object({
  id: z.string(),
  name: z.string(),
  service: z.string(),
  payment: z.number(),
  transact_status: z.string(),
  timestamp: z.string(),
  notes: z.string().nullable(),
  discount: z.string().nullable(),
  ref_number: z.string().nullable(),
})

export const TransactionFormSchema = z.object({
  user_id: z.preprocess(input => {
    if (Array.isArray(input)) {
      return input.join(', ')
    }
    return input
  }, z.string()),
  client_id: z.number().positive(),
  mode_of_payment_id: z.number().positive(),
  ref_number: z.string().max(50).optional().default(''),
  status: z.enum(['paid', 'pending']),
  notes: z.string().max(500).optional(),
  date_time: z.date(),
  total: z.number().positive(),
  discount: z.string().default('0'),
  additional: z.string().default('0'),
  service_id: z
    .number()
    .array()
    .transform(value => {
      if (Array.isArray(value)) {
        return value.join(', ')
      }
      return value
    })
    .nullable(),
  order_payment: z.number().positive(),
  items_json: z
    .string()
    .default('[]')
    .refine(value => value !== '[]', {
      message: 'Service/s availed cannot be empty.',
    }),
})

export const TransactionRequestSchema = TransactionFormSchema.extend({
  date_time: z.string(),
})

// TODO: Remove once client types are done
export const ClientSchema = z.object({
  id: z.number(),
  address_id: z.number(),
  first_name: z.string(),
  middle_name: z.string(),
  last_name: z.string(),
  contact_number: z.string(),
  email: z.string(),
  notes: z.string(),
  deleted_at: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
})

export const TransactionReceiptSchema = z.object({
  id: z.string(),
  user_id: z.string(),
  client_id: z.number(),
  mode_of_payment_id: z.number(),
  slug: z.string().nullable(),
  ref_number: z.string().nullable(),
  status: z.enum(['paid', 'pending']),
  notes: z.string().nullable(),
  discount: z.string().nullable(),
  additional: z.string().nullable(),
  date_time: z.date(),
  total: z.number(),
  deleted_at: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
  users: z.array(EmployeeSchema),
  client: ClientSchema,
  orders: z.array(OrderReceiptSchema),
  mode_of_payment: ModeOfPaymentSchema,
})

export const DropdownDataSchema = z.object({
  name: z.string(),
  id: z.string(),
  price: z.number().nullable(),
  image: z.string().nullable(),
})

export const ServiceDropdownDataSchema = z.object({
  name: z.string(),
  id: z.string(),
  category_name: z.string(),
  price: z.number().nullable(),
  image: z.string().nullable(),
})

export const TransactionDropdownDataSchema = z.object({
  employeeData: z.array(DropdownDataSchema),
  clientData: z.array(DropdownDataSchema),
  serviceData: z.array(ServiceDropdownDataSchema),
  mopData: z.array(DropdownDataSchema),
  categoryData: z.array(DropdownDataSchema),
})

export type Transaction = z.infer<typeof TransactionSchema>
export type TransactionTable = z.infer<typeof TransactionTableSchema>
export type ExportTable = z.infer<typeof ExportSchema>
export type TransactionForm = z.infer<typeof TransactionFormSchema>
export type TransactionRequest = z.infer<typeof TransactionRequestSchema>
export type TransactionReceipt = z.infer<typeof TransactionReceiptSchema>
export type DropdownData = z.infer<typeof DropdownDataSchema>
export type ServiceDropdownData = z.infer<typeof ServiceDropdownDataSchema>
export type TransactionDropdownData = z.infer<typeof TransactionDropdownDataSchema>
