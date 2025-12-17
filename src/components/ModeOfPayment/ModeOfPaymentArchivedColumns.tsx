import React from 'react'

import { ColumnDef } from '@tanstack/react-table'

import { ModeOfPaymentActionCell } from './ModeOfPaymentActionCell'

import { Checkbox } from '@/components/ui/checkbox'
import { DataTableColumnHeader } from '@/components/ui/column-header'
import { ModeOfPaymentTable } from '@/types/mop'

export const ModeOfPaymentArchivedColumns: ColumnDef<ModeOfPaymentTable>[] = [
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
    header: ({ column }) => <DataTableColumnHeader column={column} title="Name" />,
  },
  {
    accessorKey: 'number_of_transactions',
    header: ({ column }) => <DataTableColumnHeader column={column} title="No. of transactions" />,
  },
  {
    accessorKey: 'archived_reason',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Reason for archiving" />,
    enableSorting: false,
  },
  {
    id: 'actions',
    enableHiding: false,
    cell: ({ row }) => <ModeOfPaymentActionCell row={row} />,
  },
]
