import { TableSelectOptions } from '@/types/types'

export const employeeTableSelectOptions: TableSelectOptions[] = [
  {
    title: 'Role',
    options: ['All', 'Manager', 'Staff'],
    queryKey: 'role',
  },
]

export const clientTableSelectOptions: TableSelectOptions[] = [
  {
    title: 'Client',
    options: ['All', 'My Clients'],
    queryKey: 'client',
  },
]

export const itemTableSelectOptions: TableSelectOptions[] = [
  {
    title: 'Subcategory',
    options: ['All', 'Item', 'Service'],
    queryKey: 'subcategory',
  },
  {
    title: 'Status',
    options: ['All', 'active', 'inactive'],
    queryKey: 'status',
  },
]

export const transactionTableSelectOptions: TableSelectOptions[] = [
  {
    title: 'Status',
    options: ['All', 'Paid', 'Pending'],
    queryKey: 'status',
  },
]

export const activityLogSelectOptionsAction: TableSelectOptions[] = [
  {
    title: 'Action',
    options: ['Created', 'Updated', 'Deleted'],
    queryKey: 'action',
  },
]

export const incomePeriod: TableSelectOptions[] = [
  {
    title: 'Select Period',
    options: ['Daily', 'Weekly', 'Monthly', 'Yearly'],
    queryKey: 'income',
  },
]

export const incomeServicePeriod: TableSelectOptions[] = [
  {
    title: 'Select Period',
    options: ['Daily', 'Weekly', 'Monthly', 'Yearly'],
    queryKey: 'income_service',
  },
]

export const incomeModeOfPaymentPeriod: TableSelectOptions[] = [
  {
    title: 'Select Period',
    options: ['Today', 'This Week', 'This Month', 'This Year'],
    queryKey: 'income_mop',
  },
]
