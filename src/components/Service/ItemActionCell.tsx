import React, { useState } from 'react'

import { MoreHorizontal } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useSession } from 'next-auth/react'

import { ServiceDialog } from './ServiceDialog'
import { useDialogState } from '../../hooks/useDialogState'
import ArchiveDialog from '../Dialog/ArchiveDialog'
import RestoreDialog from '../Dialog/RestoreDialog'

import { itemArchiveUpdate, itemDelete, itemShow } from '@/api/itemService'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useErrorToast } from '@/hooks/useErrorToast'
import { Item } from '@/types/item'
import { ErrorResponse } from '@/types/types'

type ItemActionCellProps = {
  row: any
}

export function ItemActionCell(props: ItemActionCellProps) {
  const { row } = props
  const { data: session } = useSession()
  const router = useRouter()

  const isArchiveMode = router.asPath.includes('archive')
  const isManager = session?.user.user.role === 'manager'

  const {
    isDeleteDialogOpen,
    isRestoreDialogOpen,
    isViewDialogOpen,
    openDeleteDialog,
    closeDeleteDialog,
    openRestoreDialog,
    closeRestoreDialog,
    openViewDialog,
    closeViewDialog,
  } = useDialogState()

  const [itemData, setItemData] = useState<Item>()
  const [axiosErrors, setAxiosErrors] = useState<ErrorResponse>({})
  useErrorToast({ errors: axiosErrors })

  async function onViewClick(id: string) {
    const { data, errors } = await itemShow(session, id)
    if (errors && errors.errorsArray) {
      setAxiosErrors(errors)
    } else if (data) {
      setItemData(data)
      openViewDialog()
    }
  }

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
                <DropdownMenuItem onClick={() => onViewClick(row.original.id)}>
                  View
                </DropdownMenuItem>
                {isManager && (
                  <>
                    <Link href={`/${router.query.secret}/services/edit/${row.original.id}`}>
                      <DropdownMenuItem>Edit</DropdownMenuItem>
                    </Link>
                    <DropdownMenuItem onClick={openDeleteDialog}>
                      <span className="text-destructive">Archive</span>
                    </DropdownMenuItem>
                  </>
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
        onDelete={itemDelete}
      />
      <RestoreDialog
        open={isRestoreDialogOpen}
        recordId={row.original.id}
        onClose={closeRestoreDialog}
        onRestore={itemArchiveUpdate}
      />
      <ServiceDialog item={itemData} open={isViewDialogOpen} onClose={closeViewDialog} />
    </>
  )
}
