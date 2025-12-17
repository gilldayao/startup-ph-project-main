import { DropdownData } from '@/types/transaction'
import { TableSelectOptions } from '@/types/types'

export function generateTransactionTableSelectOptions(
  serviceData: DropdownData[],
  mopData: DropdownData[],
  categoryData: DropdownData[],
) {
  const transactionTableSelectOptions: TableSelectOptions[] = [
    {
      title: 'Status',
      options: ['All', 'Paid', 'Pending'],
      queryKey: 'status',
    },
    {
      title: 'Service',
      options: ['All', ...serviceData.map(service => service.name)],
      queryKey: 'service',
    },
    {
      title: 'Payment Method',
      options: ['All', ...mopData.map(mop => mop.name)],
      queryKey: 'mop',
    },
    {
      title: 'Category',
      options: ['All', ...categoryData.map(category => category.name)],
      queryKey: 'category',
    },
  ]

  return transactionTableSelectOptions
}
