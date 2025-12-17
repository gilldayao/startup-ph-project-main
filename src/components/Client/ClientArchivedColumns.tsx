'use client'

import React from 'react'

import { ColumnDef } from '@tanstack/react-table'

import { ClientActionCell } from './ClientActionCell'

import { Checkbox } from '@/components/ui/checkbox'
import { DataTableColumnHeader } from '@/components/ui/column-header'
import formatDateTime from '@/lib/formatDateTime'
import { ClientTable } from '@/types/client'

export const ClientArchivedColumns: ColumnDef<ClientTable>[] = [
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
    accessorKey: 'number_of_transactions',
    header: ({ column }) => <DataTableColumnHeader column={column} title="No. of Transactions" />,
  },
  {
    accessorKey: 'most_recent_transaction',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Most Recent Transaction" />
    ),
    sortingFn: 'datetime',
    cell: ({ row }) => {
      const mostRecentTransaction = row.getValue('most_recent_transaction') as string
      return <div>{formatDateTime({ datetime: mostRecentTransaction })}</div>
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
    cell: ({ row }) => <ClientActionCell row={row} />,
  },
]
