'use client'

import React from 'react'

import { ColumnDef } from '@tanstack/react-table'
import Image from 'next/image'

import { EmployeeActionCell } from './EmployeeActionCell'
import BlankImage from '../../../public/images/BlankUser.png'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Checkbox } from '@/components/ui/checkbox'
import { DataTableColumnHeader } from '@/components/ui/column-header'
import formatDateTime from '@/lib/formatDateTime'
import { EmployeeTable } from '@/types/employee'

export const EmployeeArchiveColumns: ColumnDef<EmployeeTable>[] = [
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
    header: ({ column }) => <DataTableColumnHeader column={column} title="Employee Name" />,
    cell: ({ row }) => (
      <div className="flex items-center gap-4">
        <Avatar className="size-8">
          <AvatarImage asChild src={row.original.image || BlankImage.src} alt="Profile Picture">
            <Image
              src={row.original.image || BlankImage.src}
              width={200}
              height={200}
              alt="Profile Picture"
            />
          </AvatarImage>
          <AvatarFallback>{row.getValue('name')}</AvatarFallback>
        </Avatar>
        <p>{row.getValue('name')}</p>
      </div>
    ),
  },
  {
    accessorKey: 'role',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Role" />,
    enableSorting: false,
  },
  {
    accessorKey: 'transactions',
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
    cell: ({ row }) => <EmployeeActionCell row={row} />,
  },
]
