import React from 'react'

import { MoreHorizontal } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useSession } from 'next-auth/react'

import { useDialogState } from '../../hooks/useDialogState'
import RestoreDialog from '../Dialog/RestoreDialog'

import { clientArchiveUpdate, clientDelete } from '@/api/clientService'
import ArchiveDialog from '@/components/Dialog/ArchiveDialog'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

type ClientActionCellProps = {
  row: any
}

export function ClientActionCell(props: ClientActionCellProps) {
  const { row } = props
  const router = useRouter()
  const isArchiveMode = router.asPath.includes('archive')
  const { data: session } = useSession()
  const isManager = session?.user.user.role === 'manager'

  const {
    isDeleteDialogOpen,
    isRestoreDialogOpen,
    openDeleteDialog,
    closeDeleteDialog,
    openRestoreDialog,
    closeRestoreDialog,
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
            {!isArchiveMode && (
              <>
                <Link href={`/${process.env.NEXT_PUBLIC_STAFF_URL}/clients/${row.original.id}`}>
                  <DropdownMenuItem>View</DropdownMenuItem>
                </Link>
                <Link
                  href={`/${process.env.NEXT_PUBLIC_STAFF_URL}/clients/edit/${row.original.id}`}>
                  <DropdownMenuItem>Edit</DropdownMenuItem>
                </Link>
                {isManager && (
                  <DropdownMenuItem onClick={openDeleteDialog}>
                    <span className="text-destructive">Archive</span>
                  </DropdownMenuItem>
                )}
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      ) : null}

      <ArchiveDialog
        open={isDeleteDialogOpen}
        recordId={row.original.id}
        onClose={closeDeleteDialog}
        onDelete={clientDelete}
      />
      <RestoreDialog
        open={isRestoreDialogOpen}
        recordId={row.original.id}
        onClose={closeRestoreDialog}
        onRestore={clientArchiveUpdate}
      />
    </>
  )
}
