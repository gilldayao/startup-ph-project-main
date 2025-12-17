/* eslint-disable react/function-component-definition */
import React, { useState } from 'react'

import { useRouter } from 'next/router'
import { useSession } from 'next-auth/react'

import { toast } from '../ui/use-toast'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog'
import { ErrorResponse } from '@/types/types'

interface MultipleRestoreDialogProps {
  open: boolean
  recordIds: string[]
  onClose: () => void
  onRestore: (session: any, id: string) => Promise<{ data: any; errors: ErrorResponse }>
  setRowSelection: React.Dispatch<React.SetStateAction<any>>
}

export default function MultipleRestoreDialog(props: MultipleRestoreDialogProps) {
  const { open, recordIds, onClose, onRestore, setRowSelection } = props
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { data: session } = useSession()

  async function onClick() {
    setIsLoading(true)
    await Promise.all(recordIds.map(id => onRestore(session, id)))
      .then(() => {
        toast({
          title: `${recordIds.length} Records(s) Restored`,
          description: `You've successfully restored the selected record(s).`,
        })
      })
      .catch(error => {
        console.log(error)
        toast({
          variant: 'destructive',
          title: `Error`,
          description: `An error occurred while restoring the selected record(s).`,
        })
      })
      .finally(() => {
        router.replace({ pathname: router.pathname, query: { ...router.query } }, undefined, {
          scroll: false,
        })
        setRowSelection({})
        onClose()
        setIsLoading(false)
      })
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Confirm Restore</DialogTitle>
          <DialogDescription>
            Are you sure you want to restore the selected record(s)? Restored records will be
            visible in your records unless archived again.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="outline">
              Cancel
            </Button>
          </DialogClose>
          <Button variant="accent" onClick={() => onClick()} isLoading={isLoading}>
            Restore
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
