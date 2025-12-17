import { z } from 'zod'

import { ModeOfPaymentSchema } from './mop'

const DashboardMetricsSchema = z.object({
  daily_transactions: z.string(),
  weekly_transactions: z.string(),
  monthly_transactions: z.string(),
  top_service: z.string(),
  total_clients: z.string(),
  monthly_orders: z.string(),
  daily_income: z.string(),
  weekly_income: z.string(),
  monthly_income: z.string(),
  upcoming_transactions: z.array(
    z.object({
      client_name: z.string(),
      services: z.string(),
      total: z.number(),
      date_time: z.string(),
    }),
  ),
  late_payments: z.array(
    z.object({
      client_name: z.string(),
      services: z.string(),
      total: z.number(),
      date_time: z.string(),
    }),
  ),
  client_followups: z.array(
    z.object({
      client_name: z.string(),
      date_time: z.string(),
    }),
  ),
})

const DashboardMetricsManagerSchema = z.object({
  income: z.array(
    z.object({
      interval: z.string(),
      Income: z.number(),
    }),
  ),
  income_service: z.array(
    z.object({
      interval: z.string(),
      services: z.record(z.number()),
    }),
  ),
  income_mop: z.array(
    z.object({
      name: z.string(),
      income: z.number(),
    }),
  ),
  recent_transactions: z.array(
    z.object({
      client_name: z.string(),
      services: z.string(),
      total: z.number(),
      date_time: z.string(),
    }),
  ),
  service_list: z.array(
    z.object({
      name: z.string(),
      transaction_count: z.number(),
      total: z.number(),
    }),
  ),
  mop_list: z.array(ModeOfPaymentSchema.extend({ transactions_count: z.number() })),
})

export type DashboardMetrics = z.infer<typeof DashboardMetricsSchema>
export type DashboardMetricsManager = z.infer<typeof DashboardMetricsManagerSchema>
