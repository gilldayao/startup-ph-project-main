import React from 'react'

import {
  ColumnFiltersState,
  SortingState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table'

import { DataTableDateRange } from './DataTableDateRange'
import { DataTableMultipleSelection } from './DataTableMultipleSelection'
import { DataTableViewOptions } from './DataTableViewOptions'
import { MultiSelectViewOptionInput } from '../Input/MultiSelectViewOptionInput'
import { SelectViewOptionInput } from '../Input/SelectViewOptionInput'

import SearchInput from '@/components/Input/SearchInput'
import { DataTablePagination } from '@/components/ui/pagination'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { DataTableProps } from '@/types/types'

export function DataTable<TData, TValue>(props: DataTableProps<TData, TValue>) {
  const { columns, data, selectOptions, actionService, dateRange } = props
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})
  const [rowSelection, setRowSelection] = React.useState({})
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      sorting,
      columnVisibility,
      rowSelection,
      columnFilters,
    },
    autoResetPageIndex: false,
  })

  const selectedIds = Object.values(table.getSelectedRowModel().rowsById).map(
    // @ts-expect-error: The rowModel object does not have a type definition, so we expect an error here.
    rowModel => rowModel.original.id,
  )

  const isArchiveMode = typeof window !== 'undefined' && window.location.href.includes('archive')

  return (
    <div>
      <div className="flex flex-col gap-5 py-4 md:flex-row md:items-end">
        <div className="flex flex-col gap-2">
          <SearchInput />
          <div className="flex flex-wrap gap-2">
            {selectOptions &&
              selectOptions.map(option =>
                option.title === 'Service' ? (
                  <MultiSelectViewOptionInput key={option.title} selectOptions={option} />
                ) : (
                  <SelectViewOptionInput key={option.title} selectOptions={option} />
                ),
              )}
            {dateRange && <DataTableDateRange />}
          </div>
        </div>
        <DataTableViewOptions table={table} />
      </div>

      {selectedIds.length > 1 && (
        <DataTableMultipleSelection
          selectedIds={selectedIds}
          isArchiveMode={isArchiveMode}
          actionService={actionService}
          setRowSelection={setRowSelection}
        />
      )}

      <div className="rounded-md border bg-background">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map(header => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows && table.getRowModel().rows.length ? (
              table.getRowModel().rows.map(row => (
                <TableRow key={row.id} data-state={row.getIsSelected() && 'selected'}>
                  {row.getVisibleCells().map(cell => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  No results found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="space-x-2 py-4">
        <DataTablePagination table={table} />
      </div>
    </div>
  )
}
