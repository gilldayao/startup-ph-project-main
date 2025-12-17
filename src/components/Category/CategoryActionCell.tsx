import React from 'react'

import { MoreHorizontal } from 'lucide-react'
import { useRouter } from 'next/router'
import { useSession } from 'next-auth/react'

import { useDialogState } from '../../hooks/useDialogState'
import EditServiceCategoryDialog from '../Dialog/EditServiceCategoryDialog'
import RestoreDialog from '../Dialog/RestoreDialog'

import { categoryArchiveUpdate, categoryDelete } from '@/api/categoryService'
import ArchiveDialog from '@/components/Dialog/ArchiveDialog'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

type CategoryActionCellProps = {
  row: any
}

export function CategoryActionCell(props: CategoryActionCellProps) {
  const { row } = props
  const { data: session } = useSession()
  const router = useRouter()

  const isArchiveMode = router.asPath.includes('archive')
  const isManager = session?.user.user.role === 'manager'

  const {
    isDeleteDialogOpen,
    isRestoreDialogOpen,
    isEditDialogOpen,
    openDeleteDialog,
    closeDeleteDialog,
    openRestoreDialog,
    closeRestoreDialog,
    openEditDialog,
    closeEditDialog,
  } = useDialogState()

  return (
    <>
      {!isArchiveMode || isManager ? (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="size-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="size-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {isArchiveMode && isManager && (
              <DropdownMenuItem onClick={openRestoreDialog}>Restore</DropdownMenuItem>
            )}
            {!isArchiveMode && isManager && (
              <>
                <DropdownMenuItem onClick={openEditDialog}>Edit</DropdownMenuItem>
                <DropdownMenuItem onClick={openDeleteDialog}>
                  <span className="text-destructive">Archive</span>
                </DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      ) : null}

      <ArchiveDialog
        open={isDeleteDialogOpen}
        recordId={row.original.id}
        onClose={closeDeleteDialog}
        onDelete={categoryDelete}
      />
      <RestoreDialog
        open={isRestoreDialogOpen}
        recordId={row.original.id}
        onClose={closeRestoreDialog}
        onRestore={categoryArchiveUpdate}
      />

      <EditServiceCategoryDialog
        open={isEditDialogOpen}
        onClose={closeEditDialog}
        dataCategory={row.original}
      />
    </>
  )
}
