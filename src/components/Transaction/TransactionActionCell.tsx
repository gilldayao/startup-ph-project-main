import React, { useState } from 'react'

import { MoreHorizontal } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useSession } from 'next-auth/react'

import { useDialogState } from '../../hooks/useDialogState'
import RestoreDialog from '../Dialog/RestoreDialog'

import {
  transactionArchiveUpdate,
  transactionDelete,
  transactionShow,
} from '@/api/transactionService'
import ArchiveDialog from '@/components/Dialog/ArchiveDialog'
import ReceiptDialog from '@/components/Dialog/ReceiptDialog'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useErrorToast } from '@/hooks/useErrorToast'
import { TransactionReceipt } from '@/types/transaction'
import { ErrorResponse } from '@/types/types'

type TransactionActionCellProps = {
  row: any
}

export function TransactionActionCell(props: TransactionActionCellProps) {
  const { row } = props
  const router = useRouter()
  const isArchiveMode = router.asPath.includes('archive')
  const { data: session } = useSession()
  const isManager = session?.user.user.role === 'manager'
  const user = session?.user.user

  const {
    isViewDialogOpen,
    isDeleteDialogOpen,
    isRestoreDialogOpen,
    openDeleteDialog,
    closeDeleteDialog,
    openRestoreDialog,
    closeRestoreDialog,
    openViewDialog,
    closeViewDialog,
  } = useDialogState()

  const [transactionData, setTransactionData] = useState<TransactionReceipt>()
  const [axiosErrors, setAxiosErrors] = useState<ErrorResponse>({})
  useErrorToast({ errors: axiosErrors })

  async function onViewClick(id: string) {
    const { data, errors } = await transactionShow(session, id)
    if (errors && errors.errorsArray) {
      setAxiosErrors(errors)
    } else if (data) {
      setTransactionData(data)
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
                <Link href={`/${router.query.secret}/transactions/edit/${row.original.id}`}>
                  <DropdownMenuItem>Edit</DropdownMenuItem>
                </Link>
                {isManager && (
                  <DropdownMenuItem onClick={openDeleteDialog}>
                    <span className="text-[#DC2626]">Archive</span>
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
        onDelete={transactionDelete}
      />
      <RestoreDialog
        open={isRestoreDialogOpen}
        recordId={row.original.id}
        onClose={closeRestoreDialog}
        onRestore={transactionArchiveUpdate}
      />
      <ReceiptDialog
        user={user}
        transaction={transactionData}
        open={isViewDialogOpen}
        onClose={closeViewDialog}
      />
    </>
  )
}
