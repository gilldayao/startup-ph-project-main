import React from 'react'

import { ColumnDef } from '@tanstack/react-table'
import Image from 'next/image'

import { ItemActionCell } from './ItemActionCell'
import BlankImage from '../../../public/images/BlankUser.png'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge, BadgeProps } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { DataTableColumnHeader } from '@/components/ui/column-header'
import { statusBadgeVariants } from '@/constants/badgeVariants'
import { ItemTable } from '@/types/item'

export const ItemColumns: ColumnDef<ItemTable>[] = [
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
    cell: ({ row }) => (
      <div className="flex items-center gap-4">
        <Avatar className="h-12 w-16 rounded-md">
          <AvatarImage
            asChild
            src={row.original.image || BlankImage.src}
            alt="Service / Item Picture">
            <Image
              src={row.original.image || BlankImage.src}
              width={200}
              height={200}
              alt="Profile Picture"
              className="object-cover"
            />
          </AvatarImage>
          <AvatarFallback>{row.getValue('name')}</AvatarFallback>
        </Avatar>
        <p>{row.getValue('name')}</p>
      </div>
    ),
  },
  {
    accessorKey: 'price',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Price" />,
    cell: ({ row }) => <div>₱ {((row.getValue('price') as number) * 1).toFixed(2)}</div>,
  },
  {
    accessorKey: 'category',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Category" />,
    cell: ({ row }) => {
      return <div className="capitalize">{row.getValue('category')}</div>
    },
    enableSorting: false,
  },
  {
    accessorKey: 'subcategory',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Subcategory" />,
    cell: ({ row }) => {
      return <div className="capitalize">{row.getValue('subcategory')}</div>
    },
    enableSorting: false,
  },
  {
    accessorKey: 'number_of_items_sold',
    header: ({ column }) => <DataTableColumnHeader column={column} title="No. of items sold" />,
  },
  {
    accessorKey: 'status',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Status" />,
    cell: ({ row }) => {
      const status = row.getValue('status') as string
      const variant = statusBadgeVariants[status as keyof typeof statusBadgeVariants] || 'default'
      return (
        <Badge variant={variant as BadgeProps['variant']}>
          <div className="capitalize">{status}</div>
        </Badge>
      )
    },
    enableSorting: false,
  },
  {
    id: 'actions',
    enableHiding: false,
    cell: ({ row }) => <ItemActionCell row={row} />,
  },
]
