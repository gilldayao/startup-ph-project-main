import React from 'react'

import { ColumnDef } from '@tanstack/react-table'

import { TransactionActionCell } from './TransactionActionCell'

import { Badge, BadgeProps } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { DataTableColumnHeader } from '@/components/ui/column-header'
import { paymentStatusBadgeVariants } from '@/constants/badgeVariants'
import formatDateTime from '@/lib/formatDateTime'
import { TransactionTable } from '@/types/transaction'

export const TransactionArchiveColumns: ColumnDef<TransactionTable>[] = [
  {
    id: 'select',
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && 'indeterminate')
        }
        onCheckedChange={value => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={value => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'name',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Client Name" />,
  },
  {
    accessorKey: 'service',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Service Availed" />,
    enableSorting: false,
  },
  {
    accessorKey: 'payment',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Payment" />,
    cell: ({ row }) => {
      const payment = row.getValue('payment') as string
      return <div>₱{payment}</div>
    },
  },
  {
    accessorKey: 'transact_status',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Status" />,
    cell: ({ row }) => {
      const status = row.getValue('transact_status') as string
      const variant =
        paymentStatusBadgeVariants[status as keyof typeof paymentStatusBadgeVariants] || 'default'
      return (
        <Badge variant={variant as BadgeProps['variant']}>
          <div className="capitalize">{status}</div>
        </Badge>
      )
    },
    enableSorting: false,
  },
  {
    accessorKey: 'timestamp',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Timestamp" />,
    sortingFn: 'datetime',
    cell: ({ row }) => {
      const timestamp = row.getValue('timestamp') as string
      return <div>{formatDateTime({ datetime: timestamp })}</div>
    },
  },
  {
    accessorKey: 'archived_reason',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Reason for archiving" />,
    enableSorting: false,
  },
  {
    id: 'actions',
    enableHiding: false,
    cell: ({ row }) => <TransactionActionCell row={row} />,
  },
]
